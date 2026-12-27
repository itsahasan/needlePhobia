import { LinearGradient } from 'expo-linear-gradient';
import { memo, useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { novaRadius, novaSpacing, novaTypography, useNovaTheme } from '@/theme';

interface CelebrationModalProps {
  visible: boolean;
  points: number;
  onPlayAgain: () => void;
  onClose: () => void;
}

const SPARKLES = [
  {
    char: '★',
    colorKey: 'lavender',
    top: 28,
    left: 26,
    size: 18,
  },
  { char: '✦', colorKey: 'gold', top: 14, left: 66, size: 12 },
  { char: '✦', colorKey: 'gold', top: 76, left: 36, size: 13 },
  { char: '★', colorKey: 'gold', top: 180, left: 20, size: 14 },
  { char: '✦', colorKey: 'mint', top: 4, right: 148, size: 18 },
  { char: '★', colorKey: 'gold', top: 14, right: 60, size: 14 },
  {
    char: '★',
    colorKey: 'lavender',
    top: 54,
    right: 44,
    size: 18,
  },
  { char: '✦', colorKey: 'mint', top: 152, right: 24, size: 18 },
] as const;

export const CelebrationModal = memo(function CelebrationModal({
  visible,
  points,
  onPlayAgain,
  onClose,
}: CelebrationModalProps) {
  const { colors, gradients, getTextStyle } = useNovaTheme();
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
      style={[
        styles.backdrop,
        { backgroundColor: colors.surface.modalBackdrop, opacity },
      ]}
      testID="celebration-modal"
    >
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface.white,
            shadowColor: colors.shadow.modal,
            transform: [{ scale }],
          },
        ]}
      >
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          {SPARKLES.map((sparkle, index) => (
            <Text
              key={`sparkle-${index}`}
              style={[
                styles.sparkle,
                {
                  color: colors.sparkle[sparkle.colorKey],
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
            { backgroundColor: colors.surface.pill },
            pressed && styles.pressed,
          ]}
          testID="celebration-close-button"
        >
          <Text
            style={[
              styles.closeButtonText,
              { color: colors.text.primary },
              getTextStyle('700', novaTypography.fontSize.md),
            ]}
          >
            ✕
          </Text>
        </Pressable>

        <Text
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={styles.popperEmoji}
        >
          🎉
        </Text>

        <Text
          style={[
            styles.eyebrow,
            { color: colors.brand.accent },
            getTextStyle('600', novaTypography.fontSize.md),
          ]}
        >
          Wonderful work
        </Text>
        <Text
          style={[
            styles.title,
            { color: colors.text.navy },
            getTextStyle('800', novaTypography.fontSize.hero),
          ]}
        >
          Hooray!
        </Text>
        <Text
          style={[
            styles.subtitle,
            { color: colors.text.muted },
            getTextStyle('400', 15),
          ]}
        >
          Great job! You popped all the balloons.
        </Text>

        <View
          accessibilityLabel={`Earned ${points} points`}
          style={[
            styles.pointsPill,
            {
              backgroundColor: colors.surface.pointsPill,
              borderColor: colors.border.pointsPill,
            },
          ]}
        >
          <Text
            style={[
              styles.pointsText,
              { color: colors.brand.accentDeep },
              getTextStyle('700', novaTypography.fontSize.md),
            ]}
          >
            +{points} Points
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Play again"
          onPress={onPlayAgain}
          style={({ pressed }) => [
            styles.playAgainButton,
            { shadowColor: colors.shadow.primary },
            pressed && styles.pressed,
          ]}
          testID="celebration-play-again-button"
        >
          <LinearGradient
            colors={gradients.celebrationButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text
              style={[
                styles.buttonText,
                { color: colors.text.inverse },
                getTextStyle('700', novaTypography.fontSize.lg),
              ]}
            >
              Play again ↺
            </Text>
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
    justifyContent: 'center',
    paddingHorizontal: novaSpacing.lg,
    zIndex: 50,
  },
  card: {
    alignItems: 'center',
    borderRadius: novaRadius.xl,
    elevation: 10,
    maxWidth: 380,
    overflow: 'hidden',
    paddingHorizontal: 28,
    paddingVertical: 30,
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
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
    lineHeight: 18,
  },
  popperEmoji: {
    fontSize: 54,
    marginBottom: novaSpacing.sm,
  },
  eyebrow: {
    fontSize: novaTypography.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  title: {
    fontSize: novaTypography.fontSize.hero,
    fontWeight: '800',
    letterSpacing: -0.6,
    marginTop: 2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: novaSpacing.sm,
    textAlign: 'center',
  },
  pointsPill: {
    borderRadius: novaRadius.pill,
    borderWidth: 1,
    marginTop: 20,
    paddingHorizontal: 18,
    paddingVertical: 6,
  },
  pointsText: {
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
  },
  playAgainButton: {
    borderRadius: novaRadius.pill,
    elevation: 4,
    marginTop: 22,
    overflow: 'hidden',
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
    fontSize: novaTypography.fontSize.lg,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
});
