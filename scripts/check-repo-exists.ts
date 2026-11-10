import { execSync } from 'node:child_process';

try {
  execSync('git remote add origin https://github.com/ramirezdavid257/OncoApp.git', { encoding: 'utf8' });
} catch(e) {}

try {
  execSync('git fetch origin', { encoding: 'utf8' });
  console.log('Fetch succeeded!');
  const remoteCommit = execSync('git rev-parse origin/main', { encoding: 'utf8' }).trim();
  console.log('origin/main commit:', remoteCommit);
  try {
    const base = execSync('git merge-base main origin/main', { encoding: 'utf8' }).trim();
    console.log('Common merge-base:', base);
  } catch (e) {
    console.log('DIVERGES COMPLETELY: No common ancestor (unrelated histories)');
  }
} catch (e: any) {
  console.log('Fetch error:', e.message);
}
