import { RateLimiter } from './rateLimiter';
import { DiskCache } from './diskCache';
import { loadPipelineConfig } from '../../config/env';
import { stripHtmlTags } from '../utils/similarity';

export interface CrossrefWork {
  exists: boolean;
  doi: string;
  title?: string;
  journal?: string;
  year?: number;
  error?: string;
}

export interface CrossrefClientOptions {
  contactEmail?: string;
  rateLimiter?: RateLimiter;
  cache?: DiskCache;
  fetchFn?: typeof fetch;
}

export class CrossrefClient {
  private contactEmail: string;
  private rateLimiter: RateLimiter;
  private cache: DiskCache;
  private fetchFn: typeof fetch;

  constructor(options: CrossrefClientOptions = {}) {
    const config = loadPipelineConfig();
    this.contactEmail = options.contactEmail || config.contactEmail || 'dev@oncotrainer.local';
    this.rateLimiter = options.rateLimiter || new RateLimiter(3);
    this.cache = options.cache || new DiskCache('crossref');
    this.fetchFn = options.fetchFn || fetch;
  }

  async getWork(rawDoi: string): Promise<CrossrefWork> {
    const doi = rawDoi.trim();
    if (!doi) {
      return { exists: false, doi, error: 'DOI vacío' };
    }

    // 1. Revisar caché
    const cached = this.cache.get<CrossrefWork>(doi);
    if (cached) {
      return cached;
    }

    // 2. Consulta a la API con reintentos y rate limiter (Polite pool con mailto)
    const url = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;
    let attempts = 0;
    const maxAttempts = 3;

    while (attempts < maxAttempts) {
      attempts++;
      await this.rateLimiter.acquire();

      try {
        const response = await this.fetchFn(url, {
          headers: {
            'User-Agent': `OncoTrainer/1.0 (mailto:${this.contactEmail})`,
            'Mailto': this.contactEmail,
            'Accept': 'application/json'
          }
        });

        if (response.status === 404) {
          const result: CrossrefWork = {
            exists: false,
            doi,
            error: 'DOI inexistente en Crossref (404)'
          };
          this.cache.set(doi, result);
          return result;
        }

        if (response.status === 429 || response.status === 503 || response.status === 504) {
          if (attempts < maxAttempts) {
            await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempts - 1)));
            continue;
          }
          return {
            exists: false,
            doi,
            error: `Error de servidor Crossref (${response.status}) tras ${attempts} intentos`
          };
        }

        if (!response.ok) {
          return {
            exists: false,
            doi,
            error: `Error HTTP ${response.status} en Crossref`
          };
        }

        const data = (await response.json()) as {
          message?: {
            title?: string | string[];
            'container-title'?: string | string[];
            created?: { 'date-parts'?: number[][] };
            published?: { 'date-parts'?: number[][] };
          };
        };

        const msg = data.message;
        const rawTitle = Array.isArray(msg?.title) ? msg.title[0] : (msg?.title || '');
        const journal = Array.isArray(msg?.['container-title'])
          ? msg['container-title'][0]
          : (msg?.['container-title'] || '');
        const year =
          msg?.published?.['date-parts']?.[0]?.[0] ||
          msg?.created?.['date-parts']?.[0]?.[0];

        const work: CrossrefWork = {
          exists: true,
          doi,
          title: stripHtmlTags(String(rawTitle)).trim(),
          journal: stripHtmlTags(String(journal)).trim(),
          year
        };

        this.cache.set(doi, work);
        return work;
      } catch (err) {
        if (attempts >= maxAttempts) {
          return {
            exists: false,
            doi,
            error: `Error de conexión con Crossref: ${err instanceof Error ? err.message : String(err)}`
          };
        }
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempts - 1)));
      }
    }

    return {
      exists: false,
      doi,
      error: 'No se pudo obtener información de Crossref'
    };
  }
}
