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
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return true;
  const response = await Notifications.requestPermissionsAsync();
  return response.status === 'granted';
}

export async function scheduleReminders(reminders: Reminder[]) {
  if (!supported) return;
  try {
    if (!(await hasPermission())) return;
    await Notifications.cancelAllScheduledNotificationsAsync();
    for (const reminder of reminders) {
      if (reminder.date.getTime() > Date.now()) {
        await Notifications.scheduleNotificationAsync({
          content: { title: reminder.title, body: reminder.body },
          trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: reminder.date },
        });
      }
    }
  } catch (error) {
    console.warn('Não foi possível agendar os lembretes.', error);
  }
}

export async function cancelReminders() {
  if (supported) await Notifications.cancelAllScheduledNotificationsAsync().catch(() => undefined);
}
