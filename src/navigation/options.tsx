import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { StackNavigationOptions } from '@react-navigation/stack';
import { IconName } from '../types';
import { colors } from '../theme/colors';

const header = {
  headerStyle: { backgroundColor: colors.background },
  headerShadowVisible: false,
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '700' as const },
  headerRightContainerStyle: { paddingRight: 16 },
};

export const stackOptions: StackNavigationOptions = {
  ...header,
  title: 'FarmIPB',
  headerBackButtonDisplayMode: 'minimal',
  cardStyle: { flex: 1, backgroundColor: colors.background },
};

export const tabOptions: BottomTabNavigationOptions = {
  ...header,
  tabBarActiveTintColor: colors.primary,
  tabBarInactiveTintColor: colors.muted,
  tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
  sceneStyle: { backgroundColor: colors.background },
};

export function tabIcon(name: IconName) {
  return ({ color, size }: { color: string; size: number }) => <MaterialCommunityIcons name={name} color={color} size={size} />;
}
