import { readFileSync } from 'node:fs';

const message = readFileSync(process.argv[2], 'utf8');
const header = message.split(/\r?\n/).find(line => line.trim() && !line.startsWith('#'));
const pattern = /^(feat|fix|docs|test|refactor|build|ci|chore|perf|style)(\([a-z0-9]+(?:-[a-z0-9]+)*\))?!?: \S.*$/;

if (!header || header.length > 100 || !pattern.test(header)) {
  console.error('Use type(scope): description, for example docs: update architecture.');
  process.exitCode = 1;
}
