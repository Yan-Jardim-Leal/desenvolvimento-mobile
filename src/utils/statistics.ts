import { Sensors } from '../types';

const PERIOD_LABELS: Record<string, string[]> = {
  '7d': ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Hoje'],
  '30d': ['S1', 'S2', 'S3', 'S4', 'S5'],
  season: ['Sem. 1', 'Sem. 3', 'Sem. 5', 'Sem. 7', 'Sem. 9', 'Sem. 11'],
};

function buildSeries(period: string, current: number, variation: number, seed: number) {
  const labels = PERIOD_LABELS[period];
  const values = labels.map((_, index) =>
    index === labels.length - 1 ? current : Math.round((current + Math.sin(index * 1.3 + seed) * variation) * 10) / 10,
  );
  return { labels, values };
}

export function sensorHistory(sensors: Sensors, period: string) {
  return {
    humidity: buildSeries(period, sensors.humidity, 6, 1),
    temperature: buildSeries(period, sensors.temperature, 2.5, 2),
    ph: buildSeries(period, sensors.ph, 0.3, 3),
  };
}

export function average(values: number[]) {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}
