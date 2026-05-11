import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { useAuth } from '../contexts/AuthContext';
import {
  excluirJogoAsync,
  pesquisarJogosPorNomeAsync,
} from '../database/BaseDados';
import { colors } from '../theme/colors';

export default function ExcluirJogoScreen() {
  const { user } = useAuth();

  const [termoPesquisado, setTermoPesquisado] = useState('');
  const [jogos, setJogos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  async function handlePesquisa() {
    try {
      setIsLoading(true);
      const data = await pesquisarJogosPorNomeAsync(user.id, termoPesquisado);
      setJogos(data);

      if (data.length === 0) {
        Alert.alert('Sem resultados', 'Nenhum jogo encontrado.');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erro', 'Não foi possível pesquisar os jogos.');
    } finally {
      setIsLoading(false);
    }
  }

  function handleExcluir(id, nome) {
    Alert.alert(
      'Confirmar exclusão',
      `Deseja excluir o jogo "${nome}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              const rowsAffected = await excluirJogoAsync(id, user.id);

              if (rowsAffected > 0) {
                Alert.alert('Sucesso', 'Jogo excluído com sucesso.');
                setJogos((current) => current.filter((jogo) => jogo.id !== id));
              } else {
                Alert.alert('Atenção', 'Nenhum jogo foi excluído.');
              }
            } catch (error) {
              console.error(error);
              Alert.alert('Erro', 'Não foi possível excluir o jogo.');
            }
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <AppTextInput
        label="Pesquisar por nome"
        value={termoPesquisado}
        onChangeText={setTermoPesquisado}
        placeholder="Digite parte do nome"
      />

      <AppButton
        title="Pesquisar"
        onPress={handlePesquisa}
        loading={isLoading}
      />

      <FlatList
        data={jogos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nome}</Text>
            <Text style={styles.cardText}>Plataforma: {item.plataforma}</Text>
            <Text style={styles.cardText}>Gênero: {item.genero}</Text>
            <Text style={styles.cardText}>Nota: {item.nota}</Text>
            <Text style={styles.cardText}>Sobre: {item.sobre}</Text>

            <AppButton
              title="Excluir"
              variant="danger"
              onPress={() => handleExcluir(item.id, item.nome)}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  list: {
    paddingTop: 12,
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
});
