import { StyleSheet, Text, View } from 'react-native';
import MapPlaceholder from './MapPlaceholder';
import { colors, fontSize, spacing } from '../theme/colors';

interface Coordinate {
  latitude: number;
  longitude: number;
}

interface Props {
  coordinate: Coordinate;
  onChange: (coordinate: Coordinate) => void;
}

export default function LocationPicker(_: Props) {
  return (
    <View style={styles.container}>
      <MapPlaceholder pins={['Novo campo']} />
      <Text style={styles.hint}>No telemóvel, escolha o local tocando no mapa. No browser, indique as coordenadas abaixo.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  hint: { fontSize: fontSize.xs, color: colors.muted },
});
