import fs from 'node:fs/promises';
import path from 'path';

async function listarArquivos() {
  try {
    const pathFolder = path.resolve('./');

    const files = await fs.readdir(pathFolder);

    console.log('Arquivos encontrados', files);
  } catch (error) {
    console.error('Error ao ler diretorio:', error.message);
  }
}

listarArquivos();
