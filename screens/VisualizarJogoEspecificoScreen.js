import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { useAuth } from '../contexts/AuthContext';
import { encontrarJogoPorNomeAsync } from '../database/BaseDados';
import { colors } from '../theme/colors';

export default function VisualizarJogoEspecificoScreen() {
  const { user } = useAuth();

  const [nome, setNome] = useState('');
  const [jogo, setJogo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleBuscarJogo() {
    if (!nome.trim()) {
      Alert.alert('Informe o nome', 'Digite o nome do jogo para buscar.');
      return;
    }

    try {
      setIsLoading(true);
      const jogoEncontrado = await encontrarJogoPorNomeAsync(user.id, nome);
      setJogo(jogoEncontrado);

      if (!jogoEncontrado) {
        Alert.alert('Não encontrado', 'Nenhum jogo foi encontrado com esse nome.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível buscar o jogo.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <AppTextInput
        label="Nome do jogo"
        value={nome}
        onChangeText={setNome}
        placeholder="Ex.: Zelda"
      />

      <AppButton
        title="Buscar"
        onPress={handleBuscarJogo}
        loading={isLoading}
      />

      {jogo ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{jogo.nome}</Text>
          <Text style={styles.cardText}>Plataforma: {jogo.plataforma}</Text>
          <Text style={styles.cardText}>Gênero: {jogo.genero}</Text>
          <Text style={styles.cardText}>Nota: {jogo.nota}</Text>
          <Text style={styles.cardText}>Sobre: {jogo.sobre}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  card: {
    marginTop: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  cardText: {
    color: colors.text,
    marginBottom: 3,
  },
});
