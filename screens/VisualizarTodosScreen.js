import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext';
import { listarJogosAsync } from '../database/BaseDados';
import { colors } from '../theme/colors';

function GameCard({ jogo }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{jogo.nome}</Text>
      <Text style={styles.cardText}>Plataforma: {jogo.plataforma}</Text>
      <Text style={styles.cardText}>Gênero: {jogo.genero}</Text>
      <Text style={styles.cardText}>Nota: {jogo.nota}</Text>
      <Text style={styles.cardText}>Sobre: {jogo.sobre}</Text>
    </View>
  );
}

export default function VisualizarTodosScreen() {
  const { user } = useAuth();

  const [jogos, setJogos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const carregarJogos = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await listarJogosAsync(user.id);
      setJogos(data);
    } catch (error) {
      console.error('Erro ao listar jogos:', error);
      setJogos([]);
    } finally {
      setIsLoading(false);
    }
  }, [user.id]);

  useFocusEffect(
    useCallback(() => {
      carregarJogos();
    }, [carregarJogos])
  );

  if (isLoading && jogos.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.emptyText}>Carregando jogos...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={jogos}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={jogos.length === 0 ? styles.emptyContainer : styles.list}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={carregarJogos} />
      }
      ListEmptyComponent={
        <Text style={styles.emptyText}>Nenhum jogo cadastrado ainda.</Text>
      }
      renderItem={({ item }) => <GameCard jogo={item} />}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    backgroundColor: colors.background,
  },
  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    gap: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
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
  emptyText: {
    color: colors.muted,
    fontSize: 16,
    textAlign: 'center',
  },
});
