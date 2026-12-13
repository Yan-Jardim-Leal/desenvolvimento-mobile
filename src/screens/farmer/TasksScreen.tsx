import { useContext, useLayoutEffect, useState } from 'react';
import { ScreenProps, Task } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { isOpen, tasksOfCompany } from '../../data/queries';
import ChipGroup from '../../components/ChipGroup';
import TaskSectionList from '../../components/TaskSectionList';
import IconButton from '../../components/IconButton';

export default function TasksScreen({ navigation }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const [filter, setFilter] = useState('all');
  const tasks = tasksOfCompany(data, user.companyId).filter(
    (task) => filter === 'all' || (filter === 'pending' ? isOpen(task) : !isOpen(task)),
  );

  useLayoutEffect(() => {
    navigation.setOptions({ headerRight: () => <IconButton icon="plus" filled onPress={() => navigation.navigate('NewTask', {})} /> });
  }, [navigation]);

  function openTask(task: Task) {
    if (task.parcelId) navigation.navigate('Parcel', { parcelId: task.parcelId });
    else navigation.navigate('FieldDashboard', { fieldId: task.fieldId });
  }

  return (
    <TaskSectionList
      tasks={tasks}
      onPressTask={openTask}
      header={
        <ChipGroup
          options={['all', 'pending', 'done']}
          value={filter}
          onChange={setFilter}
          labels={{ all: 'Todas', pending: 'Pendentes', done: 'Concluídas' }}
        />
      }
    />
  );
}
