import { useContext } from 'react';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { findCompany, usersOfCompany } from '../../data/queries';
import { formatMonthYear } from '../../utils/dates';
import Screen from '../../components/Screen';
import ProfileCard from '../../components/ProfileCard';
import SectionLabel from '../../components/SectionLabel';
import Card from '../../components/Card';
import InfoRow from '../../components/InfoRow';
import Button from '../../components/Button';

export default function ProfileScreen({ navigation }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { user, logout } = useContext(AuthContext);
  const company = findCompany(data, user.companyId);

  return (
    <Screen>
      <ProfileCard user={user} />
      <SectionLabel title="Dados pessoais" />
      <Card>
        <InfoRow label="Telemóvel" value={user.phone || '—'} />
        <InfoRow label="Membro desde" value={formatMonthYear(user.createdAt)} />
      </Card>
      {company && user.role === 'farmer' && (
        <>
          <SectionLabel title="Empresa" />
          <Card>
            <InfoRow label="Nome" value={company.name} />
            <InfoRow label="NIF" value={company.nif} />
            <InfoRow label="Morada" value={company.address} />
            <InfoRow label="Operadores" value={String(usersOfCompany(data, company.id, 'operator').length)} />
            <InfoRow label="Código da empresa" value={company.code} />
          </Card>
        </>
      )}
      <Button label="Editar dados" variant="secondary" onPress={() => navigation.navigate('EditProfile')} />
      <Button label="Terminar sessão" variant="danger" icon="logout" onPress={logout} />
    </Screen>
  );
}
