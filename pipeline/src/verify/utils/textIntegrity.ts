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
  { name: 'vs_close_paren', pattern: /vs\s*\)/i, description: '"vs )"' },
  { name: 'semicolon_close_paren', pattern: /;\s*\)/, description: '"; )"' },
  { name: 'p_close_paren', pattern: /\bp\s*\)/i, description: '"p )"' },
  { name: 'de_con', pattern: /\bde\s+con\b/i, description: '"de con"' },
  { name: 'del_de', pattern: /\bdel\s+de\b/i, description: '"del de"' },
  { name: 'el_de', pattern: /\bel\s+de\b/i, description: '"el de"' },
  { name: 'mama_anios', pattern: /mama\s+años/i, description: '"mama años"' },
  { name: 'dot_vs', pattern: /\d+\.\s+vs\b/i, description: 'número seguido de ". vs"' },
  { name: 'space_before_close_paren', pattern: /\s+\)/, description: 'espacio antes de ")"' }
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
