import { StyleSheet, Text } from 'react-native';
import { colors, fontSize } from '../theme/colors';

export default function ErrorText({ message }: { message: string }) {
  if (!message) return null;
  return <Text style={styles.text}>{message}</Text>;
}

const styles = StyleSheet.create({
  text: { color: colors.danger, fontSize: fontSize.sm },
});
