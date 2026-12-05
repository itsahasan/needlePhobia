import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

export function NovaBrand() {
  return (
    <View style={styles.container} accessibilityLabel="NOVA">
      <LinearGradient
        colors={['#58D9F5', '#6860EF', '#E56BD5']}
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
    borderColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    height: 21,
    width: 21,
  },
  wordmark: {
    color: '#5148D8',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});
