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

import { DisplayPreferencesToggle } from '@/components/common/DisplayPreferencesToggle';
import { novaSpacing, novaTypography, useNovaTheme } from '@/theme';

import { MissionBuddyCard } from '../components/MissionBuddyCard';
import { NovaBrand } from '../components/NovaBrand';
import { MISSION_BUDDIES } from '../constants/missionBuddies';

interface MissionBuddySelectionScreenProps {
  onContinue?: (buddyId: string) => void;
  onOpenPrivacyPolicy?: () => void;
}

const HORIZONTAL_PADDING = novaSpacing.lg;
const CARD_GAP = 18;

export function MissionBuddySelectionScreen({
  onContinue,
  onOpenPrivacyPolicy,
}: MissionBuddySelectionScreenProps) {
  const { colors, gradients, getTextStyle } = useNovaTheme();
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
      colors={gradients.screenBackground}
      locations={[0, 0.42, 0.72, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View
        pointerEvents="none"
        style={[styles.topOrb, { borderColor: colors.border.orb }]}
      />
      <View
        pointerEvents="none"
        style={[styles.bottomOrb, { borderColor: colors.border.orb }]}
      />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topActionsRow}>
            <DisplayPreferencesToggle />
          </View>

          <View style={styles.header}>
            <NovaBrand />

            <Text
              style={[
                styles.eyebrow,
                { color: colors.brand.accent },
                getTextStyle('600', novaTypography.fontSize.md),
              ]}
            >
              Your adventure starts here
            </Text>
            <Text
              style={[
                styles.title,
                { color: colors.text.heading },
                getTextStyle('800', novaTypography.fontSize.title),
              ]}
            >
              Choose your mission buddy
            </Text>
            <Text
              style={[
                styles.subtitle,
                { color: colors.text.primary },
                getTextStyle('400', 15),
              ]}
            >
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
                    ? gradients.primaryButton
                    : gradients.primaryButtonDisabled
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
              >
                <Text
                  style={[
                    styles.buttonText,
                    { color: colors.text.inverse },
                    getTextStyle('700', 17),
                  ]}
                >
                  {selectedBuddy
                    ? `Continue with ${selectedBuddy.name}`
                    : 'Choose a buddy to continue'}
                </Text>
              </LinearGradient>
            </Pressable>

            <Text
              style={[
                styles.privacyNote,
                { color: colors.text.primary },
                getTextStyle('400', novaTypography.fontSize.sm),
              ]}
            >
              No personal information is required.
            </Text>

            {onOpenPrivacyPolicy ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Privacy Policy"
                hitSlop={10}
                onPress={onOpenPrivacyPolicy}
                style={({ pressed }) => [
                  styles.privacyLinkButton,
                  pressed && styles.pressedButton,
                ]}
                testID="privacy-policy-link"
              >
                <View
                  style={[
                    styles.privacyLinkAccent,
                    { backgroundColor: colors.brand.primary },
                  ]}
                />
                <Text
                  style={[
                    styles.privacyLinkText,
                    { color: colors.text.heading },
                    getTextStyle('700', novaTypography.fontSize.sm),
                  ]}
                >
                  Privacy Policy
                </Text>
              </Pressable>
            ) : null}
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
  topActionsRow: {
    alignItems: 'flex-end',
    paddingHorizontal: novaSpacing.lg,
    paddingTop: novaSpacing.sm,
    width: '100%',
  },
  topOrb: {
    borderRadius: 300,
    borderWidth: 2,
    height: 430,
    position: 'absolute',
    right: -150,
    top: -250,
    width: 430,
  },
  bottomOrb: {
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
    paddingHorizontal: novaSpacing.lg,
    paddingTop: 10,
  },
  eyebrow: {
    fontSize: novaTypography.fontSize.md,
    fontWeight: '600',
    marginTop: 22,
    textAlign: 'center',
  },
  title: {
    fontSize: novaTypography.fontSize.title,
    fontWeight: '800',
    letterSpacing: -0.8,
    lineHeight: 39,
    marginTop: novaSpacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    marginTop: novaSpacing.md,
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
    paddingHorizontal: novaSpacing.lg,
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
    paddingHorizontal: novaSpacing.md,
    paddingVertical: 10,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  privacyNote: {
    fontSize: novaTypography.fontSize.sm,
    marginTop: 18,
    textAlign: 'center',
  },
  privacyLinkButton: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
    minHeight: 36,
    paddingHorizontal: novaSpacing.sm,
    paddingVertical: novaSpacing.xs,
  },
  privacyLinkAccent: {
    borderRadius: 2,
    height: 16,
    width: 2.5,
  },
  privacyLinkText: {
    fontSize: novaTypography.fontSize.sm,
    fontWeight: '700',
  },
});
