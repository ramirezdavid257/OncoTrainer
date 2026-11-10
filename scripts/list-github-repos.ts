import { execSync } from 'node:child_process';

const credOut = execSync('git credential fill', {
  input: 'protocol=https\nhost=github.com\n',
  encoding: 'utf8'
});

let token = '';
for (const line of credOut.split('\n')) {
  if (line.startsWith('password=')) {
    token = line.substring('password='.length).trim();
  }
}

const commitOut = execSync(`curl.exe -s -H "Authorization: Bearer ${token}" -H "User-Agent: GitApp" "https://api.github.com/repos/ramirezdavid257/OncoApp/commits/0731809882880f1b627f779c38e4524f4c18e972"`, {
  encoding: 'utf8'
});
const commit = JSON.parse(commitOut);
console.log('OncoApp commit:', commit.commit?.message);
console.log('Author:', commit.commit?.author);
