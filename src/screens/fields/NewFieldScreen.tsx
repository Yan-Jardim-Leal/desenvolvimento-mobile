import { useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import LocationPicker from '../../components/LocationPicker';
import { spacing } from '../../theme/colors';

const toNumber = (text: string) => Number(text.replace(',', '.'));

export default function NewFieldScreen({ navigation }: ScreenProps) {
  const { addField } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [city, setCity] = useState(user.location.split(',')[0]);
  const [region, setRegion] = useState('Bragança');
  const [area, setArea] = useState('');
  const [latitude, setLatitude] = useState('41.806');
  const [longitude, setLongitude] = useState('-6.757');
  const [error, setError] = useState('');
  const coordinate = { latitude: toNumber(latitude) || 41.806, longitude: toNumber(longitude) || -6.757 };

  function handlePick(picked: { latitude: number; longitude: number }) {
    setLatitude(picked.latitude.toFixed(5));
    setLongitude(picked.longitude.toFixed(5));
  }

  function handleSave() {
    const areaHa = toNumber(area);
    const lat = toNumber(latitude);
    const lon = toNumber(longitude);
    if (!name.trim() || !city.trim()) return setError('Indique o nome e a localidade do campo.');
    if (!(areaHa > 0)) return setError('A área deve ser um número maior que zero.');
    if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) return setError('Coordenadas inválidas.');
    const fieldId = addField({
      companyId: user.companyId ?? '',
      name: name.trim(),
      city: city.trim(),
      region: region.trim(),
      areaHa,
      latitude: lat,
      longitude: lon,
    });
    navigation.replace('FieldDashboard', { fieldId });
  }

  return (
    <Screen footer={<Button label="Registar campo" icon="check" onPress={handleSave} />}>
      <TextField label="Nome do campo" value={name} onChangeText={setName} placeholder="Ex.: Quinta do Souto" />
      <View style={styles.row}>
        <TextField style={styles.half} label="Localidade" value={city} onChangeText={setCity} />
        <TextField style={styles.half} label="Distrito" value={region} onChangeText={setRegion} />
      </View>
      <TextField label="Área (ha)" value={area} onChangeText={setArea} keyboardType="decimal-pad" placeholder="Ex.: 4,5" />
      <LocationPicker coordinate={coordinate} onChange={handlePick} />
      <View style={styles.row}>
        <TextField style={styles.half} label="Latitude" value={latitude} onChangeText={setLatitude} keyboardType="numbers-and-punctuation" />
        <TextField style={styles.half} label="Longitude" value={longitude} onChangeText={setLongitude} keyboardType="numbers-and-punctuation" />
      </View>
      <ErrorText message={error} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  half: { flex: 1 },
});
