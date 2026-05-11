export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
}

export function validatePassword(password) {
  const value = String(password || '');

  if (value.length < 8) {
    return 'A senha deve ter pelo menos 8 caracteres.';
  }

  if (!/[A-Za-zÀ-ÿ]/.test(value) || !/[0-9]/.test(value)) {
    return 'A senha deve misturar letras e números.';
  }

  return null;
}

export function validateGame({ nome, plataforma, genero, nota, sobre }) {
  if (!nome?.trim() || !plataforma?.trim() || !genero?.trim() || !nota?.trim() || !sobre?.trim()) {
    return 'Preencha todos os campos.';
  }

  const notaNumerica = Number(nota.replace(',', '.'));

  if (Number.isNaN(notaNumerica) || notaNumerica < 0 || notaNumerica > 10) {
    return 'A nota deve ser um número entre 0 e 10.';
  }

  return null;
}
