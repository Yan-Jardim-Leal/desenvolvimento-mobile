import { useState } from 'react';
import { ScreenProps } from '../../types';
import Screen from '../../components/Screen';
import SectionLabel from '../../components/SectionLabel';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';

export default function RegisterUserScreen({ navigation }: ScreenProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');

  function handleNext() {
    if (!firstName || !lastName || !email || !password) return setError('Preencha todos os campos.');
    if (!email.includes('@')) return setError('Email inválido.');
    if (password !== confirmation) return setError('As palavras-passe não coincidem.');
    navigation.navigate('RegisterCompany', { account: { name: `${firstName.trim()} ${lastName.trim()}`, email: email.trim(), password } });
  }

  return (
    <Screen footer={<Button label="Prosseguir" onPress={handleNext} />}>
      <SectionLabel title="Dados pessoais" />
      <TextField label="Nome" value={firstName} onChangeText={setFirstName} placeholder="Ana" />
      <TextField label="Apelido" value={lastName} onChangeText={setLastName} placeholder="Martins" />
      <TextField label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="nome@empresa.pt" />
      <TextField label="Palavra-passe" value={password} onChangeText={setPassword} secureTextEntry />
      <TextField label="Confirmar palavra-passe" value={confirmation} onChangeText={setConfirmation} secureTextEntry />
      <ErrorText message={error} />
    </Screen>
  );
}
