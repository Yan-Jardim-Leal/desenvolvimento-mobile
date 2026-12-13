import { useContext, useLayoutEffect } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { unreadCount } from '../../data/queries';
import AlertRow from '../../components/AlertRow';
import EmptyState from '../../components/EmptyState';
import { spacing } from '../../theme/colors';

export default function AlertsScreen({ navigation }: ScreenProps) {
  const { data, readAlert } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const alerts = data.alerts.filter((alert) => alert.userId === user.id);
  const unread = unreadCount(data, user.id);

  useLayoutEffect(() => {
    navigation.setOptions({ headerTitle: unread ? `Alertas · ${unread} por ler` : 'Alertas' });
  }, [navigation, unread]);

  return (
    <FlatList
      data={alerts}
      keyExtractor={(alert) => alert.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => <AlertRow alert={item} onPress={() => readAlert(item.id)} />}
      ListEmptyComponent={<EmptyState message="Sem alertas." />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.md },
});
