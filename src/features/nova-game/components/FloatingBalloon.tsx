import { LinearGradient } from 'expo-linear-gradient';
import { memo, useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import type { NovaBalloonConfig } from '../constants/balloon';
import { shadeHexColor } from '../utils/color';

interface FloatingBalloonProps {
  balloon: NovaBalloonConfig;
}

export const FloatingBalloon = memo(function FloatingBalloon({
  balloon,
}: FloatingBalloonProps) {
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
});

const styles = StyleSheet.create({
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
});
