import { memo } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useDisplayPreferencesStore } from '@/store/useDisplayPreferencesStore';
import { novaRadius, novaSpacing, novaTypography, useNovaTheme } from '@/theme';

interface DisplayPreferencesToggleProps {
  style?: StyleProp<ViewStyle>;
}

interface ToggleSwitchItemProps {
  label: string;
  accessibilityLabel: string;
  checked: boolean;
  onPress: () => void;
  testID: string;
}

const ToggleSwitchItem = memo(function ToggleSwitchItem({
  label,
  accessibilityLabel,
  checked,
  onPress,
  testID,
}: ToggleSwitchItemProps) {
  const { colors, getTextStyle } = useNovaTheme();

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked }}
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [styles.toggleItem, pressed && styles.pressed]}
      testID={testID}
    >
      <View
        style={[
          styles.track,
          {
            backgroundColor: checked
              ? colors.surface.toggleTrackOn
              : colors.surface.toggleTrackOff,
            justifyContent: checked ? 'flex-end' : 'flex-start',
          },
        ]}
      >
        <View
          style={[
            styles.thumb,
            { backgroundColor: colors.surface.toggleThumb },
          ]}
        />
      </View>
      <Text
        style={[
          styles.label,
          { color: colors.text.navy },
          getTextStyle('600', novaTypography.fontSize.sm),
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
});

/**
 * Compact top-corner toggle pill matching the NOVA prototype:
 * lets children, parents, or nurses switch Bold text and Dark mode at any time.
 */
export const DisplayPreferencesToggle = memo(function DisplayPreferencesToggle({
  style,
}: DisplayPreferencesToggleProps) {
  const isBoldText = useDisplayPreferencesStore((state) => state.isBoldText);
  const isDarkMode = useDisplayPreferencesStore((state) => state.isDarkMode);
  const toggleBoldText = useDisplayPreferencesStore(
    (state) => state.toggleBoldText,
  );
  const toggleDarkMode = useDisplayPreferencesStore(
    (state) => state.toggleDarkMode,
  );
  const { colors } = useNovaTheme();

  return (
    <View
      style={[
        styles.pill,
        {
          backgroundColor: colors.surface.hudPanel,
          borderColor: colors.border.hudPanel,
          shadowColor: colors.shadow.modal,
        },
        style,
      ]}
      testID="display-preferences-toggle"
    >
      <ToggleSwitchItem
        accessibilityLabel="Bold text"
        checked={isBoldText}
        label="Bold"
        onPress={toggleBoldText}
        testID="bold-text-toggle"
      />
      <ToggleSwitchItem
        accessibilityLabel="Dark mode"
        checked={isDarkMode}
        label="Dark"
        onPress={toggleDarkMode}
        testID="dark-mode-toggle"
      />
    </View>
  );
});

const styles = StyleSheet.create({
  pill: {
    alignItems: 'center',
    borderRadius: novaRadius.pill,
    borderWidth: 1,
    elevation: 4,
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
  },
  toggleItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    minHeight: 32,
  },
  track: {
    alignItems: 'center',
    borderRadius: novaRadius.pill,
    flexDirection: 'row',
    height: 20,
    paddingHorizontal: 2,
    width: 36,
  },
  thumb: {
    borderRadius: novaRadius.pill,
    elevation: 2,
    height: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 2,
    width: 16,
  },
  label: {
    fontSize: novaTypography.fontSize.sm,
    marginRight: novaSpacing.xs / 2,
  },
  pressed: {
    opacity: 0.82,
  },
});
