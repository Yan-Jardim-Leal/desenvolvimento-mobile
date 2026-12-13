import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius, spacing } from '../theme/colors';

interface Props {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  labels?: Record<string, string>;
}

export default function ChipGroup({ options, value, onChange, labels }: Props) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const selected = option === value;
        return (
          <Pressable key={option} onPress={() => onChange(option)} style={[styles.chip, selected && styles.selected]}>
            <Text style={[styles.label, selected && styles.selectedLabel]}>{labels?.[option] ?? option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { fontSize: fontSize.sm, color: colors.text },
  selectedLabel: { color: colors.white, fontWeight: '600' },
});
