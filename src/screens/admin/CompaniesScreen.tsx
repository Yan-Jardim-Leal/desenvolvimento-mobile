import { useContext, useLayoutEffect, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import SearchBar from '../../components/SearchBar';
import CompanyCard from '../../components/CompanyCard';
import EmptyState from '../../components/EmptyState';
import { spacing } from '../../theme/colors';

export default function CompaniesScreen({ navigation }: ScreenProps) {
  const { data } = useContext(DataContext);
  const [query, setQuery] = useState('');
  const search = query.replace(/\s/g, '').toLowerCase();
  const visible = data.companies.filter((company) => `${company.name}${company.nif}`.replace(/\s/g, '').toLowerCase().includes(search));

  useLayoutEffect(() => {
    navigation.setOptions({ headerTitle: `Empresas · ${data.companies.length} registadas` });
  }, [navigation, data.companies.length]);

  return (
    <FlatList
      data={visible}
      keyExtractor={(company) => company.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<SearchBar value={query} onChangeText={setQuery} placeholder="Procurar por nome ou NIF" />}
      renderItem={({ item }) => <CompanyCard company={item} onPress={() => navigation.navigate('CompanyDetail', { companyId: item.id })} />}
      ListEmptyComponent={<EmptyState message="Nenhuma empresa encontrada." />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.md },
});
