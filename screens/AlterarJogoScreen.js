import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { useAuth } from '../contexts/AuthContext';
import {
  alterarJogoAsync,
  encontrarJogoPorNomeAsync,
} from '../database/BaseDados';
import { colors } from '../theme/colors';
import { validateGame } from '../utils/validation';

export default function AlterarJogoScreen({ navigation }) {
  const { user } = useAuth();

  const [id, setId] = useState(null);
  const [nome, setNome] = useState('');
  const [plataforma, setPlataforma] = useState('');
  const [genero, setGenero] = useState('');
  const [nota, setNota] = useState('');
  const [sobre, setSobre] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleEncontrarJogo() {
    if (!nome.trim()) {
      Alert.alert('Informe o nome', 'Digite o nome do jogo para alterar.');
      return;
    }

    try {
      setIsSearching(true);

      const jogo = await encontrarJogoPorNomeAsync(user.id, nome);

      if (!jogo) {
        setId(null);
        Alert.alert('Não encontrado', 'Jogo não encontrado.');
        return;
      }

      setId(jogo.id);
      setNome(jogo.nome);
      setPlataforma(jogo.plataforma);
      setGenero(jogo.genero);
      setNota(String(jogo.nota));
      setSobre(jogo.sobre);
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível buscar o jogo.');
    } finally {
      setIsSearching(false);
    }
  }

  async function handleAlterarJogo() {
    if (!id) {
      Alert.alert('Busque primeiro', 'Antes de alterar, busque um jogo existente.');
      return;
    }

    const game = { nome, plataforma, genero, nota, sobre };
    const validationError = validateGame(game);

    if (validationError) {
      Alert.alert('Dados inválidos', validationError);
      return;
    }

    try {
      setIsSubmitting(true);

      const rowsAffected = await alterarJogoAsync(id, user.id, {
        ...game,
        nota: Number(nota.replace(',', '.')),
      });

      if (rowsAffected > 0) {
        Alert.alert('Sucesso', 'Jogo alterado com sucesso.');
        navigation.goBack();
      } else {
        Alert.alert('Atenção', 'Nenhum jogo foi alterado.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível alterar o jogo.');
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
        <Text style={styles.help}>
          Digite o nome do jogo e toque em buscar. Depois edite os campos desejados.
        </Text>

        <View style={styles.searchArea}>
          <AppTextInput
            label="Nome do jogo"
            value={nome}
            onChangeText={setNome}
            placeholder="Ex.: Zelda"
          />
          <AppButton
            title="Buscar"
            onPress={handleEncontrarJogo}
            loading={isSearching}
          />
        </View>

        <AppTextInput label="Plataforma" value={plataforma} onChangeText={setPlataforma} />
        <AppTextInput label="Gênero" value={genero} onChangeText={setGenero} />
        <AppTextInput
          label="Nota"
          value={nota}
          onChangeText={setNota}
          keyboardType="decimal-pad"
        />
        <AppTextInput
          label="Sobre"
          value={sobre}
          onChangeText={setSobre}
          multiline
        />

        <AppButton
          title="Salvar alterações"
          onPress={handleAlterarJogo}
          loading={isSubmitting}
          disabled={!id}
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
  help: {
    color: colors.muted,
    marginBottom: 14,
  },
  searchArea: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },
});
