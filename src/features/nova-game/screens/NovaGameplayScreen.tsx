import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NovaCameraBackground } from '../ar/NovaCameraBackground';
import { NOVA_BALLOONS, type NovaBalloonConfig } from '../constants/balloon';
import { useNovaGameplay, type BurstState } from '../hooks/useNovaGameplay';
import { MISSION_BUDDIES } from '../constants/missionBuddies';
import type { MissionBuddy } from '../types/missionBuddy.types';

function shadeHexColor(color: string, amount: number): string {
  const value = Number.parseInt(color.slice(1), 16);
  const channels = [16, 8, 0].map((shift) => (value >> shift) & 0xff);
  const adjusted = channels.map((channel) =>
    Math.round(channel + (amount >= 0 ? 255 - channel : channel) * amount),
  );

  return `#${adjusted.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

interface NovaGameplayScreenProps {
  selectedBuddyId: string;
  fallbackBackground?: ImageSourcePropType;
  points?: number;
  onChangeBuddy?: () => void;
  onPointsChange?: (points: number) => void;
}

function FloatingBalloon({ balloon }: { balloon: NovaBalloonConfig }) {
  const [float] = useState(() => new Animated.Value(0));
  const [sway] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.sequence([
      Animated.delay(balloon.delayMs),
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(float, {
              toValue: 1,
              duration: balloon.durationMs,
              useNativeDriver: true,
            }),
            Animated.timing(float, {
              toValue: 0,
              duration: balloon.durationMs,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(sway, {
              toValue: 1,
              duration: balloon.durationMs * 1.2,
              useNativeDriver: true,
            }),
            Animated.timing(sway, {
              toValue: -1,
              duration: balloon.durationMs * 2.4,
              useNativeDriver: true,
            }),
            Animated.timing(sway, {
              toValue: 0,
              duration: balloon.durationMs * 1.2,
              useNativeDriver: true,
            }),
          ]),
        ]),
      ),
    ]);

    animation.start();
    return () => animation.stop();
  }, [balloon, float, sway]);

  const transform = [
    {
      translateY: float.interpolate({
        inputRange: [0, 1],
        outputRange: [balloon.floatDistance, -balloon.floatDistance],
      }),
    },
    {
      translateX: sway.interpolate({
        inputRange: [-1, 0, 1],
        outputRange: [-balloon.swayDistance, 0, balloon.swayDistance],
      }),
    },
    { scale: balloon.depth },
  ];

  return (
    <Animated.View
      accessible
      accessibilityLabel={`${balloon.points} points balloon`}
      style={[
        styles.balloon,
        {
          height: balloon.size + 42,
          left: balloon.left,
          marginLeft: -balloon.size / 2,
          opacity: 0.48 + balloon.depth * 0.52,
          top: balloon.top,
          width: balloon.size,
          zIndex: Math.round(balloon.depth * 10),
          transform,
        },
      ]}
      testID={balloon.id}
    >
      <LinearGradient
        colors={[
          shadeHexColor(balloon.color, -0.3),
          shadeHexColor(balloon.color, 0.14),
          balloon.color,
          shadeHexColor(balloon.color, -0.2),
        ]}
        locations={[0, 0.34, 0.68, 1]}
        start={{ x: 0, y: 0.35 }}
        end={{ x: 1, y: 0.65 }}
        style={[
          styles.balloonBody,
          {
            borderRadius: balloon.size * 0.38,
            height: balloon.size * 0.78,
            width: balloon.size * 0.67,
          },
        ]}
      >
        <View style={styles.balloonShine} />
        <View style={styles.balloonGlint} />
        <Text style={styles.balloonValue}>+{balloon.points}</Text>
      </LinearGradient>
      <View
        style={[
          styles.balloonKnot,
          { backgroundColor: balloon.color, top: balloon.size * 0.73 },
        ]}
      />
      <View style={styles.balloonRibbon}>
        {Array.from({ length: 7 }, (_, index) => (
          <View
            key={`${balloon.id}-ribbon-${index}`}
            style={[
              styles.balloonRibbonSegment,
              {
                backgroundColor: shadeHexColor(
                  balloon.color,
                  index % 2 ? 0.15 : -0.1,
                ),
                transform: [{ rotate: index % 2 ? '-28deg' : '28deg' }],
              },
            ]}
          />
        ))}
      </View>
    </Animated.View>
  );
}

function BalloonBurst({
  burst,
  onComplete,
}: {
  burst: BurstState;
  onComplete: (id: string) => void;
}) {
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
                color={['#FFF6A5', '#FFAE3D', '#FF6685', '#65E4FF'][index % 4]}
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
}

function FireworkParticle({
  startX,
  startY,
  targetX,
  targetY,
  rise,
  delay,
  color,
}: {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  rise: number;
  delay: number;
  color: string;
}) {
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

export function NovaGameplayScreen({
  selectedBuddyId,
  fallbackBackground,
  points = 0,
  onChangeBuddy,
  onPointsChange,
}: NovaGameplayScreenProps) {
  const game = useNovaGameplay(points);
  const [buddyBob] = useState(() => new Animated.Value(0));
  const buddy = useMemo<MissionBuddy | undefined>(
    () => MISSION_BUDDIES.find((item) => item.id === selectedBuddyId),
    [selectedBuddyId],
  );

  useEffect(() => {
    onPointsChange?.(game.score);
  }, [game.score, onPointsChange]);

  useEffect(() => {
    const bob = Animated.loop(
      Animated.sequence([
        Animated.timing(buddyBob, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(buddyBob, {
          toValue: 0,
          duration: 850,
          useNativeDriver: true,
        }),
      ]),
    );
    bob.start();
    return () => bob.stop();
  }, [buddyBob]);

  return (
    <NovaCameraBackground fallbackSource={fallbackBackground}>
      {() => (
        <SafeAreaView style={styles.safeArea}>
          <View
            onLayout={({ nativeEvent }) =>
              game.updateViewport(
                nativeEvent.layout.width,
                nativeEvent.layout.height,
              )
            }
            style={styles.scene}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Change mission buddy"
              onPress={onChangeBuddy}
              style={({ pressed }) => [
                styles.changeBuddyButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.changeBuddyText}>← Change buddy</Text>
            </Pressable>

            <View
              accessibilityLabel={`${game.score} points`}
              style={styles.pointsPanel}
            >
              <Text style={styles.star}>★</Text>
              <Text style={styles.pointsText}>{game.score} Points</Text>
            </View>

            {NOVA_BALLOONS.filter((balloon) =>
              game.activeBalloonIds.has(balloon.id),
            ).map((balloon) => (
              <FloatingBalloon key={balloon.id} balloon={balloon} />
            ))}
            <View
              accessibilityLabel={buddy?.name ?? 'Mission buddy'}
              style={[
                styles.buddyBadge,
                {
                  left: `${game.buddy.x * 100}%`,
                  marginLeft: -58,
                  marginTop: -58,
                  top: `${game.buddy.y * 100}%`,
                  transform: [{ scale: 0.52 + game.buddy.depth * 0.78 }],
                  zIndex: 12 + Math.round(game.buddy.depth * 8),
                },
              ]}
            >
              <Animated.Text
                style={[
                  styles.buddyEmoji,
                  {
                    transform: [
                      {
                        translateY: buddyBob.interpolate({
                          inputRange: [0, 1],
                          outputRange: [2, -3],
                        }),
                      },
                    ],
                  },
                ]}
              >
                {buddy?.emoji ?? '\u2728'}
              </Animated.Text>
            </View>
            {game.bursts.map((burst) => (
              <BalloonBurst
                key={burst.id}
                burst={burst}
                onComplete={game.removeBurst}
              />
            ))}
            <View style={styles.controlsPanel}>
              <Text style={styles.gameInstructions}>
                Blow to lift | tilt to steer
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: game.status === 'requesting' }}
                disabled={game.status === 'requesting'}
                onPress={game.status === 'active' ? game.stop : game.start}
                style={({ pressed }) => [
                  styles.micButton,
                  game.status === 'active' && styles.micButtonActive,
                  pressed && styles.pressed,
                ]}
                testID="blow-controls-button"
              >
                <Text style={styles.micButtonText}>
                  {game.status === 'requesting'
                    ? 'Starting…'
                    : game.status === 'active'
                      ? 'Pause'
                      : 'Start'}
                </Text>
              </Pressable>
              {game.status === 'active' ? (
                <Text style={styles.inputStatus}>
                  {game.detection.isBlowing
                    ? 'Blowing detected! Keep steering.'
                    : 'Listening on this device'}
                </Text>
              ) : null}
              {game.message ? (
                <Text accessibilityRole="alert" style={styles.inputStatus}>
                  {game.message}
                </Text>
              ) : null}
            </View>
            {game.activeBalloonIds.size === 0 ? (
              <Pressable
                accessibilityRole="button"
                onPress={game.reset}
                style={({ pressed }) => [
                  styles.playAgainButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.micButtonText}>Play again</Text>
              </Pressable>
            ) : null}
          </View>
        </SafeAreaView>
      )}
    </NovaCameraBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scene: {
    flex: 1,
  },
  changeBuddyButton: {
    alignItems: 'center',
    backgroundColor: '#4169F5',
    borderRadius: 11,
    elevation: 3,
    justifyContent: 'center',
    left: '5%',
    minHeight: 48,
    paddingHorizontal: 17,
    position: 'absolute',
    top: '5%',
    zIndex: 20,
  },
  changeBuddyText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  pointsPanel: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    position: 'absolute',
    right: '5%',
    top: '5%',
    zIndex: 20,
  },
  star: {
    alignItems: 'center',
    backgroundColor: '#FFD44F',
    borderRadius: 20,
    color: '#FFFFFF',
    fontSize: 17,
    height: 32,
    lineHeight: 32,
    overflow: 'hidden',
    textAlign: 'center',
    width: 32,
  },
  pointsText: {
    color: '#252840',
    fontSize: 16,
    fontWeight: '700',
  },
  buddyBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 226, 179, 0.88)',
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 64,
    borderWidth: 3,
    height: 116,
    justifyContent: 'center',
    position: 'absolute',
    width: 116,
  },
  balloon: {
    alignItems: 'center',
    position: 'absolute',
  },
  balloonBody: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    overflow: 'hidden',
  },
  balloonShine: {
    backgroundColor: 'rgba(255,255,255,0.58)',
    borderRadius: 20,
    height: '37%',
    marginLeft: '17%',
    marginTop: '15%',
    transform: [{ rotate: '22deg' }],
    width: '12%',
  },
  balloonGlint: {
    backgroundColor: 'rgba(255,255,255,0.32)',
    borderRadius: 20,
    height: '25%',
    left: '70%',
    position: 'absolute',
    top: '18%',
    transform: [{ rotate: '-22deg' }],
    width: '8%',
  },
  balloonValue: {
    backgroundColor: '#FFF8F6',
    borderColor: '#C9252C',
    borderRadius: 10,
    borderWidth: 2,
    bottom: '4%',
    color: '#C9252C',
    fontSize: 14,
    fontWeight: '900',
    left: '18%',
    position: 'absolute',
    minWidth: 42,
    overflow: 'hidden',
    paddingHorizontal: 5,
    paddingVertical: 2,
    textAlign: 'center',
    textShadowColor: '#FFFFFF',
    textShadowRadius: 2,
  },
  balloonKnot: {
    height: 9,
    position: 'absolute',
    transform: [{ rotate: '45deg' }],
    width: 9,
  },
  balloonRibbon: {
    alignItems: 'center',
    gap: 1,
    marginTop: -1,
  },
  balloonRibbonSegment: {
    borderRadius: 3,
    height: 8,
    width: 4,
  },
  controlsPanel: {
    alignItems: 'center',
    alignSelf: 'flex-end',
    bottom: 16,
    maxWidth: 180,
    right: 14,
    position: 'absolute',
    zIndex: 30,
  },
  gameInstructions: {
    backgroundColor: 'rgba(255,255,255,0.82)',
    borderRadius: 8,
    color: '#24304B',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 5,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  micButton: {
    alignItems: 'center',
    backgroundColor: '#4169F5',
    borderRadius: 18,
    elevation: 3,
    justifyContent: 'center',
    minHeight: 36,
    minWidth: 92,
    paddingHorizontal: 13,
  },
  micButtonActive: {
    backgroundColor: '#E95C65',
  },
  micButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  inputStatus: {
    color: '#31405D',
    fontSize: 12,
    marginTop: 6,
    textAlign: 'center',
  },
  playAgainButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#4169F5',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 14,
    position: 'absolute',
    top: '48%',
    zIndex: 40,
  },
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
  buddyEmoji: {
    fontSize: 68,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
