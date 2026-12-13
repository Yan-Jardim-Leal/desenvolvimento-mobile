import { useContext, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { activePlantation, fieldsOfCompany, parcelLabel, parcelsOfField, usersOfCompany } from '../../data/queries';
import { isValidIsoDate, today } from '../../utils/dates';
import Screen from '../../components/Screen';
import SectionLabel from '../../components/SectionLabel';
import ChipGroup from '../../components/ChipGroup';
import SelectField from '../../components/SelectField';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import { spacing } from '../../theme/colors';

export default function NewTaskScreen({ navigation, route }: ScreenProps) {
  const { data, assignTask } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const fields = fieldsOfCompany(data, user.companyId);
  const operators = usersOfCompany(data, user.companyId, 'operator');

  const [type, setType] = useState('Regar');
  const [target, setTarget] = useState('parcel');
  const [fieldId, setFieldId] = useState(route.params?.fieldId ?? fields[0]?.id ?? '');
  const [parcelId, setParcelId] = useState(route.params?.parcelId ?? '');
  const [operatorId, setOperatorId] = useState(operators[0]?.id ?? '');
  const [dueDate, setDueDate] = useState(today());
  const [dueTime, setDueTime] = useState('18:00');
  const [error, setError] = useState('');

  const parcels = parcelsOfField(data, fieldId).filter((parcel) => target !== 'plantation' || activePlantation(data, parcel.id));

  function handleFieldChange(value: string) {
    setFieldId(value);
    setParcelId('');
  }

  function handleSubmit() {
    if (!fieldId || !operatorId) return setError('Selecione o campo e o operador.');
    if (target !== 'field' && !parcelId) return setError('Selecione a parcela.');
    if (!isValidIsoDate(dueDate)) return setError('Data inválida (use AAAA-MM-DD).');
    assignTask({ type, target, fieldId, parcelId: target === 'field' ? null : parcelId, operatorId, dueDate, dueTime }, user);
    navigation.goBack();
  }

  return (
    <Screen footer={<Button label="Atribuir tarefa" onPress={handleSubmit} />}>
      <SectionLabel title="Tipo de tarefa" />
      <ChipGroup options={['Regar', 'Colocar adubo', 'Semear', 'Colher', 'Outra']} value={type} onChange={setType} />
      <SectionLabel title="Associar a" />
      <ChipGroup
        options={['field', 'parcel', 'plantation']}
        value={target}
        onChange={setTarget}
        labels={{ field: 'Campo', parcel: 'Parcela', plantation: 'Plantação' }}
      />
      <SelectField
        label="Campo de cultivo"
        value={fieldId}
        onChange={handleFieldChange}
        options={fields.map((field) => ({ label: field.name, value: field.id }))}
      />
      {target !== 'field' && (
        <SelectField
          label="Parcela"
          value={parcelId}
          onChange={setParcelId}
          options={[{ label: 'Selecione a parcela', value: '' }, ...parcels.map((parcel) => ({ label: parcelLabel(data, parcel), value: parcel.id }))]}
        />
      )}
      <SelectField
        label="Operador"
        value={operatorId}
        onChange={setOperatorId}
        options={operators.map((operator) => ({ label: operator.name, value: operator.id }))}
      />
      <View style={styles.row}>
        <TextField label="Data limite" value={dueDate} onChangeText={setDueDate} placeholder="AAAA-MM-DD" style={styles.cell} />
        <TextField label="Hora" value={dueTime} onChangeText={setDueTime} placeholder="18:00" style={styles.cell} />
      </View>
      <ErrorText message={error} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  cell: { flex: 1 },
});
