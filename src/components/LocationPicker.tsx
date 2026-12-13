import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { colors, fontSize, radius, spacing } from '../theme/colors';

interface Coordinate {
  latitude: number;
  longitude: number;
}

interface Props {
  coordinate: Coordinate;
  onChange: (coordinate: Coordinate) => void;
}

export default function LocationPicker({ coordinate, onChange }: Props) {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        mapType="hybrid"
        initialRegion={{ ...coordinate, latitudeDelta: 0.05, longitudeDelta: 0.05 }}
        onPress={(event) => onChange(event.nativeEvent.coordinate)}
      >
        <Marker coordinate={coordinate} pinColor={colors.primary} draggable onDragEnd={(event) => onChange(event.nativeEvent.coordinate)} />
      </MapView>
      <Text style={styles.hint}>Toque no mapa ou arraste o marcador para indicar o local do campo.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  map: { height: 240, borderRadius: radius.lg, overflow: 'hidden' },
  hint: { fontSize: fontSize.xs, color: colors.muted },
});
