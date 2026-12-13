import { createContext, ReactNode, useContext, useState } from 'react';
import { User } from '../types';
import { findCompany, findUser } from '../data/queries';
import { DataContext } from './DataContext';
import { cancelReminders } from '../api/notifications';

interface Credentials {
  email: string;
  password: string;
  role: string;
  companyCode: string;
}

interface AuthContextValue {
  user: User;
  loggedIn: boolean;
  login: (credentials: Credentials) => string;
  enter: (userId: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue>({} as AuthContextValue);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data } = useContext(DataContext);
  const [userId, setUserId] = useState<string | null>(null);
  const user = findUser(data, userId);

  function login({ email, password, role, companyCode }: Credentials) {
    const found = data.users.find((candidate) => candidate.email.toLowerCase() === email.trim().toLowerCase());
    if (!found || found.password !== password) return 'Email ou palavra-passe incorretos.';
    if (found.role !== role) return 'Este utilizador não tem este perfil de acesso.';
    if (role === 'operator' && findCompany(data, found.companyId)?.code !== companyCode.trim()) return 'Código da empresa inválido.';
    setUserId(found.id);
    return '';
  }

  function logout() {
    cancelReminders();
    setUserId(null);
  }

  return (
    <AuthContext.Provider value={{ user: user as User, loggedIn: Boolean(user), login, enter: setUserId, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
