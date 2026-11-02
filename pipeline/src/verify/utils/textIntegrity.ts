/**
 * Utilidad de verificación de integridad textual para OncoTrainer.
 * Detecta frases mutiladas, cifras borradas a medias, paréntesis rotos y viñetas deformadas.
 */

export interface TextIntegrityRule {
  name: string;
  pattern: RegExp;
  description: string;
  /** Función opcional para validar si la coincidencia es una excepción legítima (lista blanca) */
  isWhitelisted?: (matchText: string, fullText: string, matchIndex: number) => boolean;
}

/**
 * Lista blanca documentada para construcciones sintácticas legítimas:
 * 1. Puntos suspensivos en títulos truncados ("el ...", "de ...").
 * 2. Letras de incisos o enumeraciones ("a)", "(a)", "opción a)").
 * 3. Frases preposicionales válidas ("en el que", "de la", "de los").
 * 4. Citas bibliográficas ("et al.").
 */
function isPrepositionPunctuationWhitelisted(matchText: string, fullText: string, matchIndex: number): boolean {
  // Puntos suspensivos (título truncado)
  const after = fullText.slice(matchIndex + matchText.length - 1, matchIndex + matchText.length + 5);
  if (/^\.{2,}/.test(after) || /^\s*\.{3}/.test(after)) {
    return true;
  }
  // Letras de opción o incisos: a) o (a)
  const trimmed = matchText.trim();
  if (/^a\s*\)$/i.test(trimmed)) {
    const before = fullText.slice(Math.max(0, matchIndex - 15), matchIndex);
    if (/opci[oó]n\s*$/i.test(before) || /^\s*$/.test(before) || /\(\s*$/.test(before)) {
      return true;
    }
  }
  return false;
}

function isDoublePrepositionWhitelisted(matchText: string, fullText: string, matchIndex: number): boolean {
  const context = fullText.slice(Math.max(0, matchIndex - 10), Math.min(fullText.length, matchIndex + matchText.length + 15));
  // "en el que" es una construcción gramatical válida
  if (/\ben el que\b/i.test(context)) {
    return true;
  }
  // "de la" es una preposición + artículo legítima
  if (/\bde la\b/i.test(context)) {
    return true;
  }
  return false;
}

export const TEXT_INTEGRITY_PATTERNS: TextIntegrityRule[] = [
  // 1. Patrones específicos de mutilación conocidos
  { name: 'empty_parens', pattern: /\(\s*\)/, description: 'paréntesis vacíos "( )"' },
  { name: 'vs_semicolon', pattern: /\bvs\s*;/i, description: '"vs ;"' },
  { name: 'double_semicolon', pattern: /;\s*;/, description: '"; ;"' },
  { name: 'semicolon_p_close', pattern: /;\s*p\s*\)/i, description: '"; p )"' },
  { name: 'open_paren_semicolon', pattern: /\(\s*;/, description: '"( ;"' },
  { name: 'del_semicolon', pattern: /\bdel\s*;/i, description: '"del ;"' },
  { name: 'diferencia_semicolon', pattern: /\bdiferencia\s*;/i, description: '"diferencia ;"' },
  { name: 'la_meses', pattern: /\bla\s+meses\b/i, description: '"la meses"' },
  { name: 'pct_vs_close_paren', pattern: /%\s*vs\s*\)/i, description: '"% vs )"' },
  { name: 'double_equal_p', pattern: /\bp\s*=\s*=\s*/i, description: '"p = ="' },
  { name: 'vs_close_paren', pattern: /\bvs\s*\)/i, description: '"vs )"' },
  { name: 'semicolon_close_paren', pattern: /;\s*\)/, description: '"; )"' },
  { name: 'p_close_paren', pattern: /(?<![+\w])p\s*\)/i, description: '"p )"' },
  { name: 'del_en_el', pattern: /\bdel\s+en\s+el\b/i, description: '"del en el"' },
  { name: 'de_un_en', pattern: /\bde\s+un\s+en\b/i, description: '"de un en"' },
  { name: 'en_un_de', pattern: /\ben\s+un\s+de\b/i, description: '"en un de"' },
  { name: 'de_con', pattern: /\bde\s+con\b/i, description: '"de con"' },
  { name: 'del_de', pattern: /\bdel\s+de\b/i, description: '"del de"' },
  { name: 'el_de', pattern: /\bel\s+de\b/i, description: '"el de"' },
  { name: 'mama_anios', pattern: /c[aá]ncer\s+de\s+mama\s+a[ñn]os\b/i, description: '"mama años"' },
  { name: 'dot_vs', pattern: /\d+\.\s*vs\b/i, description: 'número seguido de ". vs"' },
  { name: 'space_before_close_paren', pattern: /\s+\)/, description: 'espacio antes de ")"' },
  {
    name: 'stat_keyword_semicolon',
    pattern: /\b(?:HR|OR|IC|CI)\s*[:=]?\s*;/i,
    description: 'etiqueta estadística seguida de punto y coma sin cifra'
  },
  {
    name: 'stat_keyword_close_paren',
    pattern: /\b(?:HR|OR|IC|CI)\s*[:=]?\s*\)/i,
    description: 'etiqueta estadística seguida de cierre de paréntesis sin cifra'
  },
  {
    name: 'p_without_number',
    pattern: /\bp\s*[:=]\s*[;)]/i,
    description: '"p =" seguido de punto y coma o cierre de paréntesis sin cifra'
  },
  {
    name: 'operator_orphan',
    pattern: /(?:[=<>:])\s*[;)]/,
    description: 'operador relacional huérfano antes de punto y coma o paréntesis'
  },

  // 2. Reglas genéricas de la Auditoría v3 (Sección C)
  {
    name: 'open_paren_punctuation',
    pattern: /\(\s*[;,]/,
    description: 'paréntesis que abre con signo de puntuación "(;" o "(,"'
  },
  {
    name: 'preposition_followed_by_punctuation',
    pattern: /\b(del|de|en un|en una|un|una|el|la|al|fue|vs|a|con|frente a)\s+(?:\.(?!\.\.)|[;,)])/i,
    description: 'preposición, artículo o conector seguido de puntuación huérfana',
    isWhitelisted: isPrepositionPunctuationWhitelisted
  },
  {
    name: 'double_preposition_connector',
    pattern: /\b(del|en un|en el)\s+(en|el|la|frente|de|y|al)\b(?!\s+\d)/i,
    description: 'dos preposiciones o artículos seguidos sin cifra entre ellos',
    isWhitelisted: isDoublePrepositionWhitelisted
  }
];

export function checkTextIntegrity(texts: Array<string | null | undefined>): {
  passed: boolean;
  failures: string[];
} {
  const failures: string[] = [];
  for (const raw of texts) {
    if (!raw) continue;
    for (const rule of TEXT_INTEGRITY_PATTERNS) {
      const globalRegex = new RegExp(rule.pattern.source, rule.pattern.flags.includes('g') ? rule.pattern.flags : rule.pattern.flags + 'g');
      let match: RegExpExecArray | null;
      while ((match = globalRegex.exec(raw)) !== null) {
        if (rule.isWhitelisted && rule.isWhitelisted(match[0], raw, match.index)) {
          continue;
        }
        const snippetStart = Math.max(0, match.index - 20);
        const snippetEnd = Math.min(raw.length, match.index + match[0].length + 20);
        const snippet = raw.slice(snippetStart, snippetEnd).trim();
        failures.push(`Texto mutilado detectado [${rule.description}]: "...${snippet}..."`);
        break; // Una falla por regla por texto es suficiente
      }
    }
  }
  return {
    passed: failures.length === 0,
    failures
  };
}
