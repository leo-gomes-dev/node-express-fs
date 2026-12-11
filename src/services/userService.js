import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const caminhoDb = path.resolve('./src/database/db.json');

export const userService = {
  // Lê o arquivo JSON do disco
  async lerBanco() {
    const dados = await fs.readFile(caminhoDb, 'utf8');
    return JSON.parse(dados);
  },

  // Salva as alterações no arquivo JSON do disco
  async salvarBanco(dados) {
    await fs.writeFile(caminhoDb, JSON.stringify(dados), 'utf8');
  },

  async findByEmail(email) {
    const db = await this.lerBanco();
    return db.users.find((user) => user.email === email);
  },

  async create({ email, password }) {
    const db = await this.lerBanco();
    const userExists = db.users.find((user) => user.email === email);

    if (userExists) {
      throw new Error('Usuario ja existe!');
    }

    const newUser = {
      id: crypto.randomUUID(),
      email,
      password,
    };

    db.users.push(newUser);

    // Grava no arquivo físico db.json
    await this.salvarBanco(db);

    return {
      id: newUser.id,
      email: newUser.email,
    };
  },
};
