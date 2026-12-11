import fs from 'node:fs/promises';
import path from 'node:path';

async function addContent() {
  try {
    const pathFile = path.resolve('./', 'write.txt');
    const contentFile = '\nLinha adicionada com sucesso!';

    const appendFile = await fs.appendFile(pathFile, contentFile, 'utf-8');

    console.log('Linha adicionada com sucesso!');
  } catch (error) {
    console.error('Error ao ler arquivos: ', error.message);
  }
}

addContent();
