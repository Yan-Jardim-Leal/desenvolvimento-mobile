import { useContext, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { cropTypesOfCompany } from '../../data/queries';
import { plural } from '../../utils/format';
import Card from '../../components/Card';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import ListRow from '../../components/ListRow';
import IconTile from '../../components/IconTile';
import IconButton from '../../components/IconButton';
import { colors, fontSize, spacing } from '../../theme/colors';

export default function CropTypesScreen() {
  const { data, addCropType, removeCropType } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const cropTypes = cropTypesOfCompany(data, user.companyId);
  const [name, setName] = useState('');
  const [cycleDays, setCycleDays] = useState('90');
  const [error, setError] = useState('');

  function handleRegister() {
    if (!name.trim() || !Number(cycleDays)) return setError('Indique o nome e os dias para colheita.');
    addCropType(user.companyId ?? '', name.trim(), Number(cycleDays));
    setName('');
    setCycleDays('90');
    setError('');
  }

  function describe(cropTypeId: string, days: number) {
    const active = data.plantations.filter((plantation) => plantation.cropTypeId === cropTypeId && plantation.active).length;
    const plantations = active ? plural(active, 'plantação ativa', 'plantações ativas') : 'Sem plantações';
    return `${plantations} · ciclo ~${days} dias`;
  }

  const form = (
    <Card>
      <Text style={styles.title}>Registar novo cultivo</Text>
      <TextField label="Cultivo" value={name} onChangeText={setName} placeholder="Nome do cultivo" />
      <TextField label="Dias para colheita" value={cycleDays} onChangeText={setCycleDays} keyboardType="number-pad" />
      <ErrorText message={error} />
      <Button label="Registar cultivo" onPress={handleRegister} />
    </Card>
  );

  return (
    <FlatList
      data={cropTypes}
      keyExtractor={(cropType) => cropType.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={form}
      renderItem={({ item }) => (
        <ListRow
          title={item.name}
          subtitle={describe(item.id, item.cycleDays)}
          leading={<IconTile icon="sprout-outline" tone="earth" />}
          trailing={<IconButton icon="trash-can-outline" color={colors.danger} onPress={() => removeCropType(item.id)} />}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.md },
  title: { fontSize: fontSize.md, fontWeight: '700', color: colors.text },
});
