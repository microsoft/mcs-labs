'use strict';

const helpers = require('./files');
const fs = require('node:fs/promises');
const path = require('node:path');
const matter = require('gray-matter');

async function main() {
  if (process.argv.includes('--repack')) {
    const root = path.resolve(__dirname, '..', '..');
    const program = matter(await fs.readFile(path.join(root, '_workshops', 'cowork.md'), 'utf8'));
    for (const { slug } of program.data.labs) {
      const directory = path.join(root, 'labs', slug, 'assets');
      const manifest = JSON.parse(await fs.readFile(path.join(directory, 'manifest.json'), 'utf8'));
      const files = {};
      for (const { file } of manifest.files) {
        if (file.includes('..') || path.isAbsolute(file) || file.includes('\\')) {
          throw new Error(`Invalid pack entry: ${file}`);
        }
        files[file] = await fs.readFile(path.join(directory, ...file.split('/')));
      }
      await helpers.pack(slug, files);
    }
    return;
  }
  for (const track of ['platform-sales', 'hr-legal', 'finance']) {
    await require(`./${track}`)(helpers);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
