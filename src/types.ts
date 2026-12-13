import { MaterialCommunityIcons } from '@expo/vector-icons';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  role: string;
  companyId: string | null;
  location: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  nif: string;
  city: string;
  address: string;
  postalCode: string;
  phone: string;
  code: string;
}

export interface Field {
  id: string;
  companyId: string;
  name: string;
  city: string;
  region: string;
  areaHa: number;
  latitude: number;
  longitude: number;
}

export interface Sensors {
  humidity: number;
  temperature: number;
  light: number;
  ph: number;
}

export interface Parcel {
  id: string;
  fieldId: string;
  code: string;
  areaHa: number;
  qrCode: string;
  sensors: Sensors;
}

export interface CropType {
  id: string;
  companyId: string;
  name: string;
  cycleDays: number;
}

export interface Plantation {
  id: string;
  parcelId: string;
  cropTypeId: string;
  plantedAt: string;
  harvestAt: string;
  status: string;
  notes: string;
  active: boolean;
}

export interface Task {
  id: string;
  type: string;
  target: string;
  fieldId: string;
  parcelId: string | null;
  operatorId: string;
  dueDate: string;
  dueTime: string;
  status: string;
  observation: string;
  completedAt: string | null;
}

export interface AppAlert {
  id: string;
  userId: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface AppData {
  users: User[];
  companies: Company[];
  fields: Field[];
  parcels: Parcel[];
  cropTypes: CropType[];
  plantations: Plantation[];
  tasks: Task[];
  alerts: AppAlert[];
}

export interface ScreenProps {
  navigation: any;
  route: any;
}

export type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

export interface Reminder {
  title: string;
  body: string;
  date: Date;
}
