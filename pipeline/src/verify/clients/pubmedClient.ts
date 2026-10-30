import { RateLimiter } from './rateLimiter';
import { DiskCache } from './diskCache';
import { loadPipelineConfig } from '../../config/env';

export interface PubMedArticle {
  found: boolean;
  doi: string;
  pmid?: string;
  title?: string;
  abstract?: string;
  error?: string;
}

export interface PubMedClientOptions {
  contactEmail?: string;
  apiKey?: string;
  rateLimiter?: RateLimiter;
  cache?: DiskCache;
  fetchFn?: typeof fetch;
}

export class PubMedClient {
  private contactEmail: string;
  private apiKey: string;
  private rateLimiter: RateLimiter;
  private cache: DiskCache;
  private fetchFn: typeof fetch;

  constructor(options: PubMedClientOptions = {}) {
    const config = loadPipelineConfig();
    this.contactEmail = options.contactEmail || config.contactEmail || 'dev@oncotrainer.local';
    this.apiKey = options.apiKey || config.ncbiApiKey || '';
    // Límite de NCBI: 3 req/s sin clave, hasta 10 req/s con clave
    this.rateLimiter = options.rateLimiter || new RateLimiter(this.apiKey ? 10 : 3);
    this.cache = options.cache || new DiskCache('pubmed');
    this.fetchFn = options.fetchFn || fetch;
  }

  async getArticleByDoi(rawDoi: string): Promise<PubMedArticle> {
    const doi = rawDoi.trim();
    if (!doi) {
      return { found: false, doi, error: 'DOI vacío' };
    }

    // 1. Revisar caché
    const cached = this.cache.get<PubMedArticle>(doi);
    if (cached) {
      return cached;
    }

    const apiKeyParam = this.apiKey ? `&api_key=${encodeURIComponent(this.apiKey)}` : '';

    // 2. Paso 1: Buscar PMID con esearch
    const searchUrl =
      `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=` +
      `${encodeURIComponent(doi)}[doi]&retmode=json&tool=OncoTrainer&email=${encodeURIComponent(this.contactEmail)}${apiKeyParam}`;

    let pmid: string | null = null;
    let attempts = 0;
    const maxAttempts = 3;

    while (attempts < maxAttempts) {
      attempts++;
      await this.rateLimiter.acquire();

      try {
        const response = await this.fetchFn(searchUrl);
        if (response.status === 429 || response.status === 503 || response.status === 504) {
          if (attempts < maxAttempts) {
            await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempts - 1)));
            continue;
          }
          return { found: false, doi, error: `NCBI rate limit o error servidor (${response.status})` };
        }

        if (!response.ok) {
          return { found: false, doi, error: `Error HTTP ${response.status} en NCBI esearch` };
        }

        const data = (await response.json()) as {
          esearchresult?: {
            idlist?: string[];
          };
        };

        const ids = data.esearchresult?.idlist;
        if (ids && ids.length > 0) {
          pmid = ids[0];
        }
        break;
      } catch (err) {
        if (attempts >= maxAttempts) {
          return {
            found: false,
            doi,
            error: `Error de conexión con NCBI esearch: ${err instanceof Error ? err.message : String(err)}`
          };
        }
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempts - 1)));
      }
    }

    if (!pmid) {
      const result: PubMedArticle = {
        found: false,
        doi,
        error: 'No se encontró registro en PubMed para este DOI'
      };
      this.cache.set(doi, result);
      return result;
    }

    // 3. Paso 2: Obtener XML y Abstract con efetch
    const fetchUrl =
      `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${pmid}` +
      `&retmode=xml&tool=OncoTrainer&email=${encodeURIComponent(this.contactEmail)}${apiKeyParam}`;

    attempts = 0;
    while (attempts < maxAttempts) {
      attempts++;
      await this.rateLimiter.acquire();

      try {
        const response = await this.fetchFn(fetchUrl);
        if (response.status === 429 || response.status === 503 || response.status === 504) {
          if (attempts < maxAttempts) {
            await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempts - 1)));
            continue;
          }
          return { found: false, doi, pmid, error: `NCBI efetch error (${response.status})` };
        }

        if (!response.ok) {
          return { found: false, doi, pmid, error: `Error HTTP ${response.status} en NCBI efetch` };
        }

        const xmlText = await response.text();

        // Extraer título
        const titleMatch = xmlText.match(/<ArticleTitle[^>]*>([\s\S]*?)<\/ArticleTitle>/i);
        const title = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : undefined;

        // Extraer abstract (puede tener múltiples partes estructuradas)
        const abstractRegex = /<AbstractText(?:\s+[^>]*)?>([\s\S]*?)<\/AbstractText>/gi;
        const abstractParts: string[] = [];
        let match: RegExpExecArray | null;

        while ((match = abstractRegex.exec(xmlText)) !== null) {
          const cleanPart = match[1]
            .replace(/<[^>]+>/g, '')
            .replace(/&#xb7;|&middot;|·/gi, '.')
            .trim();
          if (cleanPart) abstractParts.push(cleanPart);
        }

        const abstract = abstractParts.length > 0 ? abstractParts.join('\n\n') : undefined;

        const result: PubMedArticle = {
          found: true,
          doi,
          pmid,
          title,
          abstract
        };

        this.cache.set(doi, result);
        return result;
      } catch (err) {
        if (attempts >= maxAttempts) {
          return {
            found: false,
            doi,
            pmid,
            error: `Error de conexión con NCBI efetch: ${err instanceof Error ? err.message : String(err)}`
          };
        }
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempts - 1)));
      }
    }

    return {
      found: false,
      doi,
      pmid,
      error: 'No se pudo obtener el abstract desde PubMed'
    };
  }
}
