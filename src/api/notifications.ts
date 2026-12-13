import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Reminder } from '../types';

const supported = Platform.OS !== 'web';

if (supported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

async function hasPermission() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Lembretes',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return true;
  const response = await Notifications.requestPermissionsAsync();
  return response.status === 'granted';
}

export async function scheduleReminders(reminders: Reminder[]) {
  if (!supported || !(await hasPermission())) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
  for (const reminder of reminders) {
    if (reminder.date.getTime() > Date.now()) {
      await Notifications.scheduleNotificationAsync({
        content: { title: reminder.title, body: reminder.body },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: reminder.date },
      });
    }
  }
}

export async function cancelReminders() {
  if (supported) await Notifications.cancelAllScheduledNotificationsAsync();
}
