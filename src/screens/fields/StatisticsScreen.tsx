import { useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { findParcel, parcelLabel } from '../../data/queries';
import { average, sensorHistory } from '../../utils/statistics';
import { formatDecimal } from '../../utils/format';
import Screen from '../../components/Screen';
import ChipGroup from '../../components/ChipGroup';
import Card from '../../components/Card';
import BarChart from '../../components/BarChart';
import EmptyState from '../../components/EmptyState';
import { colors, fontSize } from '../../theme/colors';

interface ChartCardProps {
  title: string;
  value: string;
  series: { labels: string[]; values: number[] };
}

function ChartCard({ title, value, series }: ChartCardProps) {
  return (
    <Card>
      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <BarChart values={series.values} labels={series.labels} />
    </Card>
  );
}

export default function StatisticsScreen({ route }: ScreenProps) {
  const { data } = useContext(DataContext);
  const [period, setPeriod] = useState('7d');
  const parcel = findParcel(data, route.params.parcelId);
  if (!parcel) return <EmptyState message="Parcela não encontrada." />;
  const history = sensorHistory(parcel.sensors, period);

  return (
    <Screen>
      <Text style={styles.subtitle}>Parcela {parcelLabel(data, parcel)}</Text>
      <ChipGroup options={['7d', '30d', 'season']} value={period} onChange={setPeriod} labels={{ '7d': '7 dias', '30d': '30 dias', season: 'Época' }} />
      <ChartCard title="Humidade do solo" value={`${parcel.sensors.humidity} %`} series={history.humidity} />
      <ChartCard title="Temperatura" value={`${formatDecimal(parcel.sensors.temperature)} °C`} series={history.temperature} />
      <ChartCard title="pH do solo" value={`Média: ${formatDecimal(average(history.ph.values))}`} series={history.ph} />
      <Text style={styles.footnote}>Dados de demonstração (dummy)</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: { fontSize: fontSize.sm, color: colors.muted },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: fontSize.md, fontWeight: '600', color: colors.text },
  value: { fontSize: fontSize.md, fontWeight: '700', color: colors.primary },
  footnote: { textAlign: 'center', fontSize: fontSize.xs, color: colors.muted },
});
