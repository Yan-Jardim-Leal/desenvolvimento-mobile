import { useContext, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { findParcel } from '../../data/queries';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import { colors, fontSize } from '../../theme/colors';

export default function ObservationScreen({ navigation, route }: ScreenProps) {
  const { data, addObservation } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const parcel = findParcel(data, route.params.parcelId);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleSave() {
    if (!text.trim()) return setError('Escreva a observação.');
    addObservation(route.params.parcelId, user, text.trim());
    navigation.goBack();
  }

  return (
    <Screen footer={<Button label="Guardar observação" onPress={handleSave} />}>
      <Text style={styles.subtitle}>Parcela {parcel?.code}</Text>
      <TextField label="Observação" value={text} onChangeText={setText} multiline placeholder="Estado do solo, pragas, desenvolvimento das plantas…" />
      <ErrorText message={error} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: { fontSize: fontSize.sm, color: colors.muted },
});
