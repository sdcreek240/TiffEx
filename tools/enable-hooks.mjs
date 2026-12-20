import { execFileSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ci = process.env.CI;
if (ci && ci !== 'false' && ci !== '0') {
  console.log('CI detected. Skipping local hook activation.');
  process.exit(0);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
try {
  const top = execFileSync('git', ['rev-parse', '--show-toplevel'], {
    cwd: root,
    encoding: 'utf8'
  }).trim();
  if (realpathSync(top) !== realpathSync(root)) {
    throw new Error('The project root must be the Git working tree root.');
  }
  let existing = '';
  try {
    existing = execFileSync('git', ['config', '--local', '--get', 'core.hooksPath'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
  } catch {
    // No local hooks path is configured.
  }
  if (existing && existing !== '.githooks') {
    throw new Error('A different local hooks path is already configured: ' + existing);
  }
  execFileSync('git', ['config', '--local', 'core.hooksPath', '.githooks'], {
    cwd: root,
    stdio: 'inherit'
  });
  console.log('Tiffex local hooks enabled.');
} catch (error) {
  console.error('Hook setup failed:', error.message);
  process.exitCode = 1;
}
