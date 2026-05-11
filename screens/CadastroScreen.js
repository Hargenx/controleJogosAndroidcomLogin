import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';

import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { useAuth } from '../contexts/AuthContext';
import { adicionarJogoAsync } from '../database/BaseDados';
import { colors } from '../theme/colors';
import { validateGame } from '../utils/validation';

export default function CadastroScreen({ navigation }) {
  const { user } = useAuth();

  const [nome, setNome] = useState('');
  const [plataforma, setPlataforma] = useState('');
  const [genero, setGenero] = useState('');
  const [nota, setNota] = useState('');
  const [sobre, setSobre] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleCadastro() {
    const game = { nome, plataforma, genero, nota, sobre };
    const validationError = validateGame(game);

    if (validationError) {
      Alert.alert('Dados inválidos', validationError);
      return;
    }

    try {
      setIsSubmitting(true);

      await adicionarJogoAsync({
        usuarioId: user.id,
        ...game,
        nota: Number(nota.replace(',', '.')),
      });

      Alert.alert('Sucesso', 'Jogo cadastrado com sucesso.');
      navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível cadastrar o jogo.');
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
        <AppTextInput label="Nome" value={nome} onChangeText={setNome} />
        <AppTextInput label="Plataforma" value={plataforma} onChangeText={setPlataforma} />
        <AppTextInput label="Gênero" value={genero} onChangeText={setGenero} />
        <AppTextInput
          label="Nota"
          value={nota}
          onChangeText={setNota}
          keyboardType="decimal-pad"
          placeholder="0 a 10"
        />
        <AppTextInput
          label="Sobre"
          value={sobre}
          onChangeText={setSobre}
          multiline
        />

        <AppButton
          title="Cadastrar"
          onPress={handleCadastro}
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
});
