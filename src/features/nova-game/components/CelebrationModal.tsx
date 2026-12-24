import { LinearGradient } from 'expo-linear-gradient';
import { memo, useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import {
  novaColors,
  novaGradients,
  novaRadius,
  novaSpacing,
  novaTypography,
} from '@/theme';

interface CelebrationModalProps {
  visible: boolean;
  points: number;
  onPlayAgain: () => void;
  onClose: () => void;
}

const SPARKLES = [
  {
    char: '★',
    color: novaColors.sparkle.lavender,
    top: 28,
    left: 26,
    size: 18,
  },
  { char: '✦', color: novaColors.sparkle.gold, top: 14, left: 66, size: 12 },
  { char: '✦', color: novaColors.sparkle.gold, top: 76, left: 36, size: 13 },
  { char: '★', color: novaColors.sparkle.gold, top: 180, left: 20, size: 14 },
  { char: '✦', color: novaColors.sparkle.mint, top: 4, right: 148, size: 18 },
  { char: '★', color: novaColors.sparkle.gold, top: 14, right: 60, size: 14 },
  {
    char: '★',
    color: novaColors.sparkle.lavender,
    top: 54,
    right: 44,
    size: 18,
  },
  { char: '✦', color: novaColors.sparkle.mint, top: 152, right: 24, size: 18 },
] as const;

export const CelebrationModal = memo(function CelebrationModal({
  visible,
  points,
  onPlayAgain,
  onClose,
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

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close celebration popup"
          hitSlop={8}
          onPress={onClose}
          style={({ pressed }) => [
            styles.closeButton,
            pressed && styles.pressed,
          ]}
          testID="celebration-close-button"
        >
          <Text style={styles.closeButtonText}>✕</Text>
        </Pressable>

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
            colors={novaGradients.celebrationButton}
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
    backgroundColor: novaColors.surface.modalBackdrop,
    justifyContent: 'center',
    paddingHorizontal: novaSpacing.lg,
    zIndex: 50,
  },
  card: {
    alignItems: 'center',
    backgroundColor: novaColors.surface.white,
    borderRadius: novaRadius.xl,
    elevation: 10,
    maxWidth: 380,
    overflow: 'hidden',
    paddingHorizontal: 28,
    paddingVertical: 30,
    shadowColor: novaColors.shadow.modal,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    width: '100%',
  },
  sparkle: {
    position: 'absolute',
  },
  closeButton: {
    alignItems: 'center',
    backgroundColor: novaColors.surface.pill,
    borderRadius: novaRadius.pill,
    height: 36,
    justifyContent: 'center',
    position: 'absolute',
    right: 14,
    top: 14,
    width: 36,
    zIndex: 2,
  },
  closeButtonText: {
    color: novaColors.text.primary,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
    lineHeight: 18,
  },
  popperEmoji: {
    fontSize: 54,
    marginBottom: novaSpacing.sm,
  },
  eyebrow: {
    color: novaColors.brand.accent,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  title: {
    color: novaColors.text.navy,
    fontSize: novaTypography.fontSize.hero,
    fontWeight: '800',
    letterSpacing: -0.6,
    marginTop: 2,
    textAlign: 'center',
  },
  subtitle: {
    color: novaColors.text.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: novaSpacing.sm,
    textAlign: 'center',
  },
  pointsPill: {
    backgroundColor: novaColors.surface.pointsPill,
    borderColor: novaColors.border.pointsPill,
    borderRadius: novaRadius.pill,
    borderWidth: 1,
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 6,
  },
  pointsText: {
    color: novaColors.brand.accentDeep,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
  },
  playAgainButton: {
    borderRadius: novaRadius.pill,
    elevation: 4,
    marginTop: 22,
    overflow: 'hidden',
    shadowColor: novaColors.shadow.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    width: '76%',
  },
  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: novaSpacing.lg,
    paddingVertical: 12,
  },
  buttonText: {
    color: novaColors.text.inverse,
    fontSize: novaTypography.fontSize.lg,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
});
