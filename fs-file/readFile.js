import fs from 'node:fs/promises';
import path from 'node:path';

async function readFile() {
  try {
    const pathFile = path.resolve('./', 'write.txt');

    const fileContent = await fs.readFile(pathFile, 'utf8');

    console.log('Dados do arquivo: ', fileContent);
  } catch (error) {
    console.error('Error ao ler arquivo:', error.message);
  }
}

readFile();
