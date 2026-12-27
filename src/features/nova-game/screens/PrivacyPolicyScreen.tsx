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

import { DisplayPreferencesToggle } from '@/components/common/DisplayPreferencesToggle';
import { novaRadius, novaSpacing, novaTypography, useNovaTheme } from '@/theme';

import { NovaBrand } from '../components/NovaBrand';
import {
  PRIVACY_POLICY_ITEMS,
  PRIVACY_POLICY_LAST_UPDATED,
} from '../constants/privacyPolicy';

interface PrivacyPolicyScreenProps {
  onBack?: () => void;
}

export function PrivacyPolicyScreen({ onBack }: PrivacyPolicyScreenProps) {
  const { colors, gradients, getTextStyle } = useNovaTheme();
  const { width: screenWidth } = useWindowDimensions();
  const isTwoColumn = screenWidth >= 720;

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
          <View style={styles.topBar}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to mission buddies"
              onPress={onBack}
              style={({ pressed }) => [
                styles.backButton,
                { shadowColor: colors.shadow.primary },
                pressed && styles.pressed,
              ]}
              testID="privacy-back-button"
            >
              <LinearGradient
                colors={gradients.primaryButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.backButtonGradient}
              >
                <Text
                  style={[
                    styles.backButtonText,
                    { color: colors.text.inverse },
                    getTextStyle('700', 15),
                  ]}
                >
                  ← Back buddy
                </Text>
              </LinearGradient>
            </Pressable>

            <View style={styles.brandWrapper}>
              <NovaBrand />
            </View>

            <DisplayPreferencesToggle />
          </View>

          <View style={styles.header}>
            <Text
              style={[
                styles.eyebrow,
                { color: colors.brand.accent },
                getTextStyle('600', novaTypography.fontSize.md),
              ]}
            >
              Privacy Policy
            </Text>
            <Text
              style={[
                styles.title,
                { color: colors.text.heading },
                getTextStyle('800', novaTypography.fontSize.title),
              ]}
            >
              Your privacy, made simple
            </Text>
            <Text
              style={[
                styles.subtitle,
                { color: colors.text.primary },
                getTextStyle('400', 15),
              ]}
            >
              NOVA is a game, not a data collector. Here&apos;s what that means
              for you and your family.
            </Text>
          </View>

          <View
            style={[
              styles.card,
              {
                backgroundColor: colors.surface.white,
                borderColor: colors.border.card,
                shadowColor: colors.shadow.accent,
              },
            ]}
          >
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
                    style={[
                      styles.numberBadge,
                      { backgroundColor: colors.surface.pill },
                    ]}
                  >
                    <Text
                      style={[
                        styles.numberText,
                        { color: colors.brand.accentStrong },
                        getTextStyle('700', novaTypography.fontSize.sm),
                      ]}
                    >
                      {item.number}
                    </Text>
                  </View>
                  <View style={styles.itemContent}>
                    <Text
                      style={[
                        styles.itemTitle,
                        { color: colors.text.heading },
                        getTextStyle('700', 17),
                      ]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        styles.itemDescription,
                        { color: colors.text.primary },
                        getTextStyle('400', novaTypography.fontSize.sm),
                      ]}
                    >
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
                { shadowColor: colors.shadow.primary },
                pressed && styles.pressed,
              ]}
              testID="privacy-got-it-button"
            >
              <LinearGradient
                colors={gradients.primaryButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gotItGradient}
              >
                <Text
                  style={[
                    styles.gotItText,
                    { color: colors.text.inverse },
                    getTextStyle('700', novaTypography.fontSize.md),
                  ]}
                >
                  Got it, back to buddies
                </Text>
              </LinearGradient>
            </Pressable>

            <Text
              style={[
                styles.lastUpdated,
                { color: colors.text.secondary },
                getTextStyle('400', 13),
              ]}
            >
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
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: novaSpacing.sm,
    justifyContent: 'space-between',
    maxWidth: 1020,
    width: '100%',
  },
  backButton: {
    borderRadius: novaRadius.md,
    elevation: 3,
    overflow: 'hidden',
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
    fontSize: 15,
    fontWeight: '700',
  },
  brandWrapper: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: novaSpacing.sm,
  },
  header: {
    alignItems: 'center',
    marginTop: novaSpacing.xl,
    maxWidth: 560,
  },
  eyebrow: {
    fontSize: novaTypography.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  title: {
    fontSize: novaTypography.fontSize.title,
    fontWeight: '800',
    letterSpacing: -0.7,
    lineHeight: 40,
    marginTop: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    textAlign: 'center',
  },
  card: {
    borderRadius: novaRadius.xl,
    borderWidth: 1,
    elevation: 2,
    marginTop: novaSpacing.lg,
    maxWidth: 880,
    paddingHorizontal: novaSpacing.lg,
    paddingVertical: 28,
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
    borderRadius: novaRadius.pill,
    height: 30,
    justifyContent: 'center',
    marginTop: 2,
    width: 30,
  },
  numberText: {
    fontSize: novaTypography.fontSize.sm,
    fontWeight: '700',
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  itemDescription: {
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
    fontSize: novaTypography.fontSize.md,
    fontWeight: '700',
  },
  lastUpdated: {
    fontSize: 13,
    marginTop: 12,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
});
