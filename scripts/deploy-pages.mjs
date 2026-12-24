import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';

const root = process.cwd();
const repository = 'https://github.com/Sushrut-AFK/tmmav.git';
const env = { ...process.env, NEXT_PUBLIC_BASE_PATH: '/tmmav', GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'Never' };
function run(command, args, cwd = root, capture = false) {
  const result = spawnSync(command, args, { cwd, env, encoding: 'utf8', stdio: capture ? 'pipe' : 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed${capture ? ': ' + result.stderr : ''}`);
  return result.stdout?.trim() || '';
}

run(process.execPath, ['node_modules/next/dist/bin/next', 'build']);
const temp = mkdtempSync(join(root, '.pages-publish-'));
// Only remove files inside the unique publishing checkout created by this run.
function safeRemove(target) {
  const resolved = resolve(target);
  if (dirname(resolve(temp)) !== root || !resolve(temp).startsWith(join(root, '.pages-publish-')) || (resolved !== temp && !resolved.startsWith(temp + sep))) {
    throw new Error('Unexpected publishing cleanup path');
  }
  rmSync(resolved, { recursive: true, force: true });
}
try {
  run('git', ['init', '--initial-branch=gh-pages'], temp);
  run('git', ['remote', 'add', 'origin', repository], temp);
  const branch = run('git', ['ls-remote', '--heads', 'origin', 'gh-pages'], temp, true);
  if (branch) {
    run('git', ['fetch', '--depth=1', 'origin', 'gh-pages'], temp);
    run('git', ['reset', '--hard', 'FETCH_HEAD'], temp);
  }
  for (const name of readdirSync(temp)) if (name !== '.git') safeRemove(join(temp, name));
  for (const key of ['user.name', 'user.email']) {
    const value = run('git', ['config', key], root, true);
    run('git', ['config', key, value], temp);
  }
  if (!existsSync(join(root, 'out', 'index.html'))) throw new Error('Static export is missing');
  cpSync(join(root, 'out'), temp, { recursive: true });
  writeFileSync(join(temp, '.nojekyll'), '');
  run('git', ['add', '--all'], temp);
  const changed = run('git', ['status', '--porcelain'], temp, true);
  if (changed) {
    run('git', ['commit', '-m', 'Publish Team Maverick website'], temp);
    run('git', ['push', 'origin', 'HEAD:gh-pages'], temp);
  }
  console.log('Published build: https://sushrut-afk.github.io/tmmav/');
} finally {
  safeRemove(temp);
}
