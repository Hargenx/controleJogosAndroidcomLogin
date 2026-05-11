import {
  buscarUsuarioPorEmailAsync,
  buscarUsuarioPorIdAsync,
  criarUsuarioAsync,
} from '../database/BaseDados';
import {
  clearSession,
  getSession,
  saveSession,
} from './secureSessionService';
import {
  generateSalt,
  generateSessionToken,
  hashPassword,
  verifyPassword,
} from '../utils/password';
import {
  isValidEmail,
  normalizeEmail,
  validatePassword,
} from '../utils/validation';

function sanitizeUser(user) {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    nome: user.nome,
    email: user.email,
  };
}

async function createAndStoreSession(user) {
  const session = {
    token: await generateSessionToken(),
    user: sanitizeUser(user),
    createdAt: new Date().toISOString(),
  };

  await saveSession(session);

  return session.user;
}

export async function registerUser({ nome, email, senha, confirmacaoSenha }) {
  const normalizedEmail = normalizeEmail(email);

  if (!nome?.trim()) {
    throw new Error('Informe seu nome.');
  }

  if (!isValidEmail(normalizedEmail)) {
    throw new Error('Informe um e-mail válido.');
  }

  const passwordError = validatePassword(senha);

  if (passwordError) {
    throw new Error(passwordError);
  }

  if (senha !== confirmacaoSenha) {
    throw new Error('A confirmação de senha não confere.');
  }

  const existingUser = await buscarUsuarioPorEmailAsync(normalizedEmail);

  if (existingUser) {
    throw new Error('Já existe uma conta com este e-mail.');
  }

  const senhaSalt = await generateSalt();
  const senhaHash = await hashPassword(senha, senhaSalt);

  const id = await criarUsuarioAsync({
    nome,
    email: normalizedEmail,
    senhaHash,
    senhaSalt,
  });

  return createAndStoreSession({
    id,
    nome: nome.trim(),
    email: normalizedEmail,
  });
}

export async function loginUser({ email, senha }) {
  const normalizedEmail = normalizeEmail(email);

  if (!isValidEmail(normalizedEmail) || !senha) {
    throw new Error('E-mail ou senha inválidos.');
  }

  const user = await buscarUsuarioPorEmailAsync(normalizedEmail);

  if (!user) {
    throw new Error('E-mail ou senha inválidos.');
  }

  const passwordMatches = await verifyPassword(
    senha,
    user.senha_salt,
    user.senha_hash
  );

  if (!passwordMatches) {
    throw new Error('E-mail ou senha inválidos.');
  }

  return createAndStoreSession(user);
}

export async function restoreUserSession() {
  const session = await getSession();

  if (!session?.user?.id || !session?.token) {
    return null;
  }

  const user = await buscarUsuarioPorIdAsync(session.user.id);

  if (!user) {
    await clearSession();
    return null;
  }

  return sanitizeUser(user);
}

export async function logoutUser() {
  await clearSession();
}
