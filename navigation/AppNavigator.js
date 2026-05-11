import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import { useAuth } from '../contexts/AuthContext';

import AlterarJogoScreen from '../screens/AlterarJogoScreen';
import CadastroScreen from '../screens/CadastroScreen';
import ExcluirJogoScreen from '../screens/ExcluirJogoScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import SplashScreen from '../screens/SplashScreen';
import VisualizarJogoEspecificoScreen from '../screens/VisualizarJogoEspecificoScreen';
import VisualizarTodosScreen from '../screens/VisualizarTodosScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTitleAlign: 'center',
          headerBackTitleVisible: false,
        }}
      >
        {isAuthenticated ? (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'Sua coleção' }}
            />
            <Stack.Screen
              name="Cadastro"
              component={CadastroScreen}
              options={{ title: 'Cadastrar jogo' }}
            />
            <Stack.Screen
              name="VisualizarTodos"
              component={VisualizarTodosScreen}
              options={{ title: 'Todos os jogos' }}
            />
            <Stack.Screen
              name="VisualizarJogoEspecifico"
              component={VisualizarJogoEspecificoScreen}
              options={{ title: 'Buscar jogo' }}
            />
            <Stack.Screen
              name="AlterarJogo"
              component={AlterarJogoScreen}
              options={{ title: 'Alterar jogo' }}
            />
            <Stack.Screen
              name="ExcluirJogo"
              component={ExcluirJogoScreen}
              options={{ title: 'Excluir jogo' }}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ title: 'Criar conta' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
