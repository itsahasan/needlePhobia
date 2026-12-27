import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { novaRadius, novaSpacing, novaTypography, useNovaTheme } from '@/theme';

import type { BlowControls } from '../blowing/hooks/useBlowControls';

interface GameplayControlsBarProps {
  isCompactLayout: boolean;
  isMissionComplete: boolean;
  status: BlowControls['status'];
  isBlowing: boolean;
  message: string | null;
  onStart: () => void;
  onStop: () => void;
  onRestart: () => void;
  onOpenRating: () => void;
}

export const GameplayControlsBar = memo(function GameplayControlsBar({
  isCompactLayout,
  isMissionComplete,
  status,
  isBlowing,
  message,
  onStart,
  onStop,
  onRestart,
  onOpenRating,
}: GameplayControlsBarProps) {
  const { colors, getTextStyle, isDarkMode } = useNovaTheme();
  const handlePrimaryPress = isMissionComplete
    ? onRestart
    : status === 'active'
      ? onStop
      : onStart;

  const primaryLabel = isMissionComplete
    ? 'Play again'
    : status === 'requesting'
      ? 'Starting…'
      : status === 'active'
        ? 'Pause'
        : 'Start';

  return (
    <View
      style={[
        isCompactLayout ? styles.compactControlsBar : styles.controlsPanel,
        isCompactLayout &&
          isDarkMode && { backgroundColor: colors.surface.hudPanel },
      ]}
      testID="gameplay-controls-panel"
    >
      <View
        style={isCompactLayout ? styles.compactStatusRow : styles.statusStack}
      >
        <Text
          style={[
            styles.gameInstructions,
            {
              backgroundColor: colors.surface.hudChip,
              color: colors.text.hud,
            },
            getTextStyle('700', novaTypography.fontSize.xs),
          ]}
        >
          Blow to lift | tilt to steer
        </Text>
        {status === 'active' ? (
          <Text
            style={[
              styles.inputStatus,
              {
                backgroundColor: colors.surface.hudPanel,
                color: colors.text.secondary,
              },
              getTextStyle('600', 12),
            ]}
          >
            {isBlowing
              ? 'Blowing detected! Keep steering.'
              : 'Listening on this device'}
          </Text>
        ) : null}
        {message ? (
          <Text
            accessibilityRole="alert"
            style={[
              styles.inputStatus,
              {
                backgroundColor: colors.surface.hudPanel,
                color: colors.text.secondary,
              },
              getTextStyle('600', 12),
            ]}
          >
            {message}
          </Text>
        ) : null}
      </View>

      <View
        style={
          isCompactLayout ? styles.compactActionsRow : styles.wideActionsColumn
        }
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Restart game"
          onPress={onRestart}
          style={({ pressed }) => [
            styles.actionButton,
            {
              backgroundColor: colors.brand.primary,
              borderBottomColor: colors.shadow.primary,
              shadowColor: colors.shadow.primary,
            },
            isCompactLayout && styles.compactActionButton,
            pressed && styles.pressed,
          ]}
          testID="restart-game-button"
        >
          <Text
            style={[
              styles.actionButtonText,
              { color: colors.text.inverse },
              getTextStyle('700', 15),
            ]}
          >
            ↺ Restart
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Rate NOVA"
          onPress={onOpenRating}
          style={({ pressed }) => [
            styles.actionButton,
            {
              backgroundColor: colors.brand.primary,
              borderBottomColor: colors.shadow.primary,
              shadowColor: colors.shadow.primary,
            },
            isCompactLayout && styles.compactActionButton,
            pressed && styles.pressed,
          ]}
          testID="rating-button"
        >
          <Text
            style={[
              styles.actionButtonText,
              { color: colors.text.inverse },
              getTextStyle('700', 15),
            ]}
          >
            ☆ Rating
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: status === 'requesting' }}
          disabled={status === 'requesting'}
          onPress={handlePrimaryPress}
          style={({ pressed }) => [
            styles.micButton,
            { backgroundColor: colors.brand.primary },
            isCompactLayout && [
              styles.compactMicButton,
              { borderBottomColor: colors.shadow.primary },
            ],
            status === 'active' && {
              backgroundColor: colors.brand.danger,
              borderBottomColor: colors.brand.danger,
            },
            pressed && styles.pressed,
          ]}
          testID="blow-controls-button"
        >
          <Text
            style={[
              styles.micButtonText,
              { color: colors.text.inverse },
              getTextStyle('800', 15),
            ]}
          >
            {primaryLabel}
          </Text>
        </Pressable>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  controlsPanel: {
    alignItems: 'flex-end',
    bottom: novaSpacing.md,
    maxWidth: 180,
    right: 14,
    position: 'absolute',
    zIndex: 30,
  },
  compactControlsBar: {
    alignItems: 'center',
    gap: novaSpacing.sm,
    paddingBottom: 10,
    paddingHorizontal: 14,
    paddingTop: novaSpacing.sm,
    width: '100%',
    zIndex: 30,
  },
  statusStack: {
    alignItems: 'flex-end',
    marginBottom: novaSpacing.sm,
  },
  compactStatusRow: {
    alignItems: 'center',
    gap: novaSpacing.xs,
    width: '100%',
  },
  wideActionsColumn: {
    alignItems: 'flex-end',
    gap: 10,
    width: 132,
  },
  compactActionsRow: {
    flexDirection: 'row',
    gap: novaSpacing.sm,
    width: '100%',
  },
  actionButton: {
    alignItems: 'center',
    borderBottomWidth: 3,
    borderRadius: 11,
    elevation: 4,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: novaSpacing.md,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.24,
    shadowRadius: 8,
    width: '100%',
  },
  compactActionButton: {
    flex: 1,
    paddingHorizontal: novaSpacing.sm,
    width: undefined,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '700',
  },
  gameInstructions: {
    borderRadius: novaRadius.sm,
    fontSize: novaTypography.fontSize.xs,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  micButton: {
    alignItems: 'center',
    borderRadius: novaRadius.lg,
    elevation: 3,
    justifyContent: 'center',
    minHeight: 44,
    minWidth: 104,
    paddingHorizontal: novaSpacing.md,
  },
  compactMicButton: {
    borderBottomWidth: 3,
    borderRadius: 11,
    flex: 1,
    minWidth: 0,
    paddingHorizontal: novaSpacing.sm,
  },
  micButtonText: {
    fontSize: 15,
    fontWeight: '800',
  },
  inputStatus: {
    borderRadius: novaRadius.sm,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
