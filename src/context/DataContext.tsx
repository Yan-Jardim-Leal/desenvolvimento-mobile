import { createContext, ReactNode, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { AppData, Field, Task, User } from '../types';
import { initialData } from '../data/initialData';
import { activePlantation, findParcel, findTask, taskLocation, usersOfCompany } from '../data/queries';
import { createId } from '../utils/format';
import { isValidIsoDate, today } from '../utils/dates';
import { colors } from '../theme/colors';

interface Account {
  name: string;
  email: string;
  password: string;
}

interface NewCompany {
  name: string;
  nif: string;
  postalCode: string;
  address: string;
}

interface Completion {
  harvest: string;
  plantStatus: string;
  harvestAt: string;
  observation: string;
}

interface DataContextValue {
  data: AppData;
  registerFarmer: (account: Account, company: NewCompany) => User;
  updateProfile: (userId: string, name: string, phone: string) => void;
  addOperator: (farmer: User, account: Account) => void;
  addField: (field: Omit<Field, 'id'>) => string;
  addCropType: (companyId: string, name: string, cycleDays: number) => void;
  removeCropType: (cropTypeId: string) => void;
  addParcel: (fieldId: string) => string;
  addPlantation: (parcelId: string, cropTypeId: string, plantedAt: string, harvestAt: string, notes: string) => void;
  assignTask: (task: Omit<Task, 'id' | 'status' | 'observation' | 'completedAt'>, assignedBy: User) => void;
  completeTask: (taskId: string, completion: Completion, operator: User) => void;
  addObservation: (parcelId: string, author: User, text: string) => void;
  readAlert: (alertId: string) => void;
}

export const DataContext = createContext<DataContextValue>({} as DataContextValue);

function newAlert(userId: string, title: string, message: string) {
  return { id: createId('a'), userId, title, message, createdAt: new Date().toISOString(), read: false };
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setData(initialData), 600);
    return () => clearTimeout(timer);
  }, []);

  if (!data) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>A carregar dados…</Text>
      </View>
    );
  }

  const update = (change: (current: AppData) => AppData) => setData((current) => (current ? change(current) : current));

  const farmerAlerts = (companyId: string | null, title: string, message: string) =>
    usersOfCompany(data, companyId, 'farmer').map((farmer) => newAlert(farmer.id, title, message));

  const registerFarmer = (account: Account, company: NewCompany) => {
    const companyId = createId('c');
    const city = company.address.split(',').pop()?.trim() ?? '';
    const user = { id: createId('u'), ...account, phone: '', role: 'farmer', companyId, location: city, createdAt: today() };
    const code = Math.random().toString(16).slice(2, 8);
    update((current) => ({
      ...current,
      companies: [...current.companies, { id: companyId, ...company, city, phone: '', code }],
      users: [...current.users, user],
    }));
    return user;
  };

  const updateProfile = (userId: string, name: string, phone: string) => {
    update((current) => ({
      ...current,
      users: current.users.map((user) => (user.id === userId ? { ...user, name, phone } : user)),
    }));
  };

  const addOperator = (farmer: User, account: Account) => {
    const operator = { id: createId('u'), ...account, phone: '', role: 'operator', companyId: farmer.companyId, location: farmer.location, createdAt: today() };
    update((current) => ({ ...current, users: [...current.users, operator] }));
  };

  const addField = (draft: Omit<Field, 'id'>) => {
    const field = { ...draft, id: createId('f') };
    update((current) => ({ ...current, fields: [...current.fields, field] }));
    return field.id;
  };

  const addCropType = (companyId: string, name: string, cycleDays: number) => {
    update((current) => ({ ...current, cropTypes: [...current.cropTypes, { id: createId('ct'), companyId, name, cycleDays }] }));
  };

  const removeCropType = (cropTypeId: string) => {
    update((current) => ({ ...current, cropTypes: current.cropTypes.filter((cropType) => cropType.id !== cropTypeId) }));
  };

  const addParcel = (fieldId: string) => {
    const id = createId('p');
    const code = `P${data.parcels.filter((parcel) => parcel.fieldId === fieldId).length + 1}`;
    const parcel = {
      id,
      fieldId,
      code,
      areaHa: 1,
      qrCode: `${code}-${fieldId.toUpperCase()}-${id.slice(-4).toUpperCase()}`,
      sensors: { humidity: 40, temperature: 18, light: 700, ph: 6.5 },
    };
    update((current) => ({ ...current, parcels: [...current.parcels, parcel] }));
    return id;
  };

  const addPlantation = (parcelId: string, cropTypeId: string, plantedAt: string, harvestAt: string, notes: string) => {
    const plantation = { id: createId('pl'), parcelId, cropTypeId, plantedAt, harvestAt, notes, status: 'Semeada', active: true };
    update((current) => ({ ...current, plantations: [...current.plantations, plantation] }));
  };

  const assignTask = (draft: Omit<Task, 'id' | 'status' | 'observation' | 'completedAt'>, assignedBy: User) => {
    const task = { ...draft, id: createId('t'), status: 'pending', observation: '', completedAt: null };
    const alert = newAlert(draft.operatorId, 'Nova tarefa atribuída', `${assignedBy.name} atribuiu-lhe "${draft.type}" em ${taskLocation(data, task)}.`);
    update((current) => ({ ...current, tasks: [...current.tasks, task], alerts: [alert, ...current.alerts] }));
  };

  const completeTask = (taskId: string, completion: Completion, operator: User) => {
    const task = findTask(data, taskId);
    if (!task) return;
    const plantation = task.parcelId ? activePlantation(data, task.parcelId) : undefined;
    const ended = completion.plantStatus === 'Pousio' || completion.harvest === 'Colhida';
    const alerts = farmerAlerts(operator.companyId, 'Tarefa concluída', `${operator.name} concluiu "${task.type}" em ${taskLocation(data, task)}.`);
    update((current) => ({
      ...current,
      tasks: current.tasks.map((item) =>
        item.id === taskId ? { ...item, status: 'done', observation: completion.observation, completedAt: new Date().toISOString() } : item,
      ),
      plantations: current.plantations.map((item) =>
        item.id === plantation?.id
          ? {
              ...item,
              active: !ended,
              status: completion.plantStatus === 'Pousio' ? item.status : completion.plantStatus,
              harvestAt: isValidIsoDate(completion.harvestAt) ? completion.harvestAt : item.harvestAt,
            }
          : item,
      ),
      alerts: [...alerts, ...current.alerts],
    }));
  };

  const addObservation = (parcelId: string, author: User, text: string) => {
    const parcel = findParcel(data, parcelId);
    const alerts = farmerAlerts(author.companyId, 'Nova observação', `${author.name} registou: ${text} (${parcel?.code ?? ''}).`);
    update((current) => ({ ...current, alerts: [...alerts, ...current.alerts] }));
  };

  const readAlert = (alertId: string) => {
    update((current) => ({
      ...current,
      alerts: current.alerts.map((alert) => (alert.id === alertId ? { ...alert, read: true } : alert)),
    }));
  };

  return (
    <DataContext.Provider
      value={{
        data,
        registerFarmer,
        updateProfile,
        addOperator,
        addField,
        addCropType,
        removeCropType,
        addParcel,
        addPlantation,
        assignTask,
        completeTask,
        addObservation,
        readAlert,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: colors.background },
  loadingText: { color: colors.muted },
});
