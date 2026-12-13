import { useContext, useLayoutEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import SearchBar from '../../components/SearchBar';
import ChipGroup from '../../components/ChipGroup';
import UserRow from '../../components/UserRow';
import EmptyState from '../../components/EmptyState';
import IconButton from '../../components/IconButton';
import { spacing } from '../../theme/colors';

export default function UsersScreen({ navigation }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { logout } = useContext(AuthContext);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const users = data.users.filter((user) => user.role !== 'admin');
  const visible = users.filter(
    (user) =>
      (filter === 'all' || user.role === filter) && `${user.name} ${user.email}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  useLayoutEffect(() => {
    navigation.setOptions({ headerRight: () => <IconButton icon="logout" onPress={logout} /> });
  }, [navigation, logout]);

  return (
    <FlatList
      data={visible}
      keyExtractor={(user) => user.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <SearchBar value={query} onChangeText={setQuery} placeholder="Procurar por nome ou email" />
          <ChipGroup
            options={['all', 'farmer', 'operator']}
            value={filter}
            onChange={setFilter}
            labels={{ all: `Todos · ${users.length}`, farmer: 'Agricultores', operator: 'Operadores' }}
          />
        </View>
      }
      renderItem={({ item }) => <UserRow user={item} onPress={() => navigation.navigate('UserDetail', { userId: item.id })} />}
      ListEmptyComponent={<EmptyState message="Nenhum utilizador encontrado." />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.md },
  header: { gap: spacing.md },
});
