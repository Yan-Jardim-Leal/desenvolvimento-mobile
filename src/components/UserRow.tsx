import { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { User } from '../types';
import { findCompany } from '../data/queries';
import { roleLabels, roleTones } from '../utils/labels';
import Avatar from './Avatar';
import Badge from './Badge';
import ListRow from './ListRow';

interface Props {
  user: User;
  subtitle?: 'company' | 'email';
  badge?: string;
  onPress?: () => void;
}

export default function UserRow({ user, subtitle = 'company', badge, onPress }: Props) {
  const { data } = useContext(DataContext);
  const text = subtitle === 'email' ? user.email : findCompany(data, user.companyId)?.name;
  return (
    <ListRow
      title={user.name}
      subtitle={text}
      leading={<Avatar name={user.name} />}
      trailing={<Badge label={badge ?? roleLabels[user.role]} tone={badge ? 'earth' : roleTones[user.role]} />}
      onPress={onPress}
    />
  );
}
