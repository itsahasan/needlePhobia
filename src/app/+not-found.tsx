import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { novaSpacing, novaTypography, useNovaTheme } from '@/theme';

export default function NotFoundScreen() {
  const { colors, getTextStyle } = useNovaTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View
        style={[styles.container, { backgroundColor: colors.surface.white }]}
      >
        <Text
          style={[
            styles.title,
            { color: colors.text.heading },
            getTextStyle('700', 20),
          ]}
        >
          This screen doesn&apos;t exist.
        </Text>

        <Link href="/" style={styles.link}>
          <Text
            style={[
              styles.linkText,
              { color: colors.brand.primary },
              getTextStyle('600', novaTypography.fontSize.sm),
            ]}
          >
            Go to home screen!
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: novaSpacing.lg,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  linkText: {
    fontSize: novaTypography.fontSize.sm,
    fontWeight: '600',
  },
});
