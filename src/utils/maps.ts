import { Linking } from 'react-native';

export function openInMaps(latitude: number, longitude: number) {
  Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`);
}
