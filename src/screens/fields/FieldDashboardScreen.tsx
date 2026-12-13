import { useContext, useLayoutEffect, useState } from 'react';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { activePlantation, fieldStats, findField, parcelLabel, parcelsOfField } from '../../data/queries';
import { formatArea, formatCoordinates } from '../../utils/format';
import { openInMaps } from '../../utils/maps';
import Screen from '../../components/Screen';
import SectionLabel from '../../components/SectionLabel';
import Button from '../../components/Button';
import ParcelTable from '../../components/ParcelTable';
import CropLegend from '../../components/CropLegend';
import KpiRow from '../../components/KpiRow';
import ListRow from '../../components/ListRow';
import IconTile from '../../components/IconTile';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';
import FieldsMap from '../../components/FieldsMap';
import WeatherCard from '../../components/WeatherCard';

export default function FieldDashboardScreen({ navigation, route }: ScreenProps) {
  const { data, addParcel } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const canManage = user.role === 'farmer';
  const field = findField(data, route.params.fieldId);
  const parcels = parcelsOfField(data, route.params.fieldId);
  const [selectedId, setSelectedId] = useState(parcels[0]?.id ?? '');

  useLayoutEffect(() => {
    navigation.setOptions({ title: field?.name, headerRight: () => (canManage ? null : <Badge label="Só leitura" tone="earth" />) });
  }, [navigation, field, canManage]);

  if (!field) return <EmptyState message="Campo não encontrado." />;
  const stats = fieldStats(data, field.id);
  const selected = parcels.find((parcel) => parcel.id === selectedId);

  const handleNewParcel = () => {
    const parcelId = addParcel(field.id);
    navigation.navigate('NewPlantation', { parcelId });
  };

  return (
    <Screen>
      <SectionLabel title={`Parcelas (${parcels.length})`} />
      {canManage && <Button label="Nova parcela" icon="plus" variant="secondary" onPress={handleNewParcel} />}
      <ParcelTable parcels={parcels} selectedId={selectedId} onSelect={(parcel) => setSelectedId(parcel.id)} />
      <CropLegend parcels={parcels} />
      <KpiRow
        items={[
          { value: formatArea(field.areaHa), label: 'Área total' },
          { value: String(stats.parcels), label: 'Parcelas' },
          { value: `${stats.activePlantations} ativas`, label: 'Plantações' },
        ]}
      />
      <WeatherCard latitude={field.latitude} longitude={field.longitude} />
      <FieldsMap fields={[field]} height={160} />
      <ListRow
        title={`${field.city}, ${field.region}`}
        subtitle={formatCoordinates(field.latitude, field.longitude)}
        detail="Abrir no Google Maps"
        leading={<IconTile icon="map-marker-outline" tone="earth" />}
        onPress={() => openInMaps(field.latitude, field.longitude)}
      />
      {selected && (
        <>
          <SectionLabel title="Parcela selecionada" />
          <ListRow
            title={parcelLabel(data, selected)}
            subtitle={`${activePlantation(data, selected.id)?.status ?? 'Pousio'} · humidade ${selected.sensors.humidity} %`}
            leading={<IconTile icon="sprout-outline" />}
            onPress={() => navigation.navigate('Parcel', { parcelId: selected.id })}
          />
        </>
      )}
    </Screen>
  );
}
