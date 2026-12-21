import { memo, useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import type { BurstState } from '../hooks/useNovaGameplay';

interface BalloonBurstProps {
  burst: BurstState;
  onComplete: (id: string) => void;
}

interface FireworkParticleProps {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  rise: number;
  delay: number;
  color: string;
}

const FIREWORK_COLORS = ['#FFF6A5', '#FFAE3D', '#FF6685', '#65E4FF'] as const;

function FireworkParticle({
  startX,
  startY,
  targetX,
  targetY,
  rise,
  delay,
  color,
}: FireworkParticleProps) {
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.delay(delay),
      Animated.timing(progress, {
        toValue: 1,
        duration: 1650,
        useNativeDriver: true,
      }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [delay, progress]);

  return (
    <Animated.View
      style={[
        styles.fireworkParticle,
        {
          backgroundColor: color,
          left: startX,
          top: startY,
          opacity: progress.interpolate({
            inputRange: [0, 0.06, 0.68, 1],
            outputRange: [0, 1, 0.95, 0],
          }),
          transform: [
            {
              translateX: progress.interpolate({
                inputRange: [0, 0.34, 1],
                outputRange: [0, (targetX - startX) * 0.42, targetX - startX],
              }),
            },
            {
              translateY: progress.interpolate({
                inputRange: [0, 0.34, 1],
                outputRange: [0, -rise, targetY - startY],
              }),
            },
            {
              scale: progress.interpolate({
                inputRange: [0, 0.08, 0.8, 1],
                outputRange: [0.3, 1.35, 0.9, 0.35],
              }),
            },
          ],
        },
      ]}
    />
  );
}

export const BalloonBurst = memo(function BalloonBurst({
  burst,
  onComplete,
}: BalloonBurstProps) {
  const [progress] = useState(() => new Animated.Value(0));
  const isFirework = burst.points >= 50;

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: isFirework ? 2400 : 880,
      useNativeDriver: true,
    });
    animation.start(({ finished }) => {
      if (finished) onComplete(burst.id);
    });
    return () => animation.stop();
  }, [burst.id, isFirework, onComplete, progress]);

  return (
    <>
      {isFirework ? (
        <View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, styles.fireworkLayer]}
          testID={`balloon-firework-${burst.id}`}
        >
          <Animated.View
            style={[
              styles.fireworkFlash,
              {
                opacity: progress.interpolate({
                  inputRange: [0, 0.025, 0.09, 0.2, 1],
                  outputRange: [0, 0.78, 0.12, 0.34, 0],
                }),
              },
            ]}
          />
          {Array.from({ length: 32 }, (_, index) => {
            const columns = 8;
            const row = Math.floor(index / columns);
            const column = index % columns;
            const targetX = (column / (columns - 1)) * burst.viewportWidth;
            const targetY =
              burst.y +
              (0.25 + (row / 3) * 0.75) * (burst.viewportHeight - burst.y);
            return (
              <FireworkParticle
                key={`${burst.id}-firework-${index}`}
                startX={burst.x}
                startY={burst.y}
                targetX={targetX}
                targetY={targetY}
                rise={45 + ((index * 37) % 115)}
                delay={index * 20}
                color={FIREWORK_COLORS[index % FIREWORK_COLORS.length]}
              />
            );
          })}
        </View>
      ) : null}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.burst,
          {
            left: burst.x - 64,
            top: burst.y - 64,
            opacity: progress.interpolate({
              inputRange: [0, 0.12, 0.72, 1],
              outputRange: [0, 1, 0.9, 0],
            }),
            transform: [
              {
                scale: progress.interpolate({
                  inputRange: [0, 0.18, 1],
                  outputRange: [0.15, 1.15, 2.15],
                }),
              },
            ],
          },
        ]}
        testID={`balloon-burst-${burst.id}`}
      >
        <View style={styles.burstRing} />
        <View style={[styles.burstRing, styles.burstRingInner]} />
        <Animated.Text
          style={[
            styles.burstPoints,
            {
              opacity: progress.interpolate({
                inputRange: [0, 0.1, 0.7, 1],
                outputRange: [0, 1, 1, 0],
              }),
              transform: [
                {
                  translateY: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [8, -54],
                  }),
                },
                {
                  scale: progress.interpolate({
                    inputRange: [0, 0.15, 0.32, 1],
                    outputRange: [0.3, 1.35, 1, 0.9],
                  }),
                },
              ],
            },
          ]}
        >
          +{burst.points}
        </Animated.Text>
        {Array.from({ length: 12 }, (_, index) => {
          const angle = (index * 360) / 12;
          const distance = index % 2 === 0 ? 70 : 52;
          return (
            <Animated.View
              key={`${burst.id}-spark-${index}`}
              style={[
                styles.burstSpark,
                {
                  opacity: progress.interpolate({
                    inputRange: [0, 0.08, 0.7, 1],
                    outputRange: [0, 1, 0.8, 0],
                  }),
                  transform: [
                    { rotate: `${angle}deg` },
                    {
                      translateY: progress.interpolate({
                        inputRange: [0, 1],
                        outputRange: [-9, -distance],
                      }),
                    },
                  ],
                },
              ]}
            />
          );
        })}
      </Animated.View>
    </>
  );
});

const styles = StyleSheet.create({
  burst: {
    alignItems: 'center',
    height: 128,
    justifyContent: 'center',
    position: 'absolute',
    width: 128,
    zIndex: 26,
  },
  burstRing: {
    backgroundColor: 'rgba(255, 194, 48, 0.42)',
    borderColor: '#FFF9D8',
    borderRadius: 60,
    borderWidth: 6,
    height: 112,
    position: 'absolute',
    width: 112,
  },
  burstRingInner: {
    backgroundColor: 'rgba(255, 110, 63, 0.38)',
    borderColor: '#FF7654',
    borderRadius: 36,
    borderWidth: 4,
    height: 68,
    width: 68,
  },
  burstPoints: {
    color: '#B91F27',
    fontSize: 27,
    fontWeight: '900',
    textShadowColor: '#FFFFFF',
    textShadowRadius: 4,
  },
  burstSpark: {
    backgroundColor: '#FF713D',
    borderColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 2,
    height: 13,
    position: 'absolute',
    width: 13,
  },
  fireworkFlash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#FFF5B8',
    zIndex: 24,
  },
  fireworkLayer: {
    zIndex: 24,
  },
  fireworkParticle: {
    borderColor: '#FFFFFF',
    borderRadius: 5,
    borderWidth: 1,
    height: 9,
    position: 'absolute',
    shadowColor: '#FFFFFF',
    shadowOpacity: 0.95,
    shadowRadius: 9,
    width: 9,
    zIndex: 27,
  },
});
