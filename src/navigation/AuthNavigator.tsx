import { createStackNavigator } from '@react-navigation/stack';
import { stackOptions } from './options';
import RoleSelectScreen from '../screens/auth/RoleSelectScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterUserScreen from '../screens/auth/RegisterUserScreen';
import RegisterCompanyScreen from '../screens/auth/RegisterCompanyScreen';

const Stack = createStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="RoleSelect" component={RoleSelectScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="RegisterUser" component={RegisterUserScreen} options={{ title: 'Registo do utilizador' }} />
      <Stack.Screen name="RegisterCompany" component={RegisterCompanyScreen} options={{ title: 'Registo da empresa' }} />
    </Stack.Navigator>
  );
}
