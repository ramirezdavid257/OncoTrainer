# Auditoría de verificación — entrega `fix/auditoria-cifras` (2026-11-01, coordinador)

Fuente: `docs/review/*/2026-11-01-estado-completo.md` contra `pipeline/.cache/pubmed/*.json`.
Scripts del coordinador: `docs/review/tools/audit_cifras_coordinador.py` (fichas de ensayo) y `docs/review/tools/audit_casos_coordinador.py` (casos y flashcards, cruzando por acrónimo con el catálogo).

**Conclusión:** las fichas de ensayo quedaron mayormente corregidas, pero el reporte afirma que las correcciones se propagaron a casos y explicaciones y que hay 0 BLOCK. Eso es falso: al menos 18 piezas conservan cifras ausentes del abstract citado, incluidas varias de la tabla A de la auditoría anterior, y persiste texto roto. El verificador ampliado no detecta medianas del tipo "X meses vs Y meses", p-valores ni tasas fuera del abstract.

## A. Cifras aún no respaldadas por el abstract

| # | Pieza | Cifra actual | Acción |
|---|---|---|---|
| 1 | Caso `642d333b`, opción E | RIGHT Choice 24.0 vs 12.3 meses; HR 0.54 | 21.8 vs 12.8 meses; HR 0.61 (IC 95 % 0.43–0.87); p = 0.003 |
| 2 | Caso `17ebf7f2` | RIGHT Choice 24.0 vs 12.3; HR 0.54; p = 0.0007 | Igual que la fila 1 |
| 3 | Caso `847a41c0` | EMERALD: PFS a 12 meses 26.8 % vs 8.2 % | Eliminar; dejar ESR1 mutado HR 0.55 (IC 95 % 0.39–0.77; p = 0.0005) |
| 4 | Caso `cae31eeb` | TROPiCS-02: SG 14.4 vs 11.2; HR 0.79; p = 0.020. KEYNOTE-B49: HR 1.04 | Eliminar ambas (SG inmadura en el DOI citado: HR 0.84; p = 0.14) |
| 5 | Caso `c53b0c10` | GBG 26: p = 0.0001 | p = 0.0338 |
| 6 | Casos `423d4882`, `83487f24` (nuevo) | KEYNOTE-355: p = 0.0093 | p bilateral = 0.0185 |
| 7 | Caso `ad14b6d4` | DB-04 cohorte RH−: 8.5 vs 2.9; HR 0.46; 18.2 vs 8.3; HR 0.48 | Eliminar o citar el DOI que las contenga |
| 8 | Caso `08928c8f` | monarchE: diarrea 82.2 %, grado 3 9.8 % | Eliminar o citar la ficha técnica EMA/FDA con URL |
| 9 | Caso `1c03ef30` | SOFT/TEXT a 8 años: 86.8 % vs 82.8 %; HR 0.77 | Eliminar; dejar 5 años: 91.1 % vs 87.3 % |
| 10 | Caso `1a61bac5` | DFS a 8 años 95.8 % vs 98.0 % | Eliminar |
| 11 | Caso `1b967cdd` | SOFT: HR 0.76 | Eliminar el HR; dejar 83.2 % vs 78.9 % (p = 0.009) |
| 12 | Casos `371e614b`, `df937f01` | APT: iDFS a 7 años 93.3 % | iDFS a 3 años 98.7 % (IC 95 % 97.6–99.8), o crear "APT (7 años)" con DOI verificado |
| 13 | Caso `667bdf1b` | ExteNET RH+: HR 0.51 | Eliminar |
| 14 | Caso `fb36e663` | TAILORx: beneficio de hasta 6.5 % en RS 21–25 | Eliminar la cifra; dejar el beneficio en ≤50 años con RS 16–25 tal como lo dice el abstract |
| 15 | Caso `55253bb5` | KEYNOTE-355 CPS ≥1: p = 0.056 | Eliminar |
| 16 | Caso `ab69fac2` | KEYNOTE-522 pCR por PD-L1: 68.9/54.9 y 45.3/30.3 | Eliminar o citar el DOI que las contenga |
| 17 | Ensayo TROPION-Breast01 `a3941e85` | PFS 6.9 vs 4.9 meses | El abstract no da medianas: HR 0.63 (IC 95 % 0.52–0.76; p < 0.0001); SG HR 0.84 (IC 95 % 0.62–1.14); TRAE grado ≥3 20.8 % vs 44.7 % |

## B. Texto roto que sigue en la base
- DESTINY-Breast03 `832f4ac2`: "una reducción del en el riesgo".
- DESTINY-Breast03 (OS) `498a2246`: "reducción … del en el riesgo de muerte … (supervivencia global a 2 años vs ; …)".
- Caso `c805724c`: "una reducción del en el riesgo … (iDFS a 2 años vs ; IC 95 % 0.60–0.93)". Usar el literal de monarchE: HR 0.75 (IC 95 % 0.60–0.93; p = 0.01); 92.2 % vs 88.7 %.
- Añadir al detector los patrones "del en el", "de un en", "en un de" (cifra eliminada entre preposiciones).

## C. Causa probable en el verificador
- `extractClinicalStatistics` no extrae medianas tipo "6.9 meses vs 4.9 meses" ni tasas sin "%" pegado; por eso TROPION-Breast01 y RIGHT Choice pasan.
- `isNumberInText` con "24.0" prueba "24", que aparece en casi cualquier abstract (falso negativo).
- `extractRationaleForDoi` solo evalúa frases que nombran el DOI o el acrónimo del ensayo vinculado; las cifras de un ensayo distinto mencionado en otra opción no se contrastan con nada. Una cifra de eficacia en una pieza debe contrastarse con el abstract del ensayo nombrado en esa frase y, si no se identifica ensayo, debe fallar.
- `text_integrity` no se ejecuta o no cubre `trials.key_results` (los "vs ;" de DB-03 pasaron).
