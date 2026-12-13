import { useContext, useLayoutEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { activePlantation, findField, findParcel, tasksOfParcel } from '../../data/queries';
import Screen from '../../components/Screen';
import PlantationCard from '../../components/PlantationCard';
import SectionLabel from '../../components/SectionLabel';
import SensorGrid from '../../components/SensorGrid';
import ListRow from '../../components/ListRow';
import TaskRow from '../../components/TaskRow';
import Button from '../../components/Button';
import EmptyState from '../../components/EmptyState';
import QrCodeModal from '../../components/QrCodeModal';
import WeatherCard from '../../components/WeatherCard';
import { qrCodeImageUrl } from '../../api/qrCode';
import { spacing } from '../../theme/colors';

export default function ParcelScreen({ navigation, route }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const canManage = user.role === 'farmer';
  const parcel = findParcel(data, route.params.parcelId);
  const [showQr, setShowQr] = useState(false);

  useLayoutEffect(() => {
    if (parcel) navigation.setOptions({ title: `${findField(data, parcel.fieldId)?.name} · Parcela ${parcel.code}` });
  }, [navigation, data, parcel]);

  if (!parcel) return <EmptyState message="Parcela não encontrada." />;
  const field = findField(data, parcel.fieldId);
  const hasPlantation = Boolean(activePlantation(data, parcel.id));
  const tasks = tasksOfParcel(data, parcel.id);

  const handleMainAction = () => {
    if (hasPlantation) navigation.navigate('NewTask', { fieldId: parcel.fieldId, parcelId: parcel.id });
    else navigation.navigate('NewPlantation', { parcelId: parcel.id });
  };

  const footer = (
    <View style={styles.actions}>
      <Button label="Estatísticas" variant="secondary" style={styles.action} onPress={() => navigation.navigate('Statistics', { parcelId: parcel.id })} />
      {canManage && <Button label={hasPlantation ? 'Nova tarefa' : 'Nova plantação'} style={styles.action} onPress={handleMainAction} />}
    </View>
  );

  return (
    <Screen footer={footer}>
      <PlantationCard parcel={parcel} />
      <SectionLabel title="Sensores · atualizado há 4 min" />
      <SensorGrid sensors={parcel.sensors} />
      {field && <WeatherCard latitude={field.latitude} longitude={field.longitude} />}
      <ListRow
        title="Código QR da parcela"
        subtitle={`Gerado na criação · ${parcel.qrCode}`}
        detail="Imprimir ou partilhar"
        leading={<Image source={{ uri: qrCodeImageUrl(parcel.qrCode, 120) }} style={styles.qr} />}
        onPress={() => setShowQr(true)}
      />
      <QrCodeModal visible={showQr} title={`Parcela ${parcel.code}`} code={parcel.qrCode} onClose={() => setShowQr(false)} />
      <SectionLabel title="Tarefas nesta parcela" />
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} />
      ))}
      {tasks.length === 0 && <EmptyState message="Sem tarefas associadas." />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', gap: spacing.md },
  action: { flex: 1 },
  qr: { width: 48, height: 48 },
});
