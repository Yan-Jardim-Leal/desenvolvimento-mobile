import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenProps } from '../../types';
import BrandHero from '../../components/BrandHero';
import RoleCard from '../../components/RoleCard';
import Notice from '../../components/Notice';
import Button from '../../components/Button';
import { colors, fontSize, spacing } from '../../theme/colors';

export default function RoleSelectScreen({ navigation }: ScreenProps) {
  return (
    <ScrollView style={styles.container}>
      <BrandHero badge="ECOSSISTEMA IPB" subtitle="Gestão de campos, parcelas e equipa" />
      <View style={styles.content}>
        <Text style={styles.title}>Entrar como</Text>
        <Text style={styles.subtitle}>Selecione o seu perfil de acesso para continuar</Text>
        <RoleCard
          highlighted
          icon="account-tie-outline"
          tag="GESTÃO COMPLETA"
          title="Agricultor"
          description="Administre campos, parcelas, culturas e toda a sua equipa."
          onPress={() => navigation.navigate('Login', { role: 'farmer' })}
        />
        <RoleCard
          icon="account-hard-hat-outline"
          tag="CAMPO & TAREFAS"
          title="Operador"
          description="Consulte tarefas atribuídas, registe atividades e alertas."
          onPress={() => navigation.navigate('Login', { role: 'operator' })}
        />
        <Notice title="Primeiro acesso ao sistema?" message="Os operadores recebem o código pelo gestor." tone="earth" />
        <Button label="Registar empresa" variant="link" onPress={() => navigation.navigate('RegisterUser')} />
        <Button label="Acesso administrativo" variant="link" onPress={() => navigation.navigate('Login', { role: 'admin' })} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  title: { fontSize: fontSize.xl, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: fontSize.sm, color: colors.muted, marginTop: -spacing.sm },
});
