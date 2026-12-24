import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { novaColors, novaRadius, novaSpacing, novaTypography } from '@/theme';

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
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${buddy.name}, ${buddy.ageRange}`}
      onPress={() => onPress(buddy.id)}
      style={({ pressed }) => [
        styles.card,
        { width },
        large && styles.largeCard,
        selected && styles.selectedCard,
        pressed && styles.pressedCard,
      ]}
      testID={`mission-buddy-${buddy.id}`}
    >
      <View
        style={[
          styles.avatar,
          { backgroundColor: buddy.avatarBackgroundColor },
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

      <Text style={[styles.name, large && styles.largeName]}>{buddy.name}</Text>

      <View
        style={[
          styles.agePill,
          large && styles.largeAgePill,
          selected && styles.selectedAgePill,
        ]}
      >
        <Text style={styles.ageText}>{buddy.ageRange}</Text>
      </View>

      {selected ? (
        <View style={styles.selectedIndicator}>
          <Text style={styles.selectedIndicatorText}>Selected</Text>
        </View>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: novaColors.surface.white,
    borderColor: novaColors.border.card,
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
    borderColor: novaColors.brand.accentStrong,
    borderWidth: 2,
    shadowColor: novaColors.shadow.accent,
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
    color: novaColors.text.primary,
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
    backgroundColor: novaColors.surface.pill,
    borderColor: novaColors.border.pill,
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
  selectedAgePill: {
    backgroundColor: novaColors.surface.pillSelected,
    borderColor: novaColors.brand.accentStrong,
  },
  ageText: {
    color: novaColors.brand.accentDark,
    fontSize: novaTypography.fontSize.lg,
    fontWeight: '600',
  },
  selectedIndicator: {
    backgroundColor: novaColors.brand.accentStrong,
    borderRadius: novaRadius.md,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: novaSpacing.xs,
  },
  selectedIndicatorText: {
    color: novaColors.text.inverse,
    fontSize: novaTypography.fontSize.xs,
    fontWeight: '700',
  },
});
