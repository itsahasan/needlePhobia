import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { novaRadius, novaSpacing, novaTypography, useNovaTheme } from '@/theme';

import type { MissionBuddy } from '../types/missionBuddy.types';

interface MissionBuddyCardProps {
  buddy: MissionBuddy;
  selected: boolean;
  onPress: (buddyId: string) => void;
  width: number;
  large?: boolean;
}

export const MissionBuddyCard = memo(function MissionBuddyCard({
  buddy,
  selected,
  onPress,
  width,
  large = false,
}: MissionBuddyCardProps) {
  const { colors, getTextStyle, isDarkMode } = useNovaTheme();
  const themedAvatarColor =
    isDarkMode && buddy.id in colors.buddyAvatar
      ? colors.buddyAvatar[buddy.id as keyof typeof colors.buddyAvatar]
      : buddy.avatarBackgroundColor;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${buddy.name}, ${buddy.ageRange}`}
      onPress={() => onPress(buddy.id)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface.white,
          borderColor: colors.border.card,
          width,
        },
        large && styles.largeCard,
        selected && [
          styles.selectedCard,
          {
            borderColor: colors.brand.accentStrong,
            shadowColor: colors.shadow.accent,
          },
        ],
        pressed && styles.pressedCard,
      ]}
      testID={`mission-buddy-${buddy.id}`}
    >
      <View
        style={[
          styles.avatar,
          { backgroundColor: themedAvatarColor },
          large && styles.largeAvatar,
        ]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Image
          resizeMode="contain"
          source={buddy.image}
          style={[styles.avatarImage, large && styles.largeAvatarImage]}
          testID={`mission-buddy-image-${buddy.id}`}
        />
      </View>

      <Text
        style={[
          styles.name,
          { color: colors.text.primary },
          large && styles.largeName,
          getTextStyle('800', large ? 30 : novaTypography.fontSize.xl),
        ]}
      >
        {buddy.name}
      </Text>

      <View
        style={[
          styles.agePill,
          {
            backgroundColor: colors.surface.pill,
            borderColor: colors.border.pill,
          },
          large && styles.largeAgePill,
          selected && {
            backgroundColor: colors.surface.pillSelected,
            borderColor: colors.brand.accentStrong,
          },
        ]}
      >
        <Text
          style={[
            styles.ageText,
            { color: colors.brand.accentDark },
            getTextStyle('600', novaTypography.fontSize.lg),
          ]}
        >
          {buddy.ageRange}
        </Text>
      </View>

      {selected ? (
        <View
          style={[
            styles.selectedIndicator,
            { backgroundColor: colors.brand.accentStrong },
          ]}
        >
          <Text
            style={[
              styles.selectedIndicatorText,
              { color: colors.text.inverse },
              getTextStyle('700', novaTypography.fontSize.xs),
            ]}
          >
            Selected
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    borderRadius: novaRadius.xl,
    borderWidth: 1,
    justifyContent: 'flex-start',
    minHeight: 348,
    paddingHorizontal: novaSpacing.md,
    paddingTop: novaSpacing.md,
    paddingBottom: 18,
  },
  largeCard: {
    minHeight: 475,
    paddingTop: 10,
  },
  selectedCard: {
    borderWidth: 2,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 4,
  },
  pressedCard: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
  },
  avatar: {
    alignItems: 'center',
    borderRadius: 112,
    height: 220,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 220,
  },
  largeAvatar: {
    borderRadius: 132,
    height: 260,
    width: 260,
  },
  avatarImage: {
    height: 176,
    width: 176,
  },
  largeAvatarImage: {
    height: 212,
    width: 212,
  },
  name: {
    fontSize: novaTypography.fontSize.xl,
    fontWeight: '800',
    marginTop: 10,
    textAlign: 'center',
  },
  largeName: {
    fontSize: 30,
    marginTop: novaSpacing.sm,
  },
  agePill: {
    alignItems: 'center',
    borderRadius: novaSpacing.lg,
    borderWidth: 1,
    justifyContent: 'center',
    marginTop: novaSpacing.md,
    minHeight: 42,
    paddingHorizontal: novaSpacing.lg,
    width: '78%',
  },
  largeAgePill: {
    marginTop: novaSpacing.md,
    minHeight: 42,
  },
  ageText: {
    fontSize: novaTypography.fontSize.lg,
    fontWeight: '600',
  },
  selectedIndicator: {
    borderRadius: novaRadius.md,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: novaSpacing.xs,
  },
  selectedIndicatorText: {
    fontSize: novaTypography.fontSize.xs,
    fontWeight: '700',
  },
});
