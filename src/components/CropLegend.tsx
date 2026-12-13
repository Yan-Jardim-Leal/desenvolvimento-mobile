import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DataContext } from '../context/DataContext';
import { Parcel } from '../types';
import { parcelCrop } from '../data/queries';
import { cropColors } from '../utils/labels';
import { colors, fontSize, spacing } from '../theme/colors';

export default function CropLegend({ parcels }: { parcels: Parcel[] }) {
  const { data } = useContext(DataContext);
  const crops = [...new Set(parcels.map((parcel) => parcelCrop(data, parcel)))];
  return (
    <View style={styles.legend}>
      {crops.map((crop) => (
        <View key={crop} style={styles.item}>
          <View style={[styles.dot, { backgroundColor: cropColors[crop] ?? '#3C8FC9' }]} />
          <Text style={styles.text}>{crop}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  item: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: { width: 8, height: 8, borderRadius: 4 },
  text: { fontSize: fontSize.xs, color: colors.muted },
});
