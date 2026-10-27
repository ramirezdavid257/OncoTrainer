import fs from 'node:fs';
import path from 'node:path';
import { getRepoRoot } from '../../prompts/promptLoader';

export class DiskCache {
  private baseDir: string;

  constructor(subDir: string) {
    const root = getRepoRoot();
    this.baseDir = path.resolve(root, 'pipeline/.cache', subDir);
    try {
      fs.mkdirSync(this.baseDir, { recursive: true });
    } catch {
      // Ignorar si no se puede crear
    }
  }

  private getFilePath(key: string): string {
    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '_');
    return path.join(this.baseDir, `${safeKey}.json`);
  }

  get<T>(key: string): T | null {
    const filePath = this.getFilePath(key);
    if (!fs.existsSync(filePath)) return null;
    try {
      return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
    } catch {
      return null;
    }
  }

  set<T>(key: string, data: T): void {
    const filePath = this.getFilePath(key);
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch {
      // Ignorar errores de escritura de caché
    }
  }

  clear(): void {
    try {
      if (fs.existsSync(this.baseDir)) {
        for (const file of fs.readdirSync(this.baseDir)) {
          fs.unlinkSync(path.join(this.baseDir, file));
        }
      }
    } catch {
      // Ignorar
    }
  }
}
