/**
 * Utilidad de verificación de integridad textual para OncoTrainer.
 * Detecta frases mutiladas, cifras borradas a medias, paréntesis rotos y viñetas deformadas.
 */

export interface TextIntegrityRule {
  name: string;
  pattern: RegExp;
  description: string;
}

export const TEXT_INTEGRITY_PATTERNS: TextIntegrityRule[] = [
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
  { name: 'p_close_paren', pattern: /\bp\s*\)/i, description: '"p )"' },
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
      if (rule.pattern.test(raw)) {
        const match = raw.match(new RegExp(`.{0,20}${rule.pattern.source}.{0,20}`, 'i'));
        failures.push(`Texto mutilado detectado [${rule.description}]: "...${match?.[0]?.trim()}..."`);
      }
    }
  }
  return {
    passed: failures.length === 0,
    failures
  };
}
