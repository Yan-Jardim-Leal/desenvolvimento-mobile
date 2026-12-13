import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme/colors';

interface Props {
  children: ReactNode;
  footer?: ReactNode;
  dark?: boolean;
}

export default function Screen({ children, footer, dark = false }: Props) {
  return (
    <View style={[styles.container, dark && styles.dark]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {footer && <View style={styles.footer}>{footer}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  dark: { backgroundColor: colors.scanner },
  content: { padding: spacing.lg, gap: spacing.md },
  footer: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.sm },
});
