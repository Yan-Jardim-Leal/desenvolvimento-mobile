import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import AuthNavigator from './AuthNavigator';
import AdminNavigator from './AdminNavigator';
import FarmerNavigator from './FarmerNavigator';
import OperatorNavigator from './OperatorNavigator';

export default function RootNavigator() {
  const { user, loggedIn } = useContext(AuthContext);
  if (!loggedIn) return <AuthNavigator />;
  if (user.role === 'admin') return <AdminNavigator />;
  if (user.role === 'farmer') return <FarmerNavigator />;
  return <OperatorNavigator />;
}
