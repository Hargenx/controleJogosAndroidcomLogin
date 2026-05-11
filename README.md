# Cadastro de jogos

Este é um exemplo simples de uma aplicação Ract Native para gerenciamento de jogos. O objetivo deste projeto é demonstrar como criar, ler, atualizar e deletar (CRUD) jogos em uma aplicação Android.

## Exemplo anti-copia 🕵️‍♂️ (Para os trabalhos)

## ⚠️ Importante: Projeto Didático

Este projeto foi desenvolvido com finalidade educacional, servindo como base para alunos praticarem React Native, SQLite, navegação, autenticação local e operações CRUD.

Mesmo com a implementação de boas práticas de organização, modularização e segurança local, este projeto ainda deve ser entendido como um exemplo didático. Em aplicações reais de produção, a autenticação deve ser feita preferencialmente com backend, regras de autorização no servidor, recuperação de senha, controle de sessão, logs de auditoria e mecanismos adicionais de segurança.

Algumas decisões foram mantidas simples para facilitar o entendimento dos alunos e permitir futuras melhorias em sala de aula.

## Funcionalidades

- Autenticação de usuário (login e registro)
- Listar todos os jogos
- Adicionar um novo jogo
- Editar um jogo existente
- Visualizar um jogo específico
- Excluir um jogo
- Armazenamento seguro de sessão

## Tecnologias Utilizadas

- React Native
- Expo
- SQLite (expo-sqlite)
- React Navigation (Stack Navigator)
- Expo Secure Store (para armazenamento seguro)
- Expo Crypto (para hashing de senhas)
- Context API para gerenciamento de estado de autenticação

### Instalação das Dependências

- `npx expo install expo-sqlite`
- `npm install @react-navigation/native @react-navigation/stack`
- `npx expo install expo-secure-store expo-crypto`
- `npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler`

## Estrutura do Projeto

```cli
controlejogos/
├── assets/                          # Recursos estáticos (imagens, etc.)
├── components/                      # Componentes reutilizáveis
│   ├── AppButton.js
│   └── AppTextInput.js
├── contexts/                        # Contextos React
│   └── AuthContext.js
├── database/                        # Configuração do banco de dados
│   └── BaseDados.js
├── navigation/                      # Configuração de navegação
│   └── AppNavigator.js
├── screens/                         # Telas da aplicação
│   ├── AlterarJogoScreen.js
│   ├── CadastroScreen.js
│   ├── ExcluirJogoScreen.js
│   ├── HomeScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── SplashScreen.js
│   ├── VisualizarJogoEspecificoScreen.js
│   └── VisualizarTodosScreen.js
├── screenshots/                     # Imagens das telas utilizadas no README
├── services/                        # Serviços e utilitários
│   ├── authService.js
│   └── secureSessionService.js
├── theme/                           # Tema e estilos
│   └── colors.js
├── utils/                           # Utilitários diversos
│   ├── password.js
│   └── validation.js
├── App.js                           # Ponto de entrada da aplicação
├── app.json                         # Configuração do Expo
├── babel.config.js                  # Configuração do Babel
├── package.json                     # Dependências e scripts
└── README.md                        # Este arquivo
```

## Executando a Aplicação - Instalação das Dependências

1. Clone o repositório para a sua máquina local.
2. Instale as dependências:

   ```cli
    npm install
   ```

3. Caso esteja configurando o projeto manualmente, instale também:

      ```cli
      npx expo install expo-sqlite expo-secure-store expo-crypto
      npm install @react-navigation/native @react-navigation/stack
      npx expo install react-native-screens react-native-safe-area-context react-native-gesture-handler
      ```

4. Inicie o servidor de desenvolvimento limpando o cache:

   ```cli
   npx expo start -c
   ```

5. Use o Expo Go no seu dispositivo Android para escanear o QR code e testar a aplicação.

## Telas exemplo

![Tela de login](./screenshots/tela_login.png)

![Tela de cadastro de usuário](./screenshots/tela_cadastro.png)

![Tela inicial após login](./screenshots/tela_entrada.png)

![Tela de cadastro de jogo](./screenshots/tela_cadastro_jogo.png)

![Tela de visualização de todos os jogos](./screenshots/tela_visualizar_todos.png)

![Tela de alteração de jogo](./screenshots/tela_alterar.png)

![Tela de exclusão de jogo](./screenshots/tela_excluir.png)
