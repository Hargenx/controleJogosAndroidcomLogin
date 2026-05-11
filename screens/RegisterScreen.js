import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { useAuth } from '../contexts/AuthContext';
import { colors } from '../theme/colors';

export default function RegisterScreen() {
  const { signUp } = useAuth();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacaoSenha, setConfirmacaoSenha] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRegister() {
    try {
      setIsSubmitting(true);

      await signUp({
        nome,
        email,
        senha,
        confirmacaoSenha,
      });
    } catch (error) {
      Alert.alert('Não foi possível criar a conta', error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Criar conta</Text>
        <Text style={styles.subtitle}>
          A senha deve ter pelo menos 8 caracteres, misturando letras e números.
        </Text>

        <AppTextInput
          label="Nome"
          placeholder="Seu nome"
          value={nome}
          onChangeText={setNome}
        />

        <AppTextInput
          label="E-mail"
          placeholder="exemplo@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <AppTextInput
          label="Senha"
          placeholder="Crie uma senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          autoCapitalize="none"
        />

        <AppTextInput
          label="Confirmar senha"
          placeholder="Repita a senha"
          value={confirmacaoSenha}
          onChangeText={setConfirmacaoSenha}
          secureTextEntry
          autoCapitalize="none"
        />

        <AppButton
          title="Cadastrar"
          onPress={handleRegister}
          loading={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 6,
    marginBottom: 20,
  },
});
