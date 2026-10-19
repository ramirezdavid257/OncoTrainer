import es from './es.json';

export type I18nSchema = typeof es;

export function t<T = string>(path: string): T {
  const keys = path.split('.');
  let current: unknown = es;

  for (const key of keys) {
    if (current && typeof current === 'object' && key in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path as unknown as T;
    }
  }

  return current as T;
}

export { es };
