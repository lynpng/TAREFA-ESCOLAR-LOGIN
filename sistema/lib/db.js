import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.resolve(process.cwd(), 'sistema.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao abrir banco de dados:', err);
  } else {
    console.log('Banco de dados SQLite conectado');
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.run('CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY, gmail TEXT UNIQUE, senha TEXT)');
  
  // Verifica se já existe o usuário de teste
  db.get('SELECT * FROM usuarios WHERE gmail = ?', ['usuario@gmail.com'], (err, row) => {
    if (!row) {
      db.run('INSERT INTO usuarios (gmail, senha) VALUES (?, ?)', ['usuario@gmail.com', '1234']);
      console.log('Usuário de teste criado: usuario@gmail.com / 1234');
    }
  });
}

export default db;
