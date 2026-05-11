import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('ControleJogos.db');

function rowsToArray(rows) {
  return rows?._array || [];
}

export function executeSql(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.transaction(
      (tx) => {
        tx.executeSql(
          sql,
          params,
          (_, result) => resolve(result),
          (_, error) => {
            reject(error);
            return true;
          }
        );
      },
      (error) => reject(error)
    );
  });
}

async function ensureColumn(tableName, columnName, definition) {
  const result = await executeSql(`PRAGMA table_info(${tableName});`);
  const columns = rowsToArray(result.rows);
  const exists = columns.some((column) => column.name === columnName);

  if (!exists) {
    await executeSql(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition};`);
  }
}

export async function initDatabase() {
  await executeSql('PRAGMA foreign_keys = ON;');

  await executeSql(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      senha_hash TEXT NOT NULL,
      senha_salt TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  await executeSql(`
    CREATE TABLE IF NOT EXISTS jogos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER,
      nome TEXT NOT NULL,
      plataforma TEXT NOT NULL,
      genero TEXT NOT NULL,
      nota REAL NOT NULL,
      sobre TEXT NOT NULL,
      created_at TEXT,
      updated_at TEXT
    );
  `);

  await ensureColumn('jogos', 'usuario_id', 'INTEGER');
  await ensureColumn('jogos', 'created_at', 'TEXT');
  await ensureColumn('jogos', 'updated_at', 'TEXT');

  await executeSql('CREATE INDEX IF NOT EXISTS idx_usuarios_email ON usuarios(email);');
  await executeSql('CREATE INDEX IF NOT EXISTS idx_jogos_usuario_id ON jogos(usuario_id);');
  await executeSql('CREATE INDEX IF NOT EXISTS idx_jogos_nome ON jogos(nome);');
}

/* =========================
 * Usuários
 * ========================= */

export async function criarUsuarioAsync({ nome, email, senhaHash, senhaSalt }) {
  const now = new Date().toISOString();

  const result = await executeSql(
    `
      INSERT INTO usuarios (nome, email, senha_hash, senha_salt, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?);
    `,
    [nome.trim(), email.trim().toLowerCase(), senhaHash, senhaSalt, now, now]
  );

  return result.insertId;
}

export async function buscarUsuarioPorEmailAsync(email) {
  const result = await executeSql(
    'SELECT * FROM usuarios WHERE email = ? LIMIT 1;',
    [email.trim().toLowerCase()]
  );

  return rowsToArray(result.rows)[0] || null;
}

export async function buscarUsuarioPorIdAsync(id) {
  const result = await executeSql(
    'SELECT id, nome, email, created_at, updated_at FROM usuarios WHERE id = ? LIMIT 1;',
    [id]
  );

  return rowsToArray(result.rows)[0] || null;
}

/* =========================
 * Jogos - API moderna com Promise
 * ========================= */

export async function adicionarJogoAsync({ usuarioId, nome, plataforma, genero, nota, sobre }) {
  const now = new Date().toISOString();

  const result = await executeSql(
    `
      INSERT INTO jogos (usuario_id, nome, plataforma, genero, nota, sobre, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    `,
    [
      usuarioId,
      nome.trim(),
      plataforma.trim(),
      genero.trim(),
      Number(nota),
      sobre.trim(),
      now,
      now,
    ]
  );

  return result.insertId;
}

export async function listarJogosAsync(usuarioId) {
  const result = await executeSql(
    `
      SELECT *
      FROM jogos
      WHERE usuario_id = ?
      ORDER BY nome COLLATE NOCASE ASC;
    `,
    [usuarioId]
  );

  return rowsToArray(result.rows);
}

export async function pesquisarJogosPorNomeAsync(usuarioId, termo) {
  const result = await executeSql(
    `
      SELECT *
      FROM jogos
      WHERE usuario_id = ?
        AND nome LIKE ?
      ORDER BY nome COLLATE NOCASE ASC;
    `,
    [usuarioId, `%${termo.trim()}%`]
  );

  return rowsToArray(result.rows);
}

export async function encontrarJogoPorNomeAsync(usuarioId, nome) {
  const result = await executeSql(
    `
      SELECT *
      FROM jogos
      WHERE usuario_id = ?
        AND nome = ?
      LIMIT 1;
    `,
    [usuarioId, nome.trim()]
  );

  return rowsToArray(result.rows)[0] || null;
}

export async function alterarJogoAsync(id, usuarioId, { nome, plataforma, genero, nota, sobre }) {
  const now = new Date().toISOString();

  const result = await executeSql(
    `
      UPDATE jogos
      SET nome = ?,
          plataforma = ?,
          genero = ?,
          nota = ?,
          sobre = ?,
          updated_at = ?
      WHERE id = ?
        AND usuario_id = ?;
    `,
    [
      nome.trim(),
      plataforma.trim(),
      genero.trim(),
      Number(nota),
      sobre.trim(),
      now,
      id,
      usuarioId,
    ]
  );

  return result.rowsAffected;
}

export async function excluirJogoAsync(id, usuarioId) {
  const result = await executeSql(
    `
      DELETE FROM jogos
      WHERE id = ?
        AND usuario_id = ?;
    `,
    [id, usuarioId]
  );

  return result.rowsAffected;
}

/* =========================
 * Compatibilidade com seu código antigo
 * ========================= */

export const adicionarJogo = (nome, plataforma, genero, nota, sobre, callback, usuarioId = null) => {
  adicionarJogoAsync({ usuarioId, nome, plataforma, genero, nota, sobre })
    .then((id) => callback?.(id))
    .catch((error) => {
      console.error('Erro ao adicionar jogo:', error);
      callback?.(null);
    });
};

export const listarJogos = (callback, usuarioId = null) => {
  const action = usuarioId
    ? listarJogosAsync(usuarioId)
    : executeSql('SELECT * FROM jogos ORDER BY nome COLLATE NOCASE ASC;').then((result) => rowsToArray(result.rows));

  action
    .then((jogos) => callback?.(jogos))
    .catch((error) => {
      console.error('Erro ao listar jogos:', error);
      callback?.([]);
    });
};

export const encontrarJogoPorNome = (nome, callback, usuarioId = null) => {
  const action = usuarioId
    ? encontrarJogoPorNomeAsync(usuarioId, nome)
    : executeSql('SELECT * FROM jogos WHERE nome = ? LIMIT 1;', [nome]).then((result) => rowsToArray(result.rows)[0] || null);

  action
    .then((jogo) => callback?.(jogo))
    .catch((error) => {
      console.error('Erro ao encontrar jogo:', error);
      callback?.(null);
    });
};

export const alterarJogo = (id, nome, plataforma, genero, nota, sobre, callback, usuarioId = null) => {
  const action = usuarioId
    ? alterarJogoAsync(id, usuarioId, { nome, plataforma, genero, nota, sobre })
    : executeSql(
        'UPDATE jogos SET nome = ?, plataforma = ?, genero = ?, nota = ?, sobre = ?, updated_at = ? WHERE id = ?;',
        [nome, plataforma, genero, Number(nota), sobre, new Date().toISOString(), id]
      ).then((result) => result.rowsAffected);

  action
    .then((rowsAffected) => callback?.(rowsAffected))
    .catch((error) => {
      console.error('Erro ao alterar jogo:', error);
      callback?.(0);
    });
};

export const excluirJogo = (id, callback, usuarioId = null) => {
  const action = usuarioId
    ? excluirJogoAsync(id, usuarioId)
    : executeSql('DELETE FROM jogos WHERE id = ?;', [id]).then((result) => result.rowsAffected);

  action
    .then((rowsAffected) => callback?.(rowsAffected))
    .catch((error) => {
      console.error('Erro ao excluir jogo:', error);
      callback?.(0);
    });
};
