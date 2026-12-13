import { AppData, Parcel, Reminder, Task } from '../types';
import { addDays, diffInDays, formatDate, formatRelativeDay } from '../utils/dates';

export function findUser(data: AppData, userId: string | null) {
  return data.users.find((user) => user.id === userId);
}

export function findCompany(data: AppData, companyId: string | null) {
  return data.companies.find((company) => company.id === companyId);
}

export function findField(data: AppData, fieldId: string) {
  return data.fields.find((field) => field.id === fieldId);
}

export function findParcel(data: AppData, parcelId: string | null) {
  return data.parcels.find((parcel) => parcel.id === parcelId);
}

export function findTask(data: AppData, taskId: string) {
  return data.tasks.find((task) => task.id === taskId);
}

export function usersOfCompany(data: AppData, companyId: string | null, role?: string) {
  return data.users.filter((user) => user.companyId === companyId && (!role || user.role === role));
}

export function fieldsOfCompany(data: AppData, companyId: string | null) {
  return data.fields.filter((field) => field.companyId === companyId);
}

export function parcelsOfField(data: AppData, fieldId: string) {
  return data.parcels.filter((parcel) => parcel.fieldId === fieldId);
}

export function activePlantation(data: AppData, parcelId: string) {
  return data.plantations.find((plantation) => plantation.parcelId === parcelId && plantation.active);
}

export function cropTypesOfCompany(data: AppData, companyId: string | null) {
  return data.cropTypes.filter((cropType) => cropType.companyId === companyId);
}

export function cropName(data: AppData, cropTypeId: string) {
  return data.cropTypes.find((cropType) => cropType.id === cropTypeId)?.name ?? 'Cultivo removido';
}

export function parcelCrop(data: AppData, parcel: Parcel) {
  const plantation = activePlantation(data, parcel.id);
  return plantation ? cropName(data, plantation.cropTypeId) : 'Em pousio';
}

export function parcelLabel(data: AppData, parcel: Parcel) {
  return `${parcel.code} · ${parcelCrop(data, parcel)}`;
}

export function companyStats(data: AppData, companyId: string) {
  const fields = fieldsOfCompany(data, companyId);
  return {
    farmers: usersOfCompany(data, companyId, 'farmer').length,
    operators: usersOfCompany(data, companyId, 'operator').length,
    fields: fields.length,
    totalArea: fields.reduce((sum, field) => sum + field.areaHa, 0),
  };
}

export function fieldStats(data: AppData, fieldId: string) {
  const parcels = parcelsOfField(data, fieldId);
  return {
    parcels: parcels.length,
    activePlantations: parcels.filter((parcel) => activePlantation(data, parcel.id)).length,
  };
}

export function tasksOfOperator(data: AppData, operatorId: string) {
  return data.tasks.filter((task) => task.operatorId === operatorId);
}

export function tasksOfParcel(data: AppData, parcelId: string) {
  return data.tasks.filter((task) => task.parcelId === parcelId);
}

export function tasksOfCompany(data: AppData, companyId: string | null) {
  return data.tasks.filter((task) => findField(data, task.fieldId)?.companyId === companyId);
}

export function isOpen(task: Task) {
  return task.status !== 'done';
}

export function taskLocation(data: AppData, task: Task) {
  const fieldName = findField(data, task.fieldId)?.name ?? '';
  const parcel = findParcel(data, task.parcelId);
  return parcel ? `${fieldName} · ${parcel.code}` : `${fieldName} · campo inteiro`;
}

export function dueLabel(task: Task) {
  return diffInDays(task.dueDate) === 0 ? `até ${task.dueTime}` : `${formatRelativeDay(task.dueDate)}, ${task.dueTime}`;
}

function sectionOf(task: Task) {
  const diff = diffInDays(task.dueDate);
  if (diff === 0) return 'Hoje';
  if (diff > 0 && diff <= 7) return 'Esta semana';
  if (diff > 7) return 'Mais tarde';
  return 'Anteriores';
}

export function groupTasks(tasks: Task[]) {
  const sorted = [...tasks].sort((a, b) => `${a.dueDate}${a.dueTime}`.localeCompare(`${b.dueDate}${b.dueTime}`));
  return ['Hoje', 'Esta semana', 'Mais tarde', 'Anteriores']
    .map((title) => ({ title, data: sorted.filter((task) => sectionOf(task) === title) }))
    .filter((section) => section.data.length > 0);
}

export function unreadCount(data: AppData, userId: string) {
  return data.alerts.filter((alert) => alert.userId === userId && !alert.read).length;
}

export function taskReminders(data: AppData, operatorId: string): Reminder[] {
  return tasksOfOperator(data, operatorId)
    .filter(isOpen)
    .map((task) => ({
      title: 'Tarefa a terminar',
      body: `"${task.type}" em ${taskLocation(data, task)} termina às ${task.dueTime}.`,
      date: new Date(new Date(`${task.dueDate}T${task.dueTime}:00`).getTime() - 60 * 60 * 1000),
    }));
}

export function harvestReminders(data: AppData, companyId: string | null): Reminder[] {
  const parcels = data.parcels.filter((parcel) => findField(data, parcel.fieldId)?.companyId === companyId);
  return parcels.flatMap((parcel) => {
    const plantation = activePlantation(data, parcel.id);
    if (!plantation) return [];
    return [
      {
        title: 'Colheita a aproximar-se',
        body: `${cropName(data, plantation.cropTypeId)} na Parcela ${parcel.code} tem colheita prevista para ${formatDate(plantation.harvestAt)}.`,
        date: new Date(`${addDays(plantation.harvestAt, -3)}T09:00:00`),
      },
    ];
  });
}
