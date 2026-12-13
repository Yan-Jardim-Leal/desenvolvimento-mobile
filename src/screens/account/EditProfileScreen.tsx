import { useContext, useState } from 'react';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';

export default function EditProfileScreen({ navigation }: ScreenProps) {
  const { updateProfile } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [error, setError] = useState('');

  function handleSave() {
    if (!name.trim()) return setError('O nome é obrigatório.');
    updateProfile(user.id, name.trim(), phone.trim());
    navigation.goBack();
  }

  return (
    <Screen footer={<Button label="Guardar alterações" onPress={handleSave} />}>
      <TextField label="Nome" value={name} onChangeText={setName} />
      <TextField label="Telemóvel" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <ErrorText message={error} />
    </Screen>
  );
}
