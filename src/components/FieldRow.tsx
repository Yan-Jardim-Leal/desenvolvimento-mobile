import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { Field } from '../types';
import { fieldStats } from '../data/queries';
import { formatArea, plural } from '../utils/format';
import Badge from './Badge';
import IconTile from './IconTile';
import ListRow from './ListRow';

export default function FieldRow({ field, onPress }: { field: Field; onPress: () => void }) {
  const { data } = useContext(DataContext);
  const { parcels } = fieldStats(data, field.id);
  return (
    <ListRow
      title={field.name}
      subtitle={`${field.city} · ${formatArea(field.areaHa)}`}
      leading={<IconTile icon="sprout-outline" />}
      trailing={<Badge label={plural(parcels, 'parcela', 'parcelas')} />}
      onPress={onPress}
    />
  );
}
