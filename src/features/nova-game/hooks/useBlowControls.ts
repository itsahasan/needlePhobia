import { requestRecordingPermissionsAsync, useAudioStream } from 'expo-audio';
import { DeviceMotion } from 'expo-sensors';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import {
  BlowDetector,
  type BlowDetectionResult,
} from '../services/blowDetector';

export interface BlowControls {
  status: 'idle' | 'requesting' | 'active' | 'error';
  message: string | null;
  detection: BlowDetectionResult;
  steerX: number;
  steerDepth: number;
  start: () => Promise<void>;
  stop: () => void;
}

const QUIET_DETECTION: BlowDetectionResult = {
  audioLevel: 0,
  blowIntensity: 0,
  isBlowing: false,
  confidence: 0,
};

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

function wrappedAngleDifference(current: number, baseline: number) {
  const difference = current - baseline;
  return Math.atan2(Math.sin(difference), Math.cos(difference));
}

export function useBlowControls(): BlowControls {
  const detector = useRef(new BlowDetector());
  const baseline = useRef<{ beta: number; gamma: number } | null>(null);
  const motionSubscription = useRef<{ remove: () => void } | null>(null);
  const isMountedRef = useRef(true);
  const isActiveRef = useRef(false);
  const sessionIdRef = useRef(0);
  const [status, setStatus] = useState<BlowControls['status']>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const [detection, setDetection] = useState(QUIET_DETECTION);
  const [steerX, setSteerX] = useState(0);
  const [steerDepth, setSteerDepth] = useState(0);

  const onBuffer = useCallback(
    (buffer: { data: ArrayBuffer; sampleRate: number }) => {
      if (!isMountedRef.current || !isActiveRef.current) {
        return;
      }
      const samples = new Float32Array(buffer.data);
      const result = detector.current.process(samples, buffer.sampleRate);
      setDetection(result);
    },
    [],
  );

  const { stream } = useAudioStream({
    sampleRate: 48000,
    channels: 1,
    encoding: 'float32',
    onBuffer,
  });
  const streamRef = useRef(stream);

  useEffect(() => {
    streamRef.current = stream;
  }, [stream]);

  const teardownSensors = useCallback(() => {
    isActiveRef.current = false;
    if (Platform.OS !== 'web') {
      streamRef.current.stop();
    }
    motionSubscription.current?.remove();
    motionSubscription.current = null;
    baseline.current = null;
    detector.current.reset();
  }, []);

  const stop = useCallback(() => {
    sessionIdRef.current += 1;
    teardownSensors();
    if (!isMountedRef.current) {
      return;
    }
    setDetection(QUIET_DETECTION);
    setSteerX(0);
    setSteerDepth(0);
    setStatus('idle');
  }, [teardownSensors]);

  const start = useCallback(async () => {
    if (Platform.OS === 'web') {
      setStatus('error');
      setMessage('Blowing controls are available in the iOS or Android app.');
      return;
    }

    const sessionId = sessionIdRef.current + 1;
    sessionIdRef.current = sessionId;
    const isStale = () =>
      !isMountedRef.current || sessionIdRef.current !== sessionId;

    setStatus('requesting');
    setMessage(null);
    try {
      const microphone = await requestRecordingPermissionsAsync();
      if (isStale()) {
        return;
      }

      if (!microphone.granted) {
        setStatus('error');
        setMessage(
          'Microphone access is needed to play. You can enable it in Settings.',
        );
        return;
      }

      teardownSensors();
      isActiveRef.current = true;
      await streamRef.current.start();
      if (isStale()) {
        teardownSensors();
        return;
      }

      const motionAvailable = await DeviceMotion.isAvailableAsync();
      if (isStale()) {
        teardownSensors();
        return;
      }

      if (motionAvailable) {
        const motionPermission = await DeviceMotion.requestPermissionsAsync();
        if (isStale()) {
          teardownSensors();
          return;
        }

        DeviceMotion.setUpdateInterval(50);
        if (motionPermission.granted) {
          motionSubscription.current?.remove();
          motionSubscription.current = DeviceMotion.addListener(
            ({ rotation }) => {
              if (isStale()) {
                return;
              }
              if (!baseline.current) {
                baseline.current = {
                  beta: rotation.beta,
                  gamma: rotation.gamma,
                };
                return;
              }

              const deltaGamma = wrappedAngleDifference(
                rotation.gamma,
                baseline.current.gamma,
              );
              const deltaBeta = wrappedAngleDifference(
                rotation.beta,
                baseline.current.beta,
              );
              setSteerX(clamp(deltaGamma / 0.55));
              setSteerDepth(clamp(deltaBeta / 0.55));
            },
          );
        } else {
          setMessage(
            'Motion access is off. You can still blow to lift your buddy.',
          );
        }
      }

      setStatus('active');
    } catch {
      teardownSensors();
      if (!isStale()) {
        setStatus('error');
        setMessage('The microphone could not start. Please try again.');
      }
    }
  }, [teardownSensors]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      sessionIdRef.current += 1;
      teardownSensors();
    };
  }, [teardownSensors]);

  return { status, message, detection, steerX, steerDepth, start, stop };
}
