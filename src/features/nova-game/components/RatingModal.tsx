import { LinearGradient } from 'expo-linear-gradient';
import { memo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  novaColors,
  novaGradients,
  novaRadius,
  novaSpacing,
  novaTypography,
} from '@/theme';

interface RatingModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmitRating?: (stars: number) => void;
}

const STAR_OPTIONS = [1, 2, 3, 4, 5] as const;

export const RatingModal = memo(function RatingModal({
  visible,
  onClose,
  onSubmitRating,
}: RatingModalProps) {
  const [selectedStars, setSelectedStars] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (!visible) {
    return null;
  }

  const handleClose = () => {
    setSelectedStars(0);
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = () => {
    if (selectedStars === 0) {
      return;
    }

    onSubmitRating?.(selectedStars);
    setSubmitted(true);
  };

  return (
    <View
      accessibilityViewIsModal
      style={styles.backdrop}
      testID="rating-modal"
    >
      <View style={styles.card}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close rating popup"
          hitSlop={8}
          onPress={handleClose}
          style={({ pressed }) => [
            styles.closeButton,
            pressed && styles.pressed,
          ]}
          testID="rating-close-button"
        >
          <Text style={styles.closeButtonText}>✕</Text>
        </Pressable>

        {submitted ? (
          <>
            <Text style={styles.eyebrow}>Thank you!</Text>
            <Text style={styles.title}>You rated {selectedStars} ★</Text>
            <Text style={styles.subtitle}>
              Your anonymous rating helps us make NOVA calmer and more fun.
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to game"
              onPress={handleClose}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
              testID="rating-done-button"
            >
              <LinearGradient
                colors={novaGradients.celebrationButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Back to game</Text>
              </LinearGradient>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.eyebrow}>Anonymous feedback</Text>
            <Text style={styles.title}>How was NOVA?</Text>
            <Text style={styles.subtitle}>
              Tap the stars to let us know how you liked playing.
            </Text>

            <View style={styles.starsRow}>
              {STAR_OPTIONS.map((star) => {
                const isFilled = star <= selectedStars;
                return (
                  <Pressable
                    key={star}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: selectedStars === star }}
                    accessibilityLabel={`${star} ${star === 1 ? 'star' : 'stars'}`}
                    hitSlop={6}
                    onPress={() => setSelectedStars(star)}
                    style={({ pressed }) => [
                      styles.starButton,
                      pressed && styles.pressed,
                    ]}
                    testID={`rating-star-${star}`}
                  >
                    <Text
                      style={[
                        styles.starIcon,
                        isFilled && styles.starIconFilled,
                      ]}
                    >
                      {isFilled ? '★' : '☆'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Submit rating"
              accessibilityState={{ disabled: selectedStars === 0 }}
              disabled={selectedStars === 0}
              onPress={handleSubmit}
              style={({ pressed }) => [
                styles.primaryButton,
                selectedStars === 0 && styles.disabledButton,
                pressed && styles.pressed,
              ]}
              testID="rating-submit-button"
            >
              <LinearGradient
                colors={
                  selectedStars > 0
                    ? novaGradients.celebrationButton
                    : novaGradients.primaryButtonDisabled
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>Send rating</Text>
              </LinearGradient>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    backgroundColor: novaColors.surface.modalBackdrop,
    justifyContent: 'center',
    paddingHorizontal: novaSpacing.lg,
    zIndex: 55,
  },
  card: {
    alignItems: 'center',
    backgroundColor: novaColors.surface.white,
    borderRadius: novaRadius.xl,
    elevation: 10,
    maxWidth: 380,
    paddingHorizontal: 28,
    paddingVertical: 30,
    shadowColor: novaColors.shadow.modal,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    width: '100%',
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
  eyebrow: {
    color: novaColors.brand.accent,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '600',
    marginTop: novaSpacing.xs,
    textAlign: 'center',
  },
  title: {
    color: novaColors.text.navy,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: novaSpacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    color: novaColors.text.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: novaSpacing.sm,
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    gap: novaSpacing.sm,
    marginTop: 22,
  },
  starButton: {
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  starIcon: {
    color: novaColors.border.pill,
    fontSize: 38,
  },
  starIconFilled: {
    color: novaColors.brand.star,
  },
  primaryButton: {
    borderRadius: novaRadius.pill,
    elevation: 4,
    marginTop: 24,
    overflow: 'hidden',
    shadowColor: novaColors.shadow.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    width: '78%',
  },
  disabledButton: {
    opacity: 0.9,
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
