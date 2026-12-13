import { useContext, useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DataContext } from '../context/DataContext';
import { AuthContext } from '../context/AuthContext';
import { harvestReminders, unreadCount } from '../data/queries';
import { scheduleReminders } from '../api/notifications';
import { stackOptions, tabIcon, tabOptions } from './options';
import FieldsScreen from '../screens/fields/FieldsScreen';
import FieldDashboardScreen from '../screens/fields/FieldDashboardScreen';
import NewFieldScreen from '../screens/fields/NewFieldScreen';
import ParcelScreen from '../screens/fields/ParcelScreen';
import StatisticsScreen from '../screens/fields/StatisticsScreen';
import TasksScreen from '../screens/farmer/TasksScreen';
import NewTaskScreen from '../screens/farmer/NewTaskScreen';
import TeamScreen from '../screens/farmer/TeamScreen';
import NewPlantationScreen from '../screens/farmer/NewPlantationScreen';
import CropTypesScreen from '../screens/farmer/CropTypesScreen';
import AlertsScreen from '../screens/account/AlertsScreen';
import ProfileScreen from '../screens/account/ProfileScreen';
import EditProfileScreen from '../screens/account/EditProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function FarmerTabs() {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const unread = unreadCount(data, user.id);

  useEffect(() => {
    scheduleReminders(harvestReminders(data, user.companyId));
  }, [data.plantations, user.companyId]);

  return (
    <Tab.Navigator screenOptions={tabOptions}>
      <Tab.Screen name="Fields" component={FieldsScreen} options={{ title: 'Campos', tabBarIcon: tabIcon('map-outline') }} />
      <Tab.Screen name="Tasks" component={TasksScreen} options={{ title: 'Tarefas', tabBarIcon: tabIcon('clipboard-check-outline') }} />
      <Tab.Screen name="Team" component={TeamScreen} options={{ title: 'Equipa', tabBarIcon: tabIcon('account-group-outline') }} />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{ title: 'Alertas', tabBarIcon: tabIcon('bell-outline'), tabBarBadge: unread || undefined }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil', tabBarIcon: tabIcon('account-outline') }} />
    </Tab.Navigator>
  );
}

export default function FarmerNavigator() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Home" component={FarmerTabs} options={{ headerShown: false }} />
      <Stack.Screen name="NewField" component={NewFieldScreen} options={{ title: 'Novo campo' }} />
      <Stack.Screen name="FieldDashboard" component={FieldDashboardScreen} />
      <Stack.Screen name="Parcel" component={ParcelScreen} />
      <Stack.Screen name="Statistics" component={StatisticsScreen} options={{ title: 'Estatísticas' }} />
      <Stack.Screen name="NewTask" component={NewTaskScreen} options={{ title: 'Nova tarefa' }} />
      <Stack.Screen name="NewPlantation" component={NewPlantationScreen} options={{ title: 'Nova plantação' }} />
      <Stack.Screen name="CropTypes" component={CropTypesScreen} options={{ title: 'Tipos de cultivo' }} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Editar dados' }} />
    </Stack.Navigator>
  );
}
