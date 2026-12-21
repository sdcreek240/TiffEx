import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
import { TextDecoder } from 'node:util';

const staged = process.argv.includes('--staged');
const args = staged
  ? ['diff', '--cached', '--name-only', '--no-renames', '--diff-filter=ACM', '-z']
  : ['ls-files', '-z'];
const files = execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  .split('\0').filter(Boolean);
const extensions = new Set([
  '.md', '.cpp', '.hpp', '.h', '.c', '.json', '.yaml', '.yml',
  '.mjs', '.js', '.py', '.txt', '.toml', '.cmake'
]);
const specialFiles = new Set([
  '.githooks/pre-commit', '.githooks/commit-msg', '.editorconfig',
  '.gitattributes', '.gitignore', '.dockerignore', 'CMakeLists.txt'
]);
const decoder = new TextDecoder('utf-8', { fatal: true });
let failures = 0;

for (const file of files) {
  if (file.startsWith('sources/')) continue;
  const extension = extname(file).toLowerCase();
  if (!extensions.has(extension) && !specialFiles.has(file) && !file.endsWith('/CMakeLists.txt') && !file.endsWith('/Dockerfile')) continue;
  const bytes = staged
    ? execFileSync('git', ['show', ':' + file], { maxBuffer: 64 * 1024 * 1024 })
    : readFileSync(file);
  const problems = [];
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    problems.push('UTF-8 BOM is not allowed');
  }
  let text;
  try {
    text = decoder.decode(bytes);
  } catch {
    problems.push('Invalid UTF-8');
  }
  if (text !== undefined) {
    if (text.includes('\r')) problems.push('Use LF line endings');
    if (text.length && !text.endsWith('\n')) problems.push('Missing final newline');
    if (extension !== '.md' && /[ \t]+$/m.test(text)) problems.push('Trailing whitespace');
  }
  if (problems.length) {
    console.error(file + ': ' + problems.join('; '));
    failures++;
  }
}
if (failures) process.exitCode = 1;
else console.log('Text formatting checks passed.');
