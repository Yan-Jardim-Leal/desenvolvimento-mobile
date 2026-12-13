import { useContext, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenProps } from '../../types';
import { AuthContext } from '../../context/AuthContext';
import { demoCredentials } from '../../data/initialData';
import { roleLabels } from '../../utils/labels';
import BrandHero from '../../components/BrandHero';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import ErrorText from '../../components/ErrorText';
import { colors, fontSize, spacing } from '../../theme/colors';

export default function LoginScreen({ navigation, route }: ScreenProps) {
  const role: 'admin' | 'farmer' | 'operator' = route.params.role;
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState(demoCredentials[role].email);
  const [password, setPassword] = useState(demoCredentials[role].password);
  const [companyCode, setCompanyCode] = useState(demoCredentials[role].companyCode);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
  }, [email, password, companyCode]);

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <BrandHero onBack={navigation.goBack} subtitle="Campos, parcelas e plantações da sua empresa num só lugar." />
      <View style={styles.content}>
        <Text style={styles.title}>Entrar · {roleLabels[role]}</Text>
        <TextField label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        {role === 'operator' && (
          <TextField label="Código da empresa" value={companyCode} onChangeText={setCompanyCode} placeholder="XXXX" autoCapitalize="none" />
        )}
        <TextField label="Palavra-passe" value={password} onChangeText={setPassword} secureTextEntry />
        <Button
          label="Esqueceu-se da palavra-passe?"
          variant="link"
          style={styles.forgot}
          onPress={() => Alert.alert('Recuperar acesso', 'Contacte o gestor da sua empresa.')}
        />
        <ErrorText message={error} />
        <Button label="Entrar" onPress={() => setError(login({ email, password, role, companyCode }))} />
        {role === 'farmer' && (
          <Button label="Ainda não tem empresa? Registar empresa" variant="link" onPress={() => navigation.navigate('RegisterUser')} />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md },
  title: { fontSize: fontSize.xl, fontWeight: '700', color: colors.text },
  forgot: { alignSelf: 'flex-end' },
});
