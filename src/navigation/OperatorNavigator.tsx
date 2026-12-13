import { useContext, useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DataContext } from '../context/DataContext';
import { AuthContext } from '../context/AuthContext';
import { taskReminders, unreadCount } from '../data/queries';
import { scheduleReminders } from '../api/notifications';
import { colors } from '../theme/colors';
import { stackOptions, tabIcon, tabOptions } from './options';
import MyTasksScreen from '../screens/operator/MyTasksScreen';
import ScanQrScreen from '../screens/operator/ScanQrScreen';
import ScannedParcelScreen from '../screens/operator/ScannedParcelScreen';
import CompleteTaskScreen from '../screens/operator/CompleteTaskScreen';
import ObservationScreen from '../screens/operator/ObservationScreen';
import AlertsScreen from '../screens/account/AlertsScreen';
import ProfileScreen from '../screens/account/ProfileScreen';
import EditProfileScreen from '../screens/account/EditProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function OperatorTabs() {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const unread = unreadCount(data, user.id);

  useEffect(() => {
    scheduleReminders(taskReminders(data, user.id));
  }, [data.tasks, user.id]);

  return (
    <Tab.Navigator screenOptions={tabOptions}>
      <Tab.Screen name="MyTasks" component={MyTasksScreen} options={{ title: 'Tarefas', tabBarIcon: tabIcon('clipboard-check-outline') }} />
      <Tab.Screen
        name="ScanQr"
        component={ScanQrScreen}
        options={{
          title: 'Ler QR',
          tabBarIcon: tabIcon('qrcode-scan'),
          headerStyle: { backgroundColor: colors.scanner },
          headerTintColor: colors.white,
        }}
      />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{ title: 'Alertas', tabBarIcon: tabIcon('bell-outline'), tabBarBadge: unread || undefined }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil', tabBarIcon: tabIcon('account-outline') }} />
    </Tab.Navigator>
  );
}

export default function OperatorNavigator() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Home" component={OperatorTabs} options={{ headerShown: false }} />
      <Stack.Screen name="ScannedParcel" component={ScannedParcelScreen} />
      <Stack.Screen name="CompleteTask" component={CompleteTaskScreen} options={{ title: 'Concluir tarefa' }} />
      <Stack.Screen name="Observation" component={ObservationScreen} options={{ title: 'Registar observação' }} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Editar dados' }} />
    </Stack.Navigator>
  );
}
