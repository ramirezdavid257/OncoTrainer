/**
 * Elimina etiquetas HTML y decodifica entidades comunes en títulos y textos.
 */
export function stripHtmlTags(text: string): string {
  if (!text) return '';
  return text
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

/**
 * Normaliza una cadena para comparación:
 * - Remueve etiquetas HTML
 * - Convierte a minúsculas
 * - Remueve acentos y diacríticos
 * - Remueve signos de puntuación
 * - Colapsa espacios en blanco
 */
export function normalizeText(text: string): string {
  if (!text) return '';
  return stripHtmlTags(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Quitar tildes
    .replace(/[^\w\s]/g, ' ')       // Quitar puntuación
    .replace(/\s+/g, ' ')           // Colapsar espacios
    .trim();
}

/**
 * Calcula la similitud de Dice (bigramas de caracteres) entre dos cadenas normalizadas.
 * Rango retornado: 0.0 (totalmente diferente) a 1.0 (idénticas).
 */
export function diceCoefficient(a: string, b: string): number {
  const s1 = normalizeText(a);
  const s2 = normalizeText(b);

  if (s1 === s2) return 1.0;
  if (s1.length < 2 || s2.length < 2) return 0.0;

  const getBigrams = (str: string): Map<string, number> => {
    const bigrams = new Map<string, number>();
    for (let i = 0; i < str.length - 1; i++) {
      const bg = str.slice(i, i + 2);
      bigrams.set(bg, (bigrams.get(bg) || 0) + 1);
    }
    return bigrams;
  };

  const b1 = getBigrams(s1);
  const b2 = getBigrams(s2);

  let intersection = 0;
  for (const [bg, count1] of b1.entries()) {
    const count2 = b2.get(bg);
    if (count2) {
      intersection += Math.min(count1, count2);
    }
  }

  const total = (s1.length - 1) + (s2.length - 1);
  return (2 * intersection) / total;
}

/**
 * Calcula la similitud de palabras (Token Sort / Jaccard):
 * Divide en palabras ordenadas alfabéticamente y calcula el coeficiente Jaccard.
 */
export function tokenSortSimilarity(a: string, b: string): number {
  const normA = normalizeText(a);
  const normB = normalizeText(b);

  if (normA === normB) return 1.0;
  if (!normA || !normB) return 0.0;

  const wordsA = new Set(normA.split(' '));
  const wordsB = new Set(normB.split(' '));

  let intersection = 0;
  for (const w of wordsA) {
    if (wordsB.has(w)) intersection++;
  }

  const union = new Set([...wordsA, ...wordsB]).size;
  return union === 0 ? 0.0 : intersection / union;
}

/**
 * Similitud combinada (promedio ponderado o máximo representativo)
 */
export function calculateStringSimilarity(a: string, b: string): number {
  const normA = normalizeText(a);
  const normB = normalizeText(b);
  if (normA === normB) return 1.0;

  const dice = diceCoefficient(a, b);
  const token = tokenSortSimilarity(a, b);

  // Si una cadena contiene a la otra de forma sustancial
  if (normA.includes(normB) || normB.includes(normA)) {
    const lenRatio = Math.min(normA.length, normB.length) / Math.max(normA.length, normB.length);
    return Math.max(dice, token, lenRatio);
  }

  return Math.max(dice, token);
}
