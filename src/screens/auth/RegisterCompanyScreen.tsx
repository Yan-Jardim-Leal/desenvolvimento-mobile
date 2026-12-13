import { useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import Screen from '../../components/Screen';
import SectionLabel from '../../components/SectionLabel';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import { spacing } from '../../theme/colors';

export default function RegisterCompanyScreen({ route }: ScreenProps) {
  const { registerFarmer } = useContext(DataContext);
  const { enter } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [nif, setNif] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  function handleCreate() {
    if (!name || !nif || !postalCode || !address) return setError('Preencha todos os campos.');
    const user = registerFarmer(route.params.account, { name, nif, postalCode, address });
    enter(user.id);
  }

  return (
    <Screen footer={<Button label="Criar conta e empresa" onPress={handleCreate} />}>
      <SectionLabel title="Dados fiscais da empresa" />
      <TextField label="Nome da empresa" value={name} onChangeText={setName} placeholder="Quinta do Vale, Lda." />
      <View style={styles.row}>
        <TextField label="NIF" value={nif} onChangeText={setNif} keyboardType="number-pad" placeholder="514 208 337" style={styles.cell} />
        <TextField label="Código postal" value={postalCode} onChangeText={setPostalCode} placeholder="5370-210" style={styles.cell} />
      </View>
      <TextField label="Morada" value={address} onChangeText={setAddress} placeholder="Rua da Ribeira 14, Mirandela" />
      <ErrorText message={error} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  cell: { flex: 1 },
});
