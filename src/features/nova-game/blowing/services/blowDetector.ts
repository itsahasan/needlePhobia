export interface BlowDetectionResult {
  audioLevel: number;
  blowIntensity: number;
  isBlowing: boolean;
  confidence: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

/**
 * Lightweight on-device heuristic. It looks for a sustained, noise-like sound
 * above the recent room-noise floor; it deliberately does not save audio.
 */
export class BlowDetector {
  private noiseFloor = 0.008;
  private activeDurationMs = 0;
  private quietDurationMs = 0;
  private isBlowing = false;
  private smoothedIntensity = 0;

  reset() {
    this.noiseFloor = 0.008;
    this.activeDurationMs = 0;
    this.quietDurationMs = 0;
    this.isBlowing = false;
    this.smoothedIntensity = 0;
  }

  process(samples: Float32Array, sampleRate: number): BlowDetectionResult {
    if (samples.length === 0 || sampleRate <= 0) {
      return this.result(0, 0);
    }

    let squaredSum = 0;
    let differenceSquaredSum = 0;
    let crossings = 0;

    for (let index = 0; index < samples.length; index += 1) {
      const sample = samples[index];
      squaredSum += sample * sample;

      if (index > 0) {
        const difference = sample - samples[index - 1];
        differenceSquaredSum += difference * difference;
        if (sample >= 0 !== samples[index - 1] >= 0) {
          crossings += 1;
        }
      }
    }

    const rms = Math.sqrt(squaredSum / samples.length);
    const differenceRms = Math.sqrt(
      differenceSquaredSum / Math.max(1, samples.length - 1),
    );
    const roughness = differenceRms / Math.max(rms, 0.0001);
    const zeroCrossingRate = crossings / samples.length;
    const periodicity = estimatePeriodicity(samples, sampleRate);
    const sampleDurationMs = (samples.length / sampleRate) * 1000;
    const gate = Math.max(0.012, this.noiseFloor * 2.1);
    // A handheld microphone often reports breath in a much smaller PCM range
    // than a voice. Normalize against the measured room floor so a real puff
    // can produce useful movement without requiring a very loud sound.
    const level = clamp((rms - gate) / Math.max(0.025, gate * 2.4), 0, 1);
    const noiseLike = clamp((roughness - 0.08) / 0.7, 0, 1);
    const voicedPenalty = clamp((periodicity - 0.16) / 0.5, 0, 0.9);
    const crossingSupport = clamp(zeroCrossingRate / 0.12, 0.45, 1);
    const confidence = clamp(
      level * (0.6 + noiseLike * 0.4) * (1 - voicedPenalty) * crossingSupport,
      0,
      1,
    );
    const candidate = confidence >= 0.12 && rms > gate * 1.15;

    if (!candidate && rms < gate * 1.8) {
      this.noiseFloor = this.noiseFloor * 0.97 + rms * 0.03;
    }

    if (candidate) {
      this.activeDurationMs += sampleDurationMs;
      this.quietDurationMs = 0;
      if (this.activeDurationMs >= 140) {
        this.isBlowing = true;
      }
    } else {
      this.activeDurationMs = 0;
      this.quietDurationMs += sampleDurationMs;
      if (this.quietDurationMs >= 150) {
        this.isBlowing = false;
      }
    }

    // Confidence gates classification; use normalized loudness for force so
    // the classifier confidence does not shrink already quiet breath twice.
    const targetIntensity = this.isBlowing ? level : 0;
    this.smoothedIntensity +=
      (targetIntensity - this.smoothedIntensity) *
      (this.isBlowing ? 0.32 : 0.2);

    return this.result(level, confidence);
  }

  private result(audioLevel: number, confidence: number): BlowDetectionResult {
    return {
      audioLevel,
      confidence,
      isBlowing: this.isBlowing,
      blowIntensity: this.smoothedIntensity,
    };
  }
}

function estimatePeriodicity(
  samples: Float32Array,
  sampleRate: number,
): number {
  const stride = Math.max(1, Math.floor(samples.length / 512));
  const reduced: number[] = [];

  for (let index = 0; index < samples.length; index += stride) {
    reduced.push(samples[index]);
  }

  const reducedRate = sampleRate / stride;
  const minLag = Math.max(2, Math.floor(reducedRate / 420));
  const maxLag = Math.min(
    Math.floor(reducedRate / 75),
    Math.floor(reduced.length / 2),
  );
  let maximumCorrelation = 0;

  for (let lag = minLag; lag <= maxLag; lag += 1) {
    let crossSum = 0;
    let firstEnergy = 0;
    let secondEnergy = 0;

    for (let index = 0; index < reduced.length - lag; index += 1) {
      const first = reduced[index];
      const second = reduced[index + lag];
      crossSum += first * second;
      firstEnergy += first * first;
      secondEnergy += second * second;
    }

    const denominator = Math.sqrt(firstEnergy * secondEnergy);
    if (denominator > 0) {
      maximumCorrelation = Math.max(maximumCorrelation, crossSum / denominator);
    }
  }

  return clamp(maximumCorrelation, 0, 1);
}
