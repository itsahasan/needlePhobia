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
      accessible={false}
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

export function NovaGameplayScreen({
  selectedBuddyId,
  fallbackBackground,
  points = 0,
  onChangeBuddy,
}: NovaGameplayScreenProps) {
  const buddy = useMemo<MissionBuddy | undefined>(
    () => MISSION_BUDDIES.find((item) => item.id === selectedBuddyId),
    [selectedBuddyId],
  );
  return (
    <NovaCameraBackground fallbackSource={fallbackBackground}>
      {(isUsingFallback) => (
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.scene}>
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
              accessibilityLabel={`${points} points`}
              style={styles.pointsPanel}
            >
              <Text style={styles.star}>★</Text>
              <Text style={styles.pointsText}>{points} Points</Text>
            </View>

            {NOVA_BALLOONS.map((balloon) => (
              <FloatingBalloon key={balloon.id} balloon={balloon} />
            ))}

            {!isUsingFallback || !fallbackBackground ? (
              <View style={styles.buddyBadge}>
                <Text
                  accessibilityLabel={buddy?.name ?? 'Mission buddy'}
                  style={styles.buddyEmoji}
                >
                  {buddy?.emoji ?? '✨'}
                </Text>
              </View>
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
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 226, 179, 0.88)',
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 64,
    borderWidth: 3,
    bottom: '5%',
    height: 116,
    justifyContent: 'center',
    position: 'absolute',
    width: 116,
    zIndex: 20,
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
  buddyEmoji: {
    fontSize: 68,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
