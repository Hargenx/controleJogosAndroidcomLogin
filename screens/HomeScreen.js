import React from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import AppButton from '../components/AppButton';
import { useAuth } from '../contexts/AuthContext';
import { colors } from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const { user, signOut } = useAuth();

  async function handleLogout() {
    Alert.alert(
      'Sair da conta',
      'Deseja realmente sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sua Coleção</Text>
      <Text style={styles.subtitle}>Olá, {user?.nome}.</Text>

      <View style={styles.menu}>
        <AppButton
          title="Cadastrar jogo"
          onPress={() => navigation.navigate('Cadastro')}
        />
        <AppButton
          title="Visualizar todos"
          onPress={() => navigation.navigate('VisualizarTodos')}
        />
        <AppButton
          title="Buscar jogo específico"
          onPress={() => navigation.navigate('VisualizarJogoEspecifico')}
        />
        <AppButton
          title="Alterar jogo"
          onPress={() => navigation.navigate('AlterarJogo')}
        />
        <AppButton
          title="Excluir jogo"
          onPress={() => navigation.navigate('ExcluirJogo')}
          variant="danger"
        />
      </View>

      <View style={styles.footer}>
        <AppButton
          title="Sair"
          onPress={handleLogout}
          variant="danger"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  menu: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  footer: {
    marginTop: 'auto',
  },
});
