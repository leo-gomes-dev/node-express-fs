import fs from 'node:fs/promises';
import path from 'node:path';

async function writeFile() {
  try {
    const pathFolder = path.resolve('./', 'write.txt');
    const content = 'Hello World With Fs of the NODEJS.';

    await fs.writeFile(pathFolder, content, 'utf-8');
  } catch (error) {
    console.log('Error ao ler arquivos:', error.message);
  }
}

writeFile();