import { useContext, useLayoutEffect, useState } from 'react';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { activePlantation, findParcel, findTask } from '../../data/queries';
import Screen from '../../components/Screen';
import SectionLabel from '../../components/SectionLabel';
import ChipGroup from '../../components/ChipGroup';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';

export default function CompleteTaskScreen({ navigation, route }: ScreenProps) {
  const { data, completeTask } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const task = findTask(data, route.params.taskId);
  const parcel = findParcel(data, task?.parcelId ?? null);
  const plantation = parcel ? activePlantation(data, parcel.id) : undefined;
  const [soil, setSoil] = useState('Húmido');
  const [harvest, setHarvest] = useState('Ainda não');
  const [plantStatus, setPlantStatus] = useState(plantation?.status ?? 'Pousio');
  const [harvestAt, setHarvestAt] = useState(plantation?.harvestAt ?? '');
  const [observation, setObservation] = useState('');

  useLayoutEffect(() => {
    if (task) navigation.setOptions({ title: `Concluir · ${task.type}${parcel ? ` · ${parcel.code}` : ''}` });
  }, [navigation, task, parcel]);

  if (!task) return <EmptyState message="Tarefa não encontrada." />;

  function handleValidate() {
    completeTask(route.params.taskId, { harvest, plantStatus, harvestAt, observation: `[Solo: ${soil}] ${observation}`.trim() }, user);
    navigation.goBack();
  }

  return (
    <Screen footer={<Button label="Validar conclusão" onPress={handleValidate} />}>
      <SectionLabel title="Estado do solo" />
      <ChipGroup options={['Seco', 'Húmido', 'Encharcado']} value={soil} onChange={setSoil} />
      {plantation && (
        <>
          <SectionLabel title="Colheita" />
          <ChipGroup options={['Ainda não', 'Parcial', 'Colhida']} value={harvest} onChange={setHarvest} />
          <SectionLabel title="Estado da planta" />
          <ChipGroup options={['Semeada', 'Crescimento', 'Floração', 'Pronta', 'Pousio']} value={plantStatus} onChange={setPlantStatus} />
          <TextField label="Data de colheita prevista" value={harvestAt} onChangeText={setHarvestAt} placeholder="AAAA-MM-DD" />
        </>
      )}
      <TextField label="Observações" value={observation} onChangeText={setObservation} multiline placeholder="Descreva o trabalho realizado…" />
    </Screen>
  );
}
