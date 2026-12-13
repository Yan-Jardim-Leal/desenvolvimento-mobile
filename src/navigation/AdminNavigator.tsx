import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { stackOptions, tabIcon, tabOptions } from './options';
import UsersScreen from '../screens/admin/UsersScreen';
import UserDetailScreen from '../screens/admin/UserDetailScreen';
import CompaniesScreen from '../screens/admin/CompaniesScreen';
import CompanyDetailScreen from '../screens/admin/CompanyDetailScreen';
import FieldsScreen from '../screens/fields/FieldsScreen';
import FieldDashboardScreen from '../screens/fields/FieldDashboardScreen';
import ParcelScreen from '../screens/fields/ParcelScreen';
import StatisticsScreen from '../screens/fields/StatisticsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function AdminTabs() {
  return (
    <Tab.Navigator screenOptions={tabOptions}>
      <Tab.Screen name="Users" component={UsersScreen} options={{ title: 'Utilizadores', tabBarIcon: tabIcon('account-multiple-outline') }} />
      <Tab.Screen name="Companies" component={CompaniesScreen} options={{ title: 'Empresas', tabBarIcon: tabIcon('office-building-outline') }} />
      <Tab.Screen name="Fields" component={FieldsScreen} options={{ title: 'Campos', tabBarIcon: tabIcon('map-outline') }} />
    </Tab.Navigator>
  );
}

export default function AdminNavigator() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="Home" component={AdminTabs} options={{ headerShown: false }} />
      <Stack.Screen name="UserDetail" component={UserDetailScreen} />
      <Stack.Screen name="CompanyDetail" component={CompanyDetailScreen} />
      <Stack.Screen name="FieldDashboard" component={FieldDashboardScreen} />
      <Stack.Screen name="Parcel" component={ParcelScreen} />
      <Stack.Screen name="Statistics" component={StatisticsScreen} options={{ title: 'Estatísticas' }} />
    </Stack.Navigator>
  );
}
