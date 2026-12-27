import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { novaTypography, useNovaTheme } from '@/theme';

export function NovaBrand() {
  const { colors, gradients, getTextStyle } = useNovaTheme();

  return (
    <View style={styles.container} accessibilityLabel="NOVA">
      <LinearGradient
        colors={gradients.brandMark}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.mark, { borderColor: colors.surface.white }]}
      />
      <Text
        style={[
          styles.wordmark,
          { color: colors.brand.wordmark },
          getTextStyle('800', novaTypography.fontSize.lg),
        ]}
      >
        NOVA
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
  },
  mark: {
    borderRadius: 20,
    borderWidth: 1,
    height: 21,
    width: 21,
  },
  wordmark: {
    fontSize: novaTypography.fontSize.lg,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});
