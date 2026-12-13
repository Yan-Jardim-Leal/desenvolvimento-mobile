import { useContext, useLayoutEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { fieldsOfCompany, findCompany } from '../../data/queries';
import { formatArea, plural } from '../../utils/format';
import FieldsMap from '../../components/FieldsMap';
import FieldRow from '../../components/FieldRow';
import EmptyState from '../../components/EmptyState';
import IconButton from '../../components/IconButton';
import { colors, fontSize, spacing } from '../../theme/colors';

export default function FieldsScreen({ navigation }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const isAdmin = user.role === 'admin';
  const fields = isAdmin ? data.fields : fieldsOfCompany(data, user.companyId);
  const totalArea = fields.reduce((sum, field) => sum + field.areaHa, 0);
  const owner = isAdmin ? 'Todas as empresas' : `Empresa: ${findCompany(data, user.companyId)?.name ?? ''}`;

  useLayoutEffect(() => {
    if (isAdmin) return;
    navigation.setOptions({
      headerTitle: 'Campos de cultivo',
      headerRight: () => (
        <View style={styles.actions}>
          <IconButton icon="sprout-outline" onPress={() => navigation.navigate('CropTypes')} />
          <IconButton icon="plus" filled onPress={() => navigation.navigate('NewField')} />
        </View>
      ),
    });
  }, [navigation, isAdmin]);

  return (
    <FlatList
      data={fields}
      keyExtractor={(field) => field.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.owner}>{owner}</Text>
          <FieldsMap fields={fields} onSelect={(field) => navigation.navigate('FieldDashboard', { fieldId: field.id })} />
          <Text style={styles.summary}>
            {plural(fields.length, 'CAMPO', 'CAMPOS')} · {formatArea(totalArea).toUpperCase()}
          </Text>
        </View>
      }
      renderItem={({ item }) => <FieldRow field={item} onPress={() => navigation.navigate('FieldDashboard', { fieldId: item.id })} />}
      ListEmptyComponent={<EmptyState message={isAdmin ? 'Ainda não existem campos registados.' : 'Ainda não existem campos registados. Toque em + para registar o primeiro.'} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.md },
  header: { gap: spacing.md },
  actions: { flexDirection: 'row', gap: spacing.sm },
  owner: { fontSize: fontSize.sm, color: colors.muted },
  summary: { textAlign: 'center', fontSize: fontSize.xs, fontWeight: '700', color: colors.muted, letterSpacing: 1 },
});
