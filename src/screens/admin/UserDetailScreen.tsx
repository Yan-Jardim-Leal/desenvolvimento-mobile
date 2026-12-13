import { useContext, useLayoutEffect } from 'react';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { companyStats, fieldsOfCompany, findCompany, findUser, tasksOfCompany, tasksOfOperator } from '../../data/queries';
import { formatDate } from '../../utils/dates';
import { plural } from '../../utils/format';
import Screen from '../../components/Screen';
import ProfileCard from '../../components/ProfileCard';
import SectionLabel from '../../components/SectionLabel';
import Card from '../../components/Card';
import InfoRow from '../../components/InfoRow';
import ListRow from '../../components/ListRow';
import IconTile from '../../components/IconTile';
import KpiRow from '../../components/KpiRow';
import Notice from '../../components/Notice';
import Badge from '../../components/Badge';
import EmptyState from '../../components/EmptyState';

export default function UserDetailScreen({ navigation, route }: ScreenProps) {
  const { data } = useContext(DataContext);
  const user = findUser(data, route.params.userId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: user?.name, headerRight: () => <Badge label="CONTA ATIVA" /> });
  }, [navigation, user]);

  if (!user) return <EmptyState message="Utilizador não encontrado." />;
  const company = findCompany(data, user.companyId);
  const isFarmer = user.role === 'farmer';
  const fields = isFarmer ? fieldsOfCompany(data, user.companyId) : [];
  const parcels = data.parcels.filter((parcel) => fields.some((field) => field.id === parcel.fieldId));
  const tasks = isFarmer ? tasksOfCompany(data, user.companyId) : tasksOfOperator(data, user.id);
  const stats = company ? companyStats(data, company.id) : undefined;

  return (
    <Screen>
      <ProfileCard user={user} caption={`ID: ${user.id} · Registo: ${formatDate(user.createdAt)}`} />
      <SectionLabel title="Dados pessoais e de contacto" />
      <Card>
        <InfoRow label="Telemóvel" value={user.phone || '—'} />
        <InfoRow label="Localidade" value={user.location || '—'} />
      </Card>
      {company && stats && (
        <>
          <SectionLabel title="Empresa associada ao perfil" />
          <ListRow
            title={company.name}
            subtitle={`NIF ${company.nif} · ${company.city}`}
            detail={`${plural(stats.operators, 'operador', 'operadores')} · ${plural(stats.fields, 'campo registado', 'campos registados')}`}
            leading={<IconTile icon="office-building-outline" tone="earth" />}
            onPress={() => navigation.navigate('CompanyDetail', { companyId: company.id })}
          />
        </>
      )}
      <SectionLabel title="Entidades geridas por este utilizador" />
      <KpiRow
        items={[
          { value: String(fields.length), label: 'Campos' },
          { value: String(parcels.length), label: 'Parcelas (QR)' },
          { value: String(tasks.length), label: isFarmer ? 'Tarefas criadas' : 'Tarefas atribuídas' },
        ]}
      />
      <Notice
        title="Modo de visualização administrativa (ROOT)"
        message="A criação de operadores e edição de perfil cabe ao Agricultor."
        tone="info"
        icon="shield-account-outline"
      />
    </Screen>
  );
}
