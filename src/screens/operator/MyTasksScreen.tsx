import { useContext, useLayoutEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenProps, Task } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { isOpen, tasksOfOperator } from '../../data/queries';
import { diffInDays } from '../../utils/dates';
import { firstName } from '../../utils/format';
import ScanBanner from '../../components/ScanBanner';
import KpiRow from '../../components/KpiRow';
import TaskSectionList from '../../components/TaskSectionList';
import { spacing } from '../../theme/colors';

export default function MyTasksScreen({ navigation }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const tasks = tasksOfOperator(data, user.id);
  const pending = tasks.filter((task) => task.status === 'pending').length;
  const inProgress = tasks.filter((task) => task.status === 'in_progress').length;
  const doneToday = tasks.filter((task) => task.completedAt && diffInDays(task.completedAt) === 0).length;

  useLayoutEffect(() => {
    navigation.setOptions({ headerTitle: `Olá, ${firstName(user.name)}` });
  }, [navigation, user.name]);

  function openTask(task: Task) {
    if (task.parcelId) navigation.navigate('ScannedParcel', { parcelId: task.parcelId });
  }

  const header = (
    <View style={styles.header}>
      <ScanBanner onPress={() => navigation.navigate('ScanQr')} />
      <KpiRow
        items={[
          { value: String(pending), label: 'Pendentes' },
          { value: String(inProgress), label: 'Em curso' },
          { value: String(doneToday), label: 'Concluídas hoje' },
        ]}
      />
    </View>
  );

  return <TaskSectionList tasks={tasks.filter(isOpen)} header={header} showOperator={false} onPressTask={openTask} />;
}

const styles = StyleSheet.create({
  header: { gap: spacing.md },
});
