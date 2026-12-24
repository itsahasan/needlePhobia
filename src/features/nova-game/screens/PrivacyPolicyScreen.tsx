import { LinearGradient } from 'expo-linear-gradient';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  novaColors,
  novaGradients,
  novaRadius,
  novaSpacing,
  novaTypography,
} from '@/theme';

import { NovaBrand } from '../components/NovaBrand';
import {
  PRIVACY_POLICY_ITEMS,
  PRIVACY_POLICY_LAST_UPDATED,
} from '../constants/privacyPolicy';

interface PrivacyPolicyScreenProps {
  onBack?: () => void;
}

export function PrivacyPolicyScreen({ onBack }: PrivacyPolicyScreenProps) {
  const { width: screenWidth } = useWindowDimensions();
  const isTwoColumn = screenWidth >= 720;

  return (
    <LinearGradient
      colors={novaGradients.screenBackground}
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
          <View style={styles.topBar}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to mission buddies"
              onPress={onBack}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
              testID="privacy-back-button"
            >
              <LinearGradient
                colors={novaGradients.primaryButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.backButtonGradient}
              >
                <Text style={styles.backButtonText}>← Back buddy</Text>
              </LinearGradient>
            </Pressable>

            <View style={styles.brandWrapper}>
              <NovaBrand />
            </View>

            <View style={styles.topBarSpacer} />
          </View>

          <View style={styles.header}>
            <Text style={styles.eyebrow}>Privacy Policy</Text>
            <Text style={styles.title}>Your privacy, made simple</Text>
            <Text style={styles.subtitle}>
              NOVA is a game, not a data collector. Here&apos;s what that means
              for you and your family.
            </Text>
          </View>

          <View style={styles.card}>
            <View
              style={[styles.itemsGrid, isTwoColumn && styles.itemsGridWide]}
            >
              {PRIVACY_POLICY_ITEMS.map((item) => (
                <View
                  key={item.number}
                  style={[
                    styles.itemRow,
                    isTwoColumn && styles.itemRowTwoColumn,
                  ]}
                  testID={`privacy-item-${item.number}`}
                >
                  <View
                    accessibilityElementsHidden
                    importantForAccessibility="no-hide-descendants"
                    style={styles.numberBadge}
                  >
                    <Text style={styles.numberText}>{item.number}</Text>
                  </View>
                  <View style={styles.itemContent}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    <Text style={styles.itemDescription}>
                      {item.description}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.footer}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Got it, back to buddies"
              onPress={onBack}
              style={({ pressed }) => [
                styles.gotItButton,
                pressed && styles.pressed,
              ]}
              testID="privacy-got-it-button"
            >
              <LinearGradient
                colors={novaGradients.primaryButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gotItGradient}
              >
                <Text style={styles.gotItText}>Got it, back to buddies</Text>
              </LinearGradient>
            </Pressable>

            <Text style={styles.lastUpdated}>
              Last updated: {PRIVACY_POLICY_LAST_UPDATED}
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
    alignItems: 'center',
    flexGrow: 1,
    paddingBottom: novaSpacing.xl,
    paddingHorizontal: novaSpacing.lg,
    paddingTop: novaSpacing.md,
  },
  topOrb: {
    borderColor: novaColors.border.orb,
    borderRadius: 300,
    borderWidth: 2,
    height: 430,
    position: 'absolute',
    right: -150,
    top: -250,
    width: 430,
  },
  bottomOrb: {
    borderColor: novaColors.border.orb,
    borderRadius: 300,
    borderWidth: 2,
    bottom: -300,
    height: 520,
    left: -250,
    position: 'absolute',
    width: 520,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    maxWidth: 1020,
    width: '100%',
  },
  backButton: {
    borderRadius: novaRadius.md,
    elevation: 3,
    overflow: 'hidden',
    shadowColor: novaColors.shadow.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
  },
  backButtonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: novaSpacing.md,
    paddingVertical: 10,
  },
  backButtonText: {
    color: novaColors.text.inverse,
    fontSize: 15,
    fontWeight: '700',
  },
  brandWrapper: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: novaSpacing.sm,
  },
  topBarSpacer: {
    width: 112,
  },
  header: {
    alignItems: 'center',
    marginTop: novaSpacing.xl,
    maxWidth: 560,
  },
  eyebrow: {
    color: novaColors.brand.accent,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  title: {
    color: novaColors.text.heading,
    fontSize: novaTypography.fontSize.title,
    fontWeight: '800',
    letterSpacing: -0.7,
    lineHeight: 40,
    marginTop: 6,
    textAlign: 'center',
  },
  subtitle: {
    color: novaColors.text.primary,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    textAlign: 'center',
  },
  card: {
    backgroundColor: novaColors.surface.white,
    borderColor: novaColors.border.card,
    borderRadius: novaRadius.xl,
    borderWidth: 1,
    elevation: 2,
    marginTop: novaSpacing.lg,
    maxWidth: 880,
    paddingHorizontal: novaSpacing.lg,
    paddingVertical: 28,
    shadowColor: novaColors.shadow.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    width: '100%',
  },
  itemsGrid: {
    gap: 22,
  },
  itemsGridWide: {
    columnGap: 32,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 24,
  },
  itemRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  itemRowTwoColumn: {
    width: '47%',
  },
  numberBadge: {
    alignItems: 'center',
    backgroundColor: novaColors.surface.pill,
    borderRadius: novaRadius.pill,
    height: 30,
    justifyContent: 'center',
    marginTop: 2,
    width: 30,
  },
  numberText: {
    color: novaColors.brand.accentStrong,
    fontSize: novaTypography.fontSize.sm,
    fontWeight: '700',
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    color: novaColors.text.heading,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  itemDescription: {
    color: novaColors.text.primary,
    fontSize: novaTypography.fontSize.sm,
    lineHeight: 21,
  },
  footer: {
    alignItems: 'center',
    marginTop: 28,
    width: '100%',
  },
  gotItButton: {
    borderRadius: novaRadius.md,
    elevation: 4,
    overflow: 'hidden',
    shadowColor: novaColors.shadow.primary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  gotItGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 28,
    paddingVertical: 12,
  },
  gotItText: {
    color: novaColors.text.inverse,
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
  },
  lastUpdated: {
    color: novaColors.text.secondary,
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
});
