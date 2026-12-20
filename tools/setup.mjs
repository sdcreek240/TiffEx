import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const service = join(root, 'services', 'market-data-ingestor');
const tools = join(root, '.tools');
const destination = join(tools, 'vcpkg');
const manifest = JSON.parse(readFileSync(join(service, 'vcpkg.json'), 'utf8'));
const revision = manifest['builtin-baseline'];

function run(command, args, cwd = root) {
  execFileSync(command, args, { cwd, stdio: 'inherit' });
}

function output(command, args, cwd = root) {
  return execFileSync(command, args, { cwd, encoding: 'utf8' }).trim();
}

try {
  if (!/^[0-9a-f]{40}$/.test(revision)) {
    throw new Error('The vcpkg baseline must be a full Git commit SHA.');
  }
  for (const tool of ['git', 'cmake', 'ctest']) {
    const version = output(tool, ['--version']);
    console.log(version.split('\n')[0]);
  }
  if (process.platform === 'win32') {
    run('cmd.exe', ['/d', '/c', 'pnpm', 'install', '--frozen-lockfile']);
  } else {
    run('pnpm', ['install', '--frozen-lockfile']);
  }
  mkdirSync(tools, { recursive: true });

  if (!existsSync(destination)) {
    const temporary = mkdtempSync(join(tools, 'vcpkg-tmp-'));
    try {
      run('git', ['init', '--quiet'], temporary);
      run('git', ['remote', 'add', 'origin', 'https://github.com/microsoft/vcpkg.git'], temporary);
      run('git', ['fetch', 'origin', revision], temporary);
      run('git', ['checkout', '--detach', 'FETCH_HEAD'], temporary);
      renameSync(temporary, destination);
    } catch (error) {
      rmSync(temporary, { recursive: true, force: true });
      throw error;
    }
  }

  if (output('git', ['rev-parse', '--is-shallow-repository'], destination) !== 'false') {
    throw new Error('vcpkg needs full Git history for versioned dependencies.');
  }
  const actual = output('git', ['rev-parse', 'HEAD'], destination);
  if (actual !== revision) {
    throw new Error('Existing .tools/vcpkg has a different revision. Review it before replacing it.');
  }

  const executable = join(destination, process.platform === 'win32' ? 'vcpkg.exe' : 'vcpkg');
  if (!existsSync(executable)) {
    if (process.platform === 'win32') {
      run('cmd.exe', ['/d', '/c', 'bootstrap-vcpkg.bat'], destination);
    } else {
      run('sh', ['./bootstrap-vcpkg.sh'], destination);
    }
  }
  if (!existsSync(executable)) throw new Error('vcpkg bootstrap did not produce the executable.');

  run('cmake', ['--preset', 'dev'], service);
  run('cmake', ['--build', '--preset', 'dev'], service);
  run('ctest', ['--preset', 'dev'], service);
  console.log('Setup complete. Run pnpm run dev to launch the starter.');
} catch (error) {
  console.error('Setup failed:', error.message);
  console.error('Check the prerequisites and the command output above, then retry.');
  process.exitCode = 1;
}
