import { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { ScreenProps } from '../../types';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { isOpen, tasksOfOperator } from '../../data/queries';
import Screen from '../../components/Screen';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import { colors, fontSize, radius, spacing } from '../../theme/colors';

export default function ScanQrScreen({ navigation }: ScreenProps) {
  const { data } = useContext(DataContext);
  const { user } = useContext(AuthContext);
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => setScanning(false));
    return unsubscribe;
  }, [navigation]);

  function openCode(value: string) {
    const parcel = data.parcels.find((item) => item.qrCode.toLowerCase() === value.trim().toLowerCase());
    if (!parcel) return setError(`O código "${value}" não pertence a nenhuma parcela.`);
    setError('');
    setCode('');
    navigation.navigate('ScannedParcel', { parcelId: parcel.id });
  }

  async function handleStartCamera() {
    const response = permission?.granted ? permission : await requestPermission();
    if (!response.granted) return setError('Sem acesso à câmara. Introduza o código manualmente.');
    setError('');
    setScanning(true);
  }

  function handleScanned({ data: value }: { data: string }) {
    setScanning(false);
    openCode(value);
  }

  function handleSimulateScan() {
    const task = tasksOfOperator(data, user.id).find((item) => isOpen(item) && item.parcelId);
    const parcel = data.parcels.find((item) => item.id === task?.parcelId);
    if (!parcel) return setError('Não tem tarefas pendentes em parcelas.');
    openCode(parcel.qrCode);
  }

  return (
    <Screen dark>
      <View style={styles.frame}>
        {scanning ? (
          <CameraView style={styles.camera} facing="back" barcodeScannerSettings={{ barcodeTypes: ['qr'] }} onBarcodeScanned={handleScanned} />
        ) : (
          <MaterialCommunityIcons name="qrcode-scan" size={140} color={colors.white} />
        )}
      </View>
      <Text style={styles.hint}>Aponte a câmara para o código QR afixado na parcela</Text>
      {scanning ? (
        <Button label="Parar câmara" variant="secondary" icon="close" onPress={() => setScanning(false)} />
      ) : (
        <Button label="Ler com a câmara" icon="camera-outline" onPress={handleStartCamera} />
      )}
      <Button label="Simular leitura" variant="secondary" icon="gesture-tap" onPress={handleSimulateScan} />
      <Text style={styles.hint}>Não consegue ler o código?</Text>
      <View style={styles.manual}>
        <TextField label="Introduzir código manualmente" value={code} onChangeText={setCode} placeholder="P3-F1-0003" autoCapitalize="characters" />
        <Button label="Abrir parcela" variant="secondary" onPress={() => openCode(code)} />
      </View>
      <ErrorText message={error} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignSelf: 'center',
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 3,
    borderColor: '#7BC48F',
    overflow: 'hidden',
  },
  camera: { width: '100%', height: '100%' },
  hint: { textAlign: 'center', color: '#CFE3D5', fontSize: fontSize.sm },
  manual: { gap: spacing.sm, backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md },
});
