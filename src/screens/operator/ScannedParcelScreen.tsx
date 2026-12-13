import { useContext, useLayoutEffect } from 'react';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { findField, findParcel, isOpen, tasksOfParcel } from '../../data/queries';
import { formatDecimal } from '../../utils/format';
import Screen from '../../components/Screen';
import PlantationCard from '../../components/PlantationCard';
import Card from '../../components/Card';
import InfoRow from '../../components/InfoRow';
import SectionLabel from '../../components/SectionLabel';
import TaskRow from '../../components/TaskRow';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';

export default function ScannedParcelScreen({ navigation, route }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const parcel = findParcel(data, route.params.parcelId);

  useLayoutEffect(() => {
    if (parcel) {
      navigation.setOptions({
        title: `${findField(data, parcel.fieldId)?.name} · ${parcel.code}`,
        headerRight: () => <Badge label="QR lido agora" />,
      });
    }
  }, [navigation, data, parcel]);

  if (!parcel) return <EmptyState message="Parcela não encontrada." />;
  const tasks = tasksOfParcel(data, parcel.id).filter((task) => task.operatorId === user.id);

  return (
    <Screen footer={<Button label="Registar observação" variant="secondary" onPress={() => navigation.navigate('Observation', { parcelId: parcel.id })} />}>
      <PlantationCard parcel={parcel} />
      <Card>
        <InfoRow label="Humidade do solo" value={`${parcel.sensors.humidity} %`} />
        <InfoRow label="Temperatura" value={`${formatDecimal(parcel.sensors.temperature)} °C`} />
      </Card>
      <SectionLabel title="Tarefas nesta parcela" />
      {tasks.map((task) => (
        <TaskRow
          key={task.id}
          task={task}
          showOperator={false}
          trailing={isOpen(task) ? <Button label="Concluir" compact onPress={() => navigation.navigate('CompleteTask', { taskId: task.id })} /> : undefined}
        />
      ))}
      {tasks.length === 0 && <EmptyState message="Sem tarefas atribuídas nesta parcela." />}
    </Screen>
  );
}
