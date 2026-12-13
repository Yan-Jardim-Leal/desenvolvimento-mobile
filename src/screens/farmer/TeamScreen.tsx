import { useContext, useLayoutEffect, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { findCompany, isOpen, tasksOfOperator, usersOfCompany } from '../../data/queries';
import { plural } from '../../utils/format';
import Card from '../../components/Card';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import UserRow from '../../components/UserRow';
import EmptyState from '../../components/EmptyState';
import { colors, fontSize, spacing } from '../../theme/colors';

export default function TeamScreen({ navigation }: ScreenProps) {
  const { data, addOperator } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const company = findCompany(data, user.companyId);
  const operators = usersOfCompany(data, user.companyId, 'operator');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({ headerTitle: `Equipa · ${company?.name ?? ''}` });
  }, [navigation, company]);

  function handleRegister() {
    if (!name || !email || !password) return setError('Preencha todos os campos.');
    if (!email.includes('@')) return setError('Email inválido.');
    addOperator(user, { name: name.trim(), email: email.trim(), password });
    setName('');
    setEmail('');
    setPassword('');
    setError('');
  }

  const form = (
    <Card>
      <Text style={styles.title}>Registar novo operador</Text>
      <TextField label="Nome completo" value={name} onChangeText={setName} placeholder="Nome do operador" />
      <TextField label="Email" value={email} onChangeText={setEmail} placeholder="email@empresa.pt" autoCapitalize="none" keyboardType="email-address" />
      <TextField label="Senha" value={password} onChangeText={setPassword} placeholder="Senha do operador" secureTextEntry />
      <ErrorText message={error} />
      <Button label="Registar operador" onPress={handleRegister} />
      <Text style={styles.caption}>Fica com o perfil "Operador", associado à {company?.name}.</Text>
    </Card>
  );

  return (
    <FlatList
      data={operators}
      keyExtractor={(operator) => operator.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={form}
      renderItem={({ item }) => (
        <UserRow user={item} subtitle="email" badge={plural(tasksOfOperator(data, item.id).filter(isOpen).length, 'tarefa', 'tarefas')} />
      )}
      ListEmptyComponent={<EmptyState message="Ainda não há operadores registados." />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.md },
  title: { fontSize: fontSize.md, fontWeight: '700', color: colors.text },
  caption: { fontSize: fontSize.xs, color: colors.muted },
});
