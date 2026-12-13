import { useContext, useLayoutEffect } from 'react';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { companyStats, fieldsOfCompany, findCompany, usersOfCompany } from '../../data/queries';
import { formatArea } from '../../utils/format';
import Screen from '../../components/Screen';
import SectionLabel from '../../components/SectionLabel';
import Card from '../../components/Card';
import InfoRow from '../../components/InfoRow';
import UserRow from '../../components/UserRow';
import FieldRow from '../../components/FieldRow';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';

export default function CompanyDetailScreen({ navigation, route }: ScreenProps) {
  const { data } = useContext(DataContext);
  const company = findCompany(data, route.params.companyId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: company?.name, headerRight: () => <Badge label="REGISTO ATIVO" /> });
  }, [navigation, company]);

  if (!company) return <EmptyState message="Empresa não encontrada." />;
  const farmers = usersOfCompany(data, company.id, 'farmer');
  const operators = usersOfCompany(data, company.id, 'operator');
  const fields = fieldsOfCompany(data, company.id);
  const openUser = (userId: string) => navigation.navigate('UserDetail', { userId });

  return (
    <Screen>
      <SectionLabel title="Dados fiscais e sede" />
      <Card>
        <InfoRow label="NIF empresarial" value={company.nif} />
        <InfoRow label="Contacto geral" value={company.phone || '—'} />
        <InfoRow label="Morada fiscal" value={`${company.address}, ${company.postalCode}`} />
      </Card>
      <SectionLabel title="Agricultor responsável (proprietário)" />
      {farmers.map((farmer) => (
        <UserRow key={farmer.id} user={farmer} subtitle="email" onPress={() => openUser(farmer.id)} />
      ))}
      <SectionLabel title={`Equipa de operadores (${operators.length} registados)`} />
      {operators.map((operator) => (
        <UserRow key={operator.id} user={operator} subtitle="email" onPress={() => openUser(operator.id)} />
      ))}
      <SectionLabel title={`Campos de cultivo vinculados (${fields.length})`} right={`${formatArea(companyStats(data, company.id).totalArea)} totais`} />
      {fields.map((field) => (
        <FieldRow key={field.id} field={field} onPress={() => navigation.navigate('FieldDashboard', { fieldId: field.id })} />
      ))}
    </Screen>
  );
}
