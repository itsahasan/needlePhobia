import { LinearGradient } from 'expo-linear-gradient';
import { memo, useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

interface CelebrationModalProps {
  visible: boolean;
  points: number;
  onPlayAgain: () => void;
}

const SPARKLES = [
  { char: '★', color: '#A996FF', top: 28, left: 26, size: 18 },
  { char: '✦', color: '#FFC947', top: 14, left: 66, size: 12 },
  { char: '✦', color: '#FFC947', top: 76, left: 36, size: 13 },
  { char: '★', color: '#FFC947', top: 180, left: 20, size: 14 },
  { char: '✦', color: '#8FE3D9', top: 4, right: 148, size: 18 },
  { char: '★', color: '#FFC947', top: 14, right: 60, size: 14 },
  { char: '★', color: '#A996FF', top: 54, right: 44, size: 18 },
  { char: '✦', color: '#8FE3D9', top: 152, right: 24, size: 18 },
] as const;

export const CelebrationModal = memo(function CelebrationModal({
  visible,
  points,
  onPlayAgain,
}: CelebrationModalProps) {
  const [scale] = useState(() => new Animated.Value(0.85));
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!visible) {
      scale.setValue(0.85);
      opacity.setValue(0);
      return;
    }

    const animation = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 65,
        useNativeDriver: true,
      }),
    ]);

    animation.start();
    return () => animation.stop();
  }, [opacity, scale, visible]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      accessibilityViewIsModal
      style={[styles.backdrop, { opacity }]}
      testID="celebration-modal"
    >
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          {SPARKLES.map((sparkle, index) => (
            <Text
              key={`sparkle-${index}`}
              style={[
                styles.sparkle,
                {
                  color: sparkle.color,
                  fontSize: sparkle.size,
                  top: sparkle.top,
                  ...('left' in sparkle
                    ? { left: sparkle.left }
                    : { right: sparkle.right }),
                },
              ]}
            >
              {sparkle.char}
            </Text>
          ))}
        </View>

        <Text
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={styles.popperEmoji}
        >
          🎉
        </Text>

        <Text style={styles.eyebrow}>Wonderful work</Text>
        <Text style={styles.title}>Hooray!</Text>
        <Text style={styles.subtitle}>
          Great job! You popped all the balloons.
        </Text>

        <View
          accessibilityLabel={`Earned ${points} points`}
          style={styles.pointsPill}
        >
          <Text style={styles.pointsText}>+{points} Points</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Play again"
          onPress={onPlayAgain}
          style={({ pressed }) => [
            styles.playAgainButton,
            pressed && styles.pressed,
          ]}
          testID="celebration-play-again-button"
        >
          <LinearGradient
            colors={['#4F74FF', '#3A58E8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Play again ↺</Text>
          </LinearGradient>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    backgroundColor: 'rgba(20, 26, 46, 0.36)',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 50,
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    elevation: 10,
    maxWidth: 380,
    overflow: 'hidden',
    paddingHorizontal: 28,
    paddingVertical: 30,
    shadowColor: '#1B2444',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    width: '100%',
  },
  sparkle: {
    position: 'absolute',
  },
  popperEmoji: {
    fontSize: 54,
    marginBottom: 8,
  },
  eyebrow: {
    color: '#6558F5',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  title: {
    color: '#182038',
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -0.6,
    marginTop: 2,
    textAlign: 'center',
  },
  subtitle: {
    color: '#6C7388',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    textAlign: 'center',
  },
  pointsPill: {
    backgroundColor: '#EFEBFF',
    borderColor: '#C9C0FF',
    borderRadius: 999,
    borderWidth: 1,
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 6,
  },
  pointsText: {
    color: '#5D4FD8',
    fontSize: 16,
    fontWeight: '700',
  },
  playAgainButton: {
    borderRadius: 999,
    elevation: 4,
    marginTop: 22,
    overflow: 'hidden',
    shadowColor: '#3A58E8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    width: '76%',
  },
  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
});
