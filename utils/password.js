import * as Crypto from 'expo-crypto';

/**
 * Observação didática:
 * - Esta implementação é aceitável para um exemplo local/offline.
 * - Em produção, prefira autenticação em servidor com Argon2, bcrypt ou PBKDF2,
 *   políticas de sessão, recuperação de senha e proteção contra ataques automatizados.
 */
const HASH_ITERATIONS = 2500;

function bytesToHex(bytes) {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export async function generateSalt() {
  const bytes = await Crypto.getRandomBytesAsync(16);
  return bytesToHex(bytes);
}

export async function generateSessionToken() {
  const bytes = await Crypto.getRandomBytesAsync(32);
  return bytesToHex(bytes);
}

export async function hashPassword(password, salt) {
  let hash = `${salt}:${password}`;

  for (let i = 0; i < HASH_ITERATIONS; i += 1) {
    hash = await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      hash
    );
  }

  return hash;
}

function timingSafeEqual(a, b) {
  const first = String(a || '');
  const second = String(b || '');

  let difference = first.length ^ second.length;
  const maxLength = Math.max(first.length, second.length);

  for (let i = 0; i < maxLength; i += 1) {
    difference |= (first.charCodeAt(i) || 0) ^ (second.charCodeAt(i) || 0);
  }

  return difference === 0;
}

export async function verifyPassword(password, salt, expectedHash) {
  const candidateHash = await hashPassword(password, salt);
  return timingSafeEqual(candidateHash, expectedHash);
}
