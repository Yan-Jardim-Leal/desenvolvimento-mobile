import { Image, Modal, Share, StyleSheet, Text, View } from 'react-native';
import { qrCodeImageUrl } from '../api/qrCode';
import { colors, fontSize, radius, spacing } from '../theme/colors';
import Button from './Button';

interface Props {
  visible: boolean;
  title: string;
  code: string;
  onClose: () => void;
}

export default function QrCodeModal({ visible, title, code, onClose }: Props) {
  function handleShare() {
    Share.share({ title, message: `${title}\nCódigo: ${code}\n${qrCodeImageUrl(code, 600)}` });
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <Text style={styles.title}>{title}</Text>
          <Image source={{ uri: qrCodeImageUrl(code) }} style={styles.image} />
          <Text style={styles.code}>{code}</Text>
          <Button label="Partilhar ou imprimir" icon="share-variant-outline" onPress={handleShare} />
          <Button label="Fechar" variant="secondary" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: spacing.xl },
  sheet: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.xl, gap: spacing.md, alignItems: 'stretch' },
  title: { fontSize: fontSize.lg, fontWeight: '700', color: colors.text, textAlign: 'center' },
  image: { width: 220, height: 220, alignSelf: 'center' },
  code: { textAlign: 'center', fontSize: fontSize.md, fontWeight: '600', color: colors.muted, letterSpacing: 1 },
});
