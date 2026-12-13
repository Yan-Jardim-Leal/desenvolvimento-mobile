import { Field } from '../types';
import MapPlaceholder from './MapPlaceholder';

interface Props {
  fields: Field[];
  height?: number;
  onSelect?: (field: Field) => void;
}

export default function FieldsMap({ fields }: Props) {
  return <MapPlaceholder pins={fields.map((field) => field.name)} />;
}
