import { useContext, useEffect, useLayoutEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { cropTypesOfCompany, findParcel } from '../../data/queries';
import { addDays, isValidIsoDate, today } from '../../utils/dates';
import Screen from '../../components/Screen';
import SectionLabel from '../../components/SectionLabel';
import ChipGroup from '../../components/ChipGroup';
import TextField from '../../components/TextField';
import Notice from '../../components/Notice';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import EmptyState from '../../components/EmptyState';
import { spacing } from '../../theme/colors';

export default function NewPlantationScreen({ navigation, route }: ScreenProps) {
  const { data, addPlantation } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const cropTypes = cropTypesOfCompany(data, user.companyId);
  const parcel = findParcel(data, route.params.parcelId);
  const [cropTypeId, setCropTypeId] = useState(cropTypes[0]?.id ?? '');
  const [plantedAt, setPlantedAt] = useState(today());
  const [harvestAt, setHarvestAt] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useLayoutEffect(() => {
    if (parcel) navigation.setOptions({ title: `Nova plantação · ${parcel.code}` });
  }, [navigation, parcel]);

  useEffect(() => {
    const cycleDays = cropTypes.find((cropType) => cropType.id === cropTypeId)?.cycleDays;
    if (cycleDays && isValidIsoDate(plantedAt)) setHarvestAt(addDays(plantedAt, cycleDays));
  }, [cropTypeId, plantedAt]);

  if (!parcel) return <EmptyState message="Parcela não encontrada." />;

  function handleCreate() {
    if (!cropTypeId) return setError('Registe primeiro um tipo de cultivo.');
    if (!isValidIsoDate(plantedAt) || !isValidIsoDate(harvestAt)) return setError('Datas inválidas (use AAAA-MM-DD).');
    addPlantation(route.params.parcelId, cropTypeId, plantedAt, harvestAt, notes);
    navigation.goBack();
  }

  return (
    <Screen footer={<Button label="Criar plantação" onPress={handleCreate} />}>
      <SectionLabel title="Tipo de cultivo" />
      <ChipGroup
        options={cropTypes.map((cropType) => cropType.id)}
        value={cropTypeId}
        onChange={setCropTypeId}
        labels={Object.fromEntries(cropTypes.map((cropType) => [cropType.id, cropType.name]))}
      />
      <Button label="+ Novo tipo" variant="link" onPress={() => navigation.navigate('CropTypes')} />
      <View style={styles.row}>
        <TextField label="Data de plantação" value={plantedAt} onChangeText={setPlantedAt} placeholder="AAAA-MM-DD" style={styles.cell} />
        <TextField label="Colheita prevista" value={harvestAt} onChangeText={setHarvestAt} placeholder="AAAA-MM-DD" style={styles.cell} />
      </View>
      <TextField label="Notas" value={notes} onChangeText={setNotes} multiline placeholder="Variedade, densidade de plantação, origem das sementes…" />
      <Notice message="Cada parcela só pode ter uma plantação de cada vez." />
      <ErrorText message={error} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  cell: { flex: 1 },
});
