import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { fetchWeather, Weather } from '../api/weather';
import { formatDecimal } from '../utils/format';
import { colors, fontSize, spacing } from '../theme/colors';
import Card from './Card';
import IconTile from './IconTile';
import InfoRow from './InfoRow';

interface Props {
  latitude: number;
  longitude: number;
}

export default function WeatherCard({ latitude, longitude }: Props) {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setWeather(await fetchWeather(latitude, longitude));
        setError('');
      } catch {
        setError('Não foi possível obter a meteorologia.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [latitude, longitude]);

  return (
    <Card>
      <View style={styles.header}>
        <IconTile icon="weather-partly-cloudy" tone="info" />
        <View style={styles.texts}>
          <Text style={styles.title}>Meteorologia atual</Text>
          <Text style={styles.subtitle}>{weather ? weather.description : 'Open-Meteo'}</Text>
        </View>
        {weather && <Text style={styles.temperature}>{formatDecimal(weather.temperature)} °C</Text>}
      </View>
      {loading && <ActivityIndicator color={colors.primary} />}
      {!loading && error !== '' && <Text style={styles.error}>{error}</Text>}
      {!loading && weather && (
        <>
          <InfoRow label="Humidade do ar" value={`${weather.humidity} %`} />
          <InfoRow label="Precipitação" value={`${formatDecimal(weather.precipitation)} mm`} />
          <InfoRow label="Vento" value={`${formatDecimal(weather.windSpeed)} km/h`} />
        </>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  texts: { flex: 1 },
  title: { fontSize: fontSize.md, fontWeight: '600', color: colors.text },
  subtitle: { fontSize: fontSize.sm, color: colors.muted },
  temperature: { fontSize: fontSize.lg, fontWeight: '700', color: colors.info },
  error: { fontSize: fontSize.sm, color: colors.danger },
});
