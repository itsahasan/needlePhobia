import { LinearGradient } from 'expo-linear-gradient';
import { memo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  novaColors,
  novaGradients,
  novaRadius,
  novaSpacing,
  novaTypography,
} from '@/theme';

export interface RatingFeedback {
  stars: number;
  comment: string;
}

interface RatingModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmitRating?: (feedback: RatingFeedback) => void;
}

const STAR_OPTIONS = [1, 2, 3, 4, 5] as const;
const MAX_COMMENT_LENGTH = 200;

export const RatingModal = memo(function RatingModal({
  visible,
  onClose,
  onSubmitRating,
}: RatingModalProps) {
  const [selectedStars, setSelectedStars] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!visible) {
    return null;
  }

  const handleClose = () => {
    setSelectedStars(0);
    setComment('');
    setSubmitted(false);
    onClose();
  };

  const handleCommentChange = (value: string) => {
    setComment(value.slice(0, MAX_COMMENT_LENGTH));
  };

  const handleSubmit = () => {
    if (selectedStars === 0) {
      return;
    }

    onSubmitRating?.({
      stars: selectedStars,
      comment: comment.trim().slice(0, MAX_COMMENT_LENGTH),
    });
    setSubmitted(true);
  };

  return (
    <KeyboardAvoidingView
      accessibilityViewIsModal
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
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
              Your anonymous feedback helps us make NOVA calmer and more fun.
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
            <Text style={styles.title}>Rate Your Experience</Text>
            <Text style={styles.subtitle}>
              How did NOVA feel today? Tap a star.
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

            <View style={styles.divider} />

            <View style={styles.commentSection}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentLabel}>Tell us more</Text>
                <View style={styles.optionalPill}>
                  <Text style={styles.optionalText}>Optional</Text>
                </View>
              </View>

              <View style={styles.commentBox}>
                <TextInput
                  accessibilityLabel="Tell us more (optional)"
                  maxLength={MAX_COMMENT_LENGTH}
                  multiline
                  onChangeText={handleCommentChange}
                  placeholder="What did you like? What could be better?"
                  placeholderTextColor={novaColors.text.muted}
                  style={styles.commentInput}
                  testID="rating-comment-input"
                  textAlignVertical="top"
                  value={comment}
                />
                <Text style={styles.charCount} testID="rating-char-count">
                  {comment.length} / {MAX_COMMENT_LENGTH}
                </Text>
              </View>

              <Text style={styles.privacyReminder}>
                Please don&apos;t include your name or other personal details.
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Submit review"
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
                <Text style={styles.buttonText}>Submit review</Text>
              </LinearGradient>
            </Pressable>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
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
    maxWidth: 420,
    paddingHorizontal: 26,
    paddingVertical: 28,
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
    color: novaColors.text.heading,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: novaSpacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    color: novaColors.text.primary,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    gap: novaSpacing.sm,
    marginTop: 18,
  },
  starButton: {
    alignItems: 'center',
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  starIcon: {
    color: novaColors.brand.accentStrong,
    fontSize: 38,
  },
  starIconFilled: {
    color: novaColors.brand.star,
  },
  divider: {
    backgroundColor: novaColors.surface.pill,
    height: 1,
    marginVertical: 18,
    width: '100%',
  },
  commentSection: {
    width: '100%',
  },
  commentHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  commentLabel: {
    color: novaColors.text.heading,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
  },
  optionalPill: {
    backgroundColor: novaColors.surface.pill,
    borderRadius: novaRadius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  optionalText: {
    color: novaColors.brand.accentDark,
    fontSize: 12,
    fontWeight: '600',
  },
  commentBox: {
    backgroundColor: '#F7F6FF',
    borderColor: novaColors.border.card,
    borderRadius: 14,
    borderWidth: 1,
    minHeight: 92,
    paddingBottom: 24,
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  commentInput: {
    color: novaColors.text.heading,
    fontSize: novaTypography.fontSize.sm,
    minHeight: 56,
    padding: 0,
  },
  charCount: {
    bottom: 8,
    color: novaColors.text.secondary,
    fontSize: 12,
    position: 'absolute',
    right: 12,
  },
  privacyReminder: {
    color: novaColors.text.secondary,
    fontSize: 12,
    marginTop: 8,
  },
  primaryButton: {
    borderRadius: novaRadius.pill,
    elevation: 4,
    marginTop: 20,
    overflow: 'hidden',
    shadowColor: novaColors.shadow.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    width: '100%',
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
