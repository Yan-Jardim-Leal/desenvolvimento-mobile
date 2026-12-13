import { ReactNode, useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { IconName, Task } from '../types';
import { findUser, taskLocation, dueLabel } from '../data/queries';
import { taskStatusLabels, taskStatusTones, taskIcons } from '../utils/labels';
import Badge from './Badge';
import IconTile from './IconTile';
import ListRow from './ListRow';

interface Props {
  task: Task;
  showOperator?: boolean;
  onPress?: () => void;
  trailing?: ReactNode;
}

export default function TaskRow({ task, showOperator = true, onPress, trailing }: Props) {
  const { data } = useContext(DataContext);
  const operatorName = findUser(data, task.operatorId)?.name ?? '';
  const due = dueLabel(task);
  return (
    <ListRow
      title={task.type}
      subtitle={taskLocation(data, task)}
      detail={showOperator ? `${operatorName} · ${due}` : due}
      leading={<IconTile icon={(taskIcons[task.type] ?? 'clipboard-check-outline') as IconName} tone={taskStatusTones[task.status]} />}
      trailing={trailing ?? <Badge label={taskStatusLabels[task.status]} tone={taskStatusTones[task.status]} />}
      onPress={onPress}
    />
  );
}
