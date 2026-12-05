import { useMemo } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NovaCameraBackground } from '../ar/NovaCameraBackground';
import { MISSION_BUDDIES } from '../constants/missionBuddies';
import type { MissionBuddy } from '../types/missionBuddy.types';

interface NovaGameplayScreenProps {
  selectedBuddyId: string;
  fallbackBackground?: ImageSourcePropType;
  points?: number;
  onChangeBuddy?: () => void;
}

export function NovaGameplayScreen({
  selectedBuddyId,
  fallbackBackground,
  points = 0,
  onChangeBuddy,
}: NovaGameplayScreenProps) {
  const buddy = useMemo<MissionBuddy | undefined>(
    () => MISSION_BUDDIES.find((item) => item.id === selectedBuddyId),
    [selectedBuddyId],
  );

  return (
    <NovaCameraBackground fallbackSource={fallbackBackground}>
      {(isUsingFallback) => (
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.scene}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Change mission buddy"
              onPress={onChangeBuddy}
              style={({ pressed }) => [
                styles.changeBuddyButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.changeBuddyText}>← Change buddy</Text>
            </Pressable>

            <View
              accessibilityLabel={`${points} points`}
              style={styles.pointsPanel}
            >
              <Text style={styles.star}>★</Text>
              <Text style={styles.pointsText}>{points} Points</Text>
            </View>

            {!isUsingFallback || !fallbackBackground ? (
              <View style={styles.buddyBadge}>
                <Text
                  accessibilityLabel={buddy?.name ?? 'Mission buddy'}
                  style={styles.buddyEmoji}
                >
                  {buddy?.emoji ?? '✨'}
                </Text>
              </View>
            ) : null}
          </View>
        </SafeAreaView>
      )}
    </NovaCameraBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scene: {
    flex: 1,
  },
  changeBuddyButton: {
    alignItems: 'center',
    backgroundColor: '#4169F5',
    borderRadius: 11,
    elevation: 3,
    justifyContent: 'center',
    left: '5%',
    minHeight: 48,
    paddingHorizontal: 17,
    position: 'absolute',
    top: '5%',
    zIndex: 2,
  },
  changeBuddyText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  pointsPanel: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    position: 'absolute',
    right: '5%',
    top: '5%',
    zIndex: 2,
  },
  star: {
    alignItems: 'center',
    backgroundColor: '#FFD44F',
    borderRadius: 20,
    color: '#FFFFFF',
    fontSize: 17,
    height: 32,
    lineHeight: 32,
    overflow: 'hidden',
    textAlign: 'center',
    width: 32,
  },
  pointsText: {
    color: '#252840',
    fontSize: 16,
    fontWeight: '700',
  },
  buddyBadge: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 226, 179, 0.88)',
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 64,
    borderWidth: 3,
    bottom: '5%',
    height: 116,
    justifyContent: 'center',
    position: 'absolute',
    width: 116,
  },
  buddyEmoji: {
    fontSize: 68,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
