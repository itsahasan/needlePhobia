import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MissionBuddyCard } from '../components/MissionBuddyCard';
import { NovaBrand } from '../components/NovaBrand';
import { MISSION_BUDDIES } from '../constants/missionBuddies';

interface MissionBuddySelectionScreenProps {
  onContinue?: (buddyId: string) => void;
}

const HORIZONTAL_PADDING = 24;
const CARD_GAP = 18;

export function MissionBuddySelectionScreen({
  onContinue,
}: MissionBuddySelectionScreenProps) {
  const { width: screenWidth } = useWindowDimensions();
  const [selectedBuddyId, setSelectedBuddyId] = useState<string | null>(null);

  const isWideScreen = screenWidth >= 900;

  const cardWidth = useMemo(() => {
    if (isWideScreen) {
      return Math.min(
        370,
        (screenWidth - 2 * HORIZONTAL_PADDING - 2 * CARD_GAP) / 3,
      );
    }

    return Math.min(292, screenWidth - 2 * HORIZONTAL_PADDING);
  }, [isWideScreen, screenWidth]);

  const selectedBuddy = MISSION_BUDDIES.find(
    (buddy) => buddy.id === selectedBuddyId,
  );

  const handleContinue = () => {
    if (!selectedBuddyId) {
      return;
    }

    onContinue?.(selectedBuddyId);
  };

  return (
    <LinearGradient
      colors={['#F8F3FA', '#F2F1FF', '#EAF8FF', '#FFF1E4']}
      locations={[0, 0.42, 0.72, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View pointerEvents="none" style={styles.topOrb} />
      <View pointerEvents="none" style={styles.bottomOrb} />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <NovaBrand />

            <Text style={styles.eyebrow}>Your adventure starts here</Text>
            <Text style={styles.title}>Choose your mission buddy</Text>
            <Text style={styles.subtitle}>
              Pick the character that feels right for you. You can change it
              later.
            </Text>
          </View>

          {isWideScreen ? (
            <View style={styles.desktopCards}>
              {MISSION_BUDDIES.map((buddy) => (
                <MissionBuddyCard
                  key={buddy.id}
                  buddy={buddy}
                  width={cardWidth}
                  large
                  selected={selectedBuddyId === buddy.id}
                  onPress={setSelectedBuddyId}
                />
              ))}
            </View>
          ) : (
            <ScrollView
              horizontal
              contentContainerStyle={styles.mobileCards}
              showsHorizontalScrollIndicator={false}
              snapToInterval={cardWidth + CARD_GAP}
              decelerationRate="fast"
            >
              {MISSION_BUDDIES.map((buddy, index) => (
                <View
                  key={buddy.id}
                  style={{
                    marginRight:
                      index === MISSION_BUDDIES.length - 1 ? 0 : CARD_GAP,
                  }}
                >
                  <MissionBuddyCard
                    buddy={buddy}
                    width={cardWidth}
                    selected={selectedBuddyId === buddy.id}
                    onPress={setSelectedBuddyId}
                  />
                </View>
              ))}
            </ScrollView>
          )}

          <View style={styles.footer}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: !selectedBuddyId }}
              disabled={!selectedBuddyId}
              onPress={handleContinue}
              style={({ pressed }) => [
                styles.continueButton,
                !selectedBuddyId && styles.disabledButton,
                pressed && styles.pressedButton,
              ]}
              testID="continue-button"
            >
              <LinearGradient
                colors={
                  selectedBuddyId
                    ? ['#4D6CF5', '#3E5DEB']
                    : ['#A8B5F8', '#9BAAF0']
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text style={styles.buttonText}>
                  {selectedBuddy
                    ? `Continue with ${selectedBuddy.name}`
                    : 'Choose a buddy to continue'}
                </Text>
              </LinearGradient>
            </Pressable>

            <Text style={styles.privacyNote}>
              No personal information is required.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 28,
  },
  topOrb: {
    borderColor: 'rgba(111, 98, 230, 0.08)',
    borderRadius: 300,
    borderWidth: 2,
    height: 430,
    position: 'absolute',
    right: -150,
    top: -250,
    width: 430,
  },
  bottomOrb: {
    borderColor: 'rgba(111, 98, 230, 0.08)',
    borderRadius: 300,
    borderWidth: 2,
    bottom: -300,
    height: 520,
    left: -250,
    position: 'absolute',
    width: 520,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 18,
  },
  eyebrow: {
    color: '#6558F5',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 28,
    textAlign: 'center',
  },
  title: {
    color: '#080812',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.8,
    lineHeight: 39,
    marginTop: 4,
    textAlign: 'center',
  },
  subtitle: {
    color: '#25314D',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 16,
    maxWidth: 620,
    textAlign: 'center',
  },
  desktopCards: {
    alignItems: 'stretch',
    flexDirection: 'row',
    gap: CARD_GAP,
    justifyContent: 'center',
    marginTop: 54,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  mobileCards: {
    alignItems: 'stretch',
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 34,
  },
  footer: {
    alignItems: 'center',
    marginTop: 36,
    paddingHorizontal: 24,
  },
  continueButton: {
    borderRadius: 11,
    maxWidth: 460,
    overflow: 'hidden',
    width: '100%',
  },
  disabledButton: {
    opacity: 0.95,
  },
  pressedButton: {
    opacity: 0.86,
    transform: [{ scale: 0.99 }],
  },
  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  privacyNote: {
    color: '#25314D',
    fontSize: 14,
    marginTop: 18,
    textAlign: 'center',
  },
});
