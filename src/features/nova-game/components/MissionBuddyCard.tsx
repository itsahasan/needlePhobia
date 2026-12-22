import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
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
    backgroundColor: '#FFFFFF',
    borderColor: '#CEC9FF',
    borderRadius: 28,
    borderWidth: 1,
    justifyContent: 'flex-start',
    minHeight: 348,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 18,
  },
  largeCard: {
    minHeight: 475,
    paddingTop: 10,
  },
  selectedCard: {
    borderColor: '#6258ED',
    borderWidth: 2,
    shadowColor: '#6258ED',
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
    color: '#25314D',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 10,
    textAlign: 'center',
  },
  largeName: {
    fontSize: 30,
    marginTop: 8,
  },
  agePill: {
    alignItems: 'center',
    backgroundColor: '#EEEAFF',
    borderColor: '#8D83FF',
    borderRadius: 24,
    borderWidth: 1,
    justifyContent: 'center',
    marginTop: 16,
    minHeight: 42,
    paddingHorizontal: 24,
    width: '78%',
  },
  largeAgePill: {
    marginTop: 16,
    minHeight: 42,
  },
  selectedAgePill: {
    backgroundColor: '#E4E0FF',
    borderColor: '#6258ED',
  },
  ageText: {
    color: '#5C4FD1',
    fontSize: 18,
    fontWeight: '600',
  },
  selectedIndicator: {
    backgroundColor: '#6258ED',
    borderRadius: 12,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  selectedIndicatorText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
