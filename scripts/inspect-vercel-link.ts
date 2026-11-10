import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const authPath = path.join(process.env.APPDATA || '', 'com.vercel.cli/Data/auth.json');
const auth = JSON.parse(fs.readFileSync(authPath, 'utf8'));
const token = auth.token;
const projectConfig = JSON.parse(fs.readFileSync('.vercel/project.json', 'utf8'));

try {
  const out = execSync(`curl.exe -4 -s -m 5 -H "Authorization: Bearer ${token}" "https://api.vercel.com/v9/projects/${projectConfig.projectId}?teamId=${projectConfig.orgId}"`, { encoding: 'utf8' });
  const json = JSON.parse(out);
  console.log('Project Name:', json.name);
  console.log('Link:', json.link);
} catch(e: any) {
  console.log('Error:', e.message);
}
