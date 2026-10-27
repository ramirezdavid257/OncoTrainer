import { describe, it, expect } from 'vitest';
import { CrossrefClient } from '../src/verify/clients/crossrefClient';
import { PubMedClient } from '../src/verify/clients/pubmedClient';

describe('F3.3 - Integración real mínima contra Crossref y PubMed', () => {
  const KATHERINE_DOI = '10.1056/NEJMoa1814017';

  it('consulta Crossref y recupera el título del ensayo KATHERINE', async () => {
    const client = new CrossrefClient();
    const work = await client.getWork(KATHERINE_DOI);

    expect(work.exists).toBe(true);
    expect(work.doi).toBe(KATHERINE_DOI);
    expect(work.title).toBeDefined();
    // Título de KATHERINE en NEJM: "Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer"
    expect(work.title?.toLowerCase()).toContain('trastuzumab emtansine');
    expect(work.title?.toLowerCase()).toContain('residual');
  }, 15000);

  it('consulta PubMed y recupera PMID y abstract del ensayo KATHERINE', async () => {
    const client = new PubMedClient();
    const article = await client.getArticleByDoi(KATHERINE_DOI);

    expect(article.found).toBe(true);
    expect(article.pmid).toBeDefined();
    expect(article.abstract).toBeDefined();
    // El abstract de KATHERINE menciona trastuzumab emtansine y cifras del ensayo
    expect(article.abstract?.toLowerCase()).toContain('trastuzumab emtansine');
    expect(article.abstract?.length).toBeGreaterThan(200);
  }, 15000);
});
