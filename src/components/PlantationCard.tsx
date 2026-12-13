import { useContext } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DataContext } from '../context/DataContext';
import { Parcel } from '../types';
import { activePlantation, cropName } from '../data/queries';
import { plantStatusTones } from '../utils/labels';
import { formatDate } from '../utils/dates';
import { formatArea } from '../utils/format';
import { colors, fontSize, spacing } from '../theme/colors';
import Badge from './Badge';
import Card from './Card';
import IconTile from './IconTile';
import InfoRow from './InfoRow';

export default function PlantationCard({ parcel }: { parcel: Parcel }) {
  const { data } = useContext(DataContext);
  const plantation = activePlantation(data, parcel.id);
  const status = plantation?.status ?? 'Pousio';
  return (
    <Card>
      <View style={styles.header}>
        <IconTile icon={plantation ? 'sprout' : 'grass'} tone={plantation ? 'success' : 'neutral'} size={48} />
        <View style={styles.texts}>
          <Text style={styles.crop}>{plantation ? cropName(data, plantation.cropTypeId) : 'Sem plantação'}</Text>
          <Text style={styles.meta}>
            {plantation ? 'Plantação atual' : 'Parcela em pousio'} · {formatArea(parcel.areaHa)}
          </Text>
        </View>
        <Badge label={status} tone={plantStatusTones[status]} />
      </View>
      {plantation && (
        <>
          <InfoRow label="Data de plantação" value={formatDate(plantation.plantedAt)} />
          <InfoRow label="Colheita prevista" value={formatDate(plantation.harvestAt)} />
        </>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  texts: { flex: 1 },
  crop: { fontSize: fontSize.lg, fontWeight: '700', color: colors.text },
  meta: { fontSize: fontSize.sm, color: colors.muted },
});
