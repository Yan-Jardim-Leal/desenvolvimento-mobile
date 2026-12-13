import { useContext } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DataContext } from '../context/DataContext';
import { Parcel } from '../types';
import { activePlantation, parcelCrop } from '../data/queries';
import { cropColors } from '../utils/labels';
import { formatArea } from '../utils/format';
import { colors, fontSize, radius, spacing } from '../theme/colors';

interface Props {
  parcels: Parcel[];
  selectedId: string;
  onSelect: (parcel: Parcel) => void;
}

const COLUMNS = ['PARCELA', 'CULTURA', 'ÁREA', 'HUMIDADE'];

export default function ParcelTable({ parcels, selectedId, onSelect }: Props) {
  const { data } = useContext(DataContext);
  return (
    <View style={styles.table}>
      <View style={styles.row}>
        {COLUMNS.map((column) => (
          <Text key={column} style={[styles.cell, styles.head, column === 'CULTURA' && styles.wide]}>
            {column}
          </Text>
        ))}
      </View>
      {parcels.map((parcel) => {
        const crop = parcelCrop(data, parcel);
        const active = Boolean(activePlantation(data, parcel.id));
        return (
          <Pressable key={parcel.id} onPress={() => onSelect(parcel)} style={[styles.row, parcel.id === selectedId && styles.selected]}>
            <Text style={[styles.cell, styles.bold]}>{parcel.code}</Text>
            <View style={[styles.cell, styles.wide, styles.crop]}>
              <View style={[styles.dot, { backgroundColor: cropColors[crop] ?? '#3C8FC9' }]} />
              <Text style={styles.text}>{crop}</Text>
            </View>
            <Text style={[styles.cell, styles.text]}>{formatArea(parcel.areaHa)}</Text>
            <Text style={[styles.cell, styles.bold]}>{active ? `${parcel.sensors.humidity} %` : '--'}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  table: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md, paddingHorizontal: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  selected: { backgroundColor: colors.successSurface, borderLeftWidth: 3, borderLeftColor: colors.primary },
  cell: { flex: 1 },
  wide: { flex: 1.6 },
  head: { fontSize: fontSize.xs, fontWeight: '700', color: colors.muted },
  bold: { fontSize: fontSize.sm, fontWeight: '700', color: colors.text },
  text: { fontSize: fontSize.sm, color: colors.text },
  crop: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
