import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { novaColors, novaGradients, novaTypography } from '@/theme';

export function NovaBrand() {
  return (
    <View style={styles.container} accessibilityLabel="NOVA">
      <LinearGradient
        colors={novaGradients.brandMark}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.mark}
      />
      <Text style={styles.wordmark}>NOVA</Text>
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
    borderColor: novaColors.surface.white,
    borderRadius: 20,
    borderWidth: 1,
    height: 21,
    width: 21,
  },
  wordmark: {
    color: novaColors.brand.wordmark,
    fontSize: novaTypography.fontSize.lg,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});
