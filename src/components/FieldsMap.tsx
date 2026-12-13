import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Field } from '../types';
import { formatArea } from '../utils/format';
import { colors, radius } from '../theme/colors';

interface Props {
  fields: Field[];
  height?: number;
  onSelect?: (field: Field) => void;
}

function regionFor(fields: Field[]) {
  const latitudes = fields.map((field) => field.latitude);
  const longitudes = fields.map((field) => field.longitude);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);
  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLon + maxLon) / 2,
    latitudeDelta: Math.max((maxLat - minLat) * 1.6, 0.03),
    longitudeDelta: Math.max((maxLon - minLon) * 1.6, 0.03),
  };
}

export default function FieldsMap({ fields, height = 200, onSelect }: Props) {
  if (fields.length === 0) return null;
  return (
    <MapView style={[styles.map, { height }]} initialRegion={regionFor(fields)} mapType="hybrid">
      {fields.map((field) => (
        <Marker
          key={field.id}
          coordinate={{ latitude: field.latitude, longitude: field.longitude }}
          title={field.name}
          description={`${field.city} · ${formatArea(field.areaHa)}`}
          pinColor={colors.primary}
          onCalloutPress={() => onSelect?.(field)}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { borderRadius: radius.lg, overflow: 'hidden' },
});
