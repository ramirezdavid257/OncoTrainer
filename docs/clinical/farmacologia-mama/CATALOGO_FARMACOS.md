# Farmacología · Catálogo del piloto de mama (F7)

Autor: coordinador clínico IA · 2026-10-31 · Estado: APROBADO por el coordinador; Tiers confirmados por el Dr. Ramírez
Alimenta las tablas drug_families, drugs y drug_tier_availability, el esquema farmaco.schema.json y los mazos
de flashcards "pharmacology". Cada fármaco se vincula a los escenarios y ensayos de docs/clinical/<escenario>/.

## Reglas de contenido (obligatorias)
1. Mecanismo, efectos adversos imprescindibles, monitorización y perlas: los redacta el agente a partir de este
   catálogo; el coordinador revisa cada ficha.
2. DOSIS (usual_dosing), ajuste renal/hepático, premedicación e interacciones: SOLO desde la ficha técnica
   oficial (EMA SmPC o FDA Prescribing Information). Cada uno de esos campos lleva la URL de la ficha y la
   fecha de consulta en `sources`. Si no se puede consultar la ficha, el campo queda vacío y se reporta.
   Nuevo control del verificador `dosing_has_label_source` (block).
3. Nada de cifras de eficacia en la ficha del fármaco: la eficacia vive en los ensayos y los casos.
4. Efectos adversos con su graduación CTCAE v5.0 cuando la conducta depende del grado; la conducta detallada
   va en las fichas de toxicidad (toxicidad.schema.json), enlazadas desde el fármaco.

## Familias (drug_families)
| slug | name | short_label | moa_template | Mecanismo común |
|---|---|---|---|---|
| anti-her2-ab | Anticuerpos monoclonales anti-HER2 | Anti-HER2 | her2 | Bloqueo extracelular de HER2 (dominio IV: trastuzumab; dominio II, dimerización: pertuzumab) + ADCC |
| adc | Anticuerpos conjugados (ADC) | ADC | adc | Anticuerpo dirigido a un antígeno de superficie unido a un citotóxico por un conector; liberación intracelular y efecto espectador según el conector |
| her2-tki | Inhibidores de tirosina cinasa de HER2 | TKI HER2 | her2-tki | Inhibición intracelular reversible o irreversible de la cinasa de HER2 (± EGFR) |
| cdk46 | Inhibidores de CDK4/6 | CDK4/6 | cdk46 | Bloqueo de la fosforilación de Rb y de la transición G1→S |
| pi3k-akt | Inhibidores de la vía PI3K/AKT | PI3K/AKT | pi3k | Inhibición de PI3Kα (alpelisib, inavolisib, que además degrada p110α mutada) o de AKT (capivasertib) |
| mtor | Inhibidores de mTOR | mTOR | mtor | Inhibición de mTORC1 (complejo con FKBP12) |
| serm | Moduladores selectivos del receptor de estrógeno | SERM | er | Antagonista/agonista parcial del RE según tejido |
| ia | Inhibidores de aromatasa | IA | aromatase | Bloqueo de la conversión periférica de andrógenos a estrógenos (no esteroideos: reversibles; exemestano: esteroideo, irreversible) |
| serd | Degradadores selectivos del receptor de estrógeno | SERD | er | Antagonismo completo y degradación del RE (fulvestrant IM; elacestrant e imlunestrant orales, activos en ESR1 mutado) |
| gnrh | Agonistas de GnRH (supresión ovárica) | GnRH | gnrh | Estimulación continua de GnRH → desensibilización hipofisaria → supresión de LH/FSH y de estrógenos ováricos |
| parp | Inhibidores de PARP | PARP | parp | Letalidad sintética en déficit de recombinación homóloga (BRCA1/2, PALB2); atrapamiento de PARP en el ADN |
| ici | Inhibidores de puntos de control inmunitario | Inmunoterapia | pd1 | Bloqueo de PD-1 (pembrolizumab) o PD-L1 (atezolizumab) |
| antraciclinas | Antraciclinas | Antraciclina | topo2 | Intercalación en el ADN, inhibición de topoisomerasa II y radicales libres |
| alquilantes | Agentes alquilantes | Alquilante | dna-crosslink | Alquilación y entrecruzamiento del ADN (profármaco activado en hígado: ciclofosfamida) |
| taxanos | Taxanos | Taxano | microtubule | Estabilización de microtúbulos y arresto mitótico |
| platinos | Platinos | Platino | dna-crosslink | Aductos y entrecruzamientos de ADN |
| antimetabolitos | Antimetabolitos | Antimetabolito | antimetabolite | Inhibición de la síntesis de nucleótidos (timidilato sintasa: fluoropirimidinas; ribonucleótido reductasa: gemcitabina; DHFR: metotrexato) |
| antimicrotubulo | Inhibidores de microtúbulos no taxanos | Antimicrotúbulo | microtubule | Inhibición de la polimerización de microtúbulos (vinorelbina, eribulina) |
| hueso | Agentes modificadores del hueso | Hueso | bone | Inhibición de osteoclastos (bifosfonato: zoledrónico; anti-RANKL: denosumab) |
| soporte | Terapia de soporte | Soporte | support | G-CSF y antieméticos (no son antineoplásicos; se incluyen por su uso obligatorio en esquemas) |

## Fármacos (drugs) — contenido mínimo que el agente debe desarrollar y el coordinador revisará
Leyenda Tier: T1/T2/T3 = disponible en ese Tier (decisiones del Dr. Ramírez del 2026-10-31).
| Fármaco | Familia | Diana | Vías | Efectos adversos imprescindibles | Monitorización clave | Perla clínica | Tier | Escenarios |
|---|---|---|---|---|---|---|---|---|
| Trastuzumab | anti-her2-ab | HER2 dominio IV | IV (SC en T1–T2) | Disfunción ventricular (no dosis-dependiente, en general reversible), reacción a la infusión, toxicidad embriofetal (oligohidramnios) | FEVI basal y cada 3 meses | No combinar en concomitancia con antraciclina; biosimilares equivalentes | IV: T1–T3; SC: T1–T2 | HER2 temprano y metastásico |
| Pertuzumab | anti-her2-ab | HER2 dominio II (dimerización) | IV | Diarrea (sobre todo con QT), rash, cardiotoxicidad aditiva | FEVI | Siempre con trastuzumab; beneficio adyuvante en ganglios positivos | T1 | HER2 temprano y metastásico |
| Trastuzumab emtansina (T-DM1) | adc | HER2 + DM1 (maitansinoide) | IV | Trombocitopenia, hepatotoxicidad (transaminasas, hiperplasia nodular regenerativa), neuropatía periférica, cardiotoxicidad | Plaquetas y función hepática antes de cada ciclo; FEVI | No intercambiable con trastuzumab ni con T-DXd | T1 | HER2 temprano (residual) y metastásico |
| Trastuzumab deruxtecan (T-DXd) | adc | HER2 + deruxtecan (inhibidor de topoisomerasa I) | IV | Enfermedad pulmonar intersticial/neumonitis (potencialmente mortal), náusea muy emetógena, neutropenia, fatiga, alopecia, cardiotoxicidad | Vigilancia activa de síntomas respiratorios; TC de tórax si hay sospecha; FEVI | Neumonitis G≥2: suspender definitivamente y esteroides; G1: interrumpir hasta resolución | T1 | HER2 temprano (residual alto riesgo), HER2 metastásico, HER2-low (RH+ y TN metastásico) |
| Sacituzumab govitecán | adc | TROP-2 + SN-38 | IV | Neutropenia (incluida febril), diarrea, náusea, alopecia; mayor riesgo con UGT1A1*28 homocigoto | Hemograma antes de cada dosis | La diarrea temprana colinérgica responde a atropina; profilaxis antiemética | T1 | TN metastásico, RH+ metastásico |
| Datopotamab deruxtecán | adc | TROP-2 + deruxtecan | IV | Estomatitis, toxicidad ocular (queratitis, ojo seco), náusea, neumonitis | Valoración oftalmológica y oral; síntomas respiratorios | Profilaxis de estomatitis con enjuague de esteroide; lágrimas artificiales | T1 | RH+ y TN metastásico |
| Lapatinib | her2-tki | HER2/EGFR (reversible) | VO | Diarrea, rash acneiforme, hepatotoxicidad, prolongación del QT | Función hepática; ECG si factores de riesgo | Interacciones por CYP3A4; tomar en ayunas | T1–T3 | HER2 metastásico |
| Neratinib | her2-tki | HER2/EGFR (irreversible) | VO | Diarrea intensa (casi universal sin profilaxis) | Función hepática | Profilaxis con loperamida o escalado de dosis al inicio | T1 | HER2 temprano (extendido) y metastásico |
| Tucatinib | her2-tki | HER2 (selectivo) | VO | Diarrea, hepatotoxicidad, eritrodisestesia palmoplantar (con capecitabina), aumento de creatinina sin daño renal real | Función hepática | Penetración en SNC; aumenta la creatinina por inhibir su secreción tubular | T1–T2 | HER2 metastásico (incluye SNC) |
| Palbociclib | cdk46 | CDK4/6 | VO | Neutropenia (rara vez febril), fatiga | Hemograma al inicio de cada ciclo y a mitad de los 2 primeros | Esquema 3 semanas sí / 1 no | T1–T2 | RH+ metastásico |
| Ribociclib | cdk46 | CDK4/6 | VO | Neutropenia, hepatotoxicidad, prolongación del QT, interacciones | ECG basal, día 14 del ciclo 1 y según ficha; función hepática; hemograma | Evitar fármacos que prolongan el QT; no con tamoxifeno | T1–T2 | RH+ temprano (NATALEE) y metastásico |
| Abemaciclib | cdk46 | CDK4/6 | VO | Diarrea (temprana, frecuente), neutropenia, enfermedad tromboembólica, neumonitis | Hemograma y función hepática | Loperamida al primer episodio de diarrea; dosis continua | T1–T2 | RH+ temprano (monarchE) y metastásico |
| Alpelisib | pi3k-akt | PI3Kα | VO | Hiperglucemia, rash, diarrea | Glucosa y HbA1c basales y frecuentes | Evitar en diabetes mal controlada; antihistamínico profiláctico para rash | T1 | RH+ metastásico (PIK3CA) |
| Inavolisib | pi3k-akt | PI3Kα (y degradación de p110α mutada) | VO | Hiperglucemia, estomatitis, diarrea | Glucosa | En recaída temprana con PIK3CA mutado, con palbociclib y fulvestrant | T1 | RH+ metastásico |
| Capivasertib | pi3k-akt | AKT1–3 | VO | Hiperglucemia, diarrea, rash | Glucosa | 4 días sí / 3 no; alteraciones PIK3CA, AKT1 o PTEN | T1 | RH+ metastásico |
| Everolimus | mtor | mTORC1 | VO | Estomatitis, neumonitis no infecciosa, hiperglucemia, dislipidemia, infecciones | Glucosa, lípidos, síntomas respiratorios | Enjuague con dexametasona sin alcohol para prevenir estomatitis | T1–T3 | RH+ metastásico |
| Tamoxifeno | serm | RE | VO | Sofocos, tromboembolismo venoso, hiperplasia y cáncer de endometrio, cataratas | Sangrado vaginal anormal (evaluar); riesgo trombótico | Opción en premenopáusica; interacciones por CYP2D6 (inhibidores potentes) | T1–T3 | RH+ temprano y metastásico |
| Anastrozol / Letrozol | ia | Aromatasa (no esteroideo) | VO | Artralgias, osteoporosis y fracturas, dislipidemia, sofocos | Densitometría basal y periódica | Requiere posmenopausia real o supresión ovárica | T1–T3 | RH+ temprano y metastásico |
| Exemestano | ia | Aromatasa (esteroideo) | VO | Igual que IA no esteroideos; efecto androgénico leve | Densitometría | Con supresión ovárica en premenopáusica de alto riesgo (SOFT/TEXT); con everolimus | T1–T3 | RH+ temprano y metastásico |
| Fulvestrant | serd | RE (degradación) | IM | Dolor en el sitio de inyección, sofocos, artralgias | — | Precaución en trombocitopenia o anticoagulación (vía IM); dosis de carga | T1–T3 | RH+ metastásico |
| Elacestrant | serd | RE (oral, activo en ESR1 mutado) | VO | Náusea, dislipidemia, fatiga | Lípidos | Beneficio concentrado en ESR1 mutado | T1 | RH+ metastásico |
| Imlunestrant | serd | RE (oral) | VO | Fatiga, diarrea, náusea | — | ESR1 mutado tras hormonoterapia | T1 | RH+ metastásico |
| Goserelina / Leuprorelina / Triptorelina | gnrh | Receptor de GnRH | SC/IM | Síntomas menopáusicos, pérdida ósea, disfunción sexual; fenómeno de llamarada al inicio | Confirmar supresión (estradiol) si se combina con IA | Con IA, la supresión debe ser completa y continua | T1–T3 | RH+ temprano y metastásico |
| Olaparib | parp | PARP1/2 | VO | Anemia, náusea, fatiga, neutropenia; SMD/LMA (raro) | Hemograma mensual | Requiere variante germinal BRCA1/2 (o PALB2 en contextos seleccionados) | T1–T2 | RH+ y TN temprano y metastásico |
| Talazoparib | parp | PARP (alto atrapamiento) | VO | Anemia (frecuente), trombocitopenia, fatiga | Hemograma | Ajuste por función renal | T1–T2 | RH+ y TN metastásico |
| Pembrolizumab | ici | PD-1 | IV | Eventos inmunomediados: tiroiditis/hipotiroidismo, hipofisitis, insuficiencia suprarrenal, hepatitis, colitis, neumonitis, diabetes tipo 1, dermatológicos | TSH, glucosa, función hepática y renal basales y periódicas | En temprano no requiere PD-L1; en metastásico, CPS ≥10 | T1–T2 | TN temprano y metastásico |
| Atezolizumab | ici | PD-L1 | IV | Igual que pembrolizumab (inmunomediados) | Igual que pembrolizumab | En metastásico, PD-L1 en células inmunes (SP142) con nab-paclitaxel | T1–T2 | TN metastásico |
| Doxorrubicina / Epirrubicina | antraciclinas | Topoisomerasa II | IV | Cardiotoxicidad acumulativa dosis-dependiente, mielosupresión, mucositis, alopecia, extravasación vesicante, leucemia secundaria | FEVI basal; dosis acumulada | Vesicante: vía central o vigilancia estricta; contar dosis acumulada de por vida | T1–T3 | Todos los tempranos; metastásico |
| Ciclofosfamida | alquilantes | ADN | IV/VO | Mielosupresión, náusea, cistitis hemorrágica (dosis altas), infertilidad | Hemograma | Hidratación; parte de AC y TC | T1–T3 | Tempranos |
| Paclitaxel | taxanos | Microtúbulos | IV | Neuropatía periférica, hipersensibilidad (Cremophor), mielosupresión, alopecia | Hemograma; neuropatía en cada visita | Premedicación obligatoria (esteroide + antihistamínicos) | T1–T3 | Todos |
| Docetaxel | taxanos | Microtúbulos | IV | Neutropenia (febril), retención de líquidos, alteraciones ungueales, neuropatía, hipersensibilidad | Hemograma; peso/edema | Premedicación con dexametasona para retención de líquidos | T1–T3 | HER2 temprano y metastásico, RH+ |
| Nab-paclitaxel | taxanos | Microtúbulos | IV | Neuropatía, mielosupresión; sin Cremophor | Hemograma; neuropatía | No requiere premedicación para hipersensibilidad | T1–T2 | TN metastásico |
| Carboplatino | platinos | ADN | IV | Trombocitopenia, anemia, náusea, hipersensibilidad tras ciclos repetidos | Hemograma; función renal (dosis por AUC con Calvert) | Dosis por AUC y aclaramiento de creatinina | T1–T3 | TN temprano y metastásico, HER2 (TCH) |
| Cisplatino | platinos | ADN | IV | Nefrotoxicidad, ototoxicidad, neuropatía, emesis intensa, hipomagnesemia | Función renal, electrolitos, audición | Hidratación y antiemesis de alto riesgo (aprepitant + dexametasona + antagonista 5-HT3) | T1–T3 | TN metastásico (alternativa) |
| Capecitabina | antimetabolitos | Timidilato sintasa (profármaco de 5-FU) | VO | Eritrodisestesia palmoplantar, diarrea, mucositis; toxicidad grave en déficit de DPD | Función renal (ajuste); toxicidad cutánea | Ajuste por aclaramiento de creatinina; interacción con warfarina | T1–T3 | TN temprano (residual), metastásicos |
| Fluorouracilo (5-FU) | antimetabolitos | Timidilato sintasa | IV | Mucositis, diarrea, mielosupresión, cardiotoxicidad (vasoespasmo); déficit de DPD | Hemograma | Esquemas CMF/FAC hoy de uso limitado | T1–T3 | Contraste histórico |
| Gemcitabina | antimetabolitos | Ribonucleótido reductasa | IV | Mielosupresión, elevación de transaminasas, síndrome similar a la gripe, neumonitis (rara) | Hemograma | Con carboplatino en TN metastásico | T1–T3 | TN metastásico |
| Metotrexato | antimetabolitos | DHFR | IV/VO | Mielosupresión, mucositis, hepatotoxicidad, toxicidad renal en dosis altas | Hemograma, función renal y hepática | Interacciones (AINE, IBP); en CMF | T1–T3 | Contraste histórico |
| Vinorelbina | antimicrotubulo | Tubulina | IV/VO | Neutropenia, estreñimiento, neuropatía, flebitis (vesicante) | Hemograma | Con trastuzumab en HER2 metastásico (HERNATA) | T1–T3 | Metastásicos |
| Eribulina | antimicrotubulo | Tubulina | IV | Neutropenia, neuropatía periférica, alopecia, prolongación del QT | Hemograma; ECG si factores de riesgo | Opción tras antraciclina y taxano | T1–T3 | Metastásicos |
| Ácido zoledrónico | hueso | Osteoclasto (bifosfonato) | IV | Osteonecrosis de mandíbula, hipocalcemia, deterioro renal, síndrome pseudogripal | Función renal y calcio; evaluación dental previa | Adyuvante en posmenopáusica; en metástasis óseas | T1–T3 | RH+ temprano, metastásicos |
| Denosumab | hueso | RANKL | SC | Hipocalcemia, osteonecrosis de mandíbula, efecto rebote al suspender | Calcio; evaluación dental | Suplementar calcio y vitamina D | T1 | Metastásicos (metástasis óseas) |
| Filgrastim / Pegfilgrastim | soporte | Receptor de G-CSF | SC | Dolor óseo, esplenomegalia (rara) | Hemograma | Profilaxis primaria en esquemas con riesgo ≥20 % de neutropenia febril y en dosis densas | T1–T3 | Tempranos (dosis densas), metastásicos |
| Aprepitant / Dexametasona / Ondansetrón | soporte | NK1 / glucocorticoide / 5-HT3 | VO/IV | Estreñimiento, cefalea (5-HT3); hiperglucemia, insomnio (dexametasona); interacciones CYP3A4 (aprepitant) | Glucosa con dexametasona | Antiemesis según riesgo del esquema (AC y cisplatino: alto riesgo) | T1–T3 (aprepitant, dexametasona y ondansetrón) | Todos |

## Contenido que se genera de este catálogo
- 20 fichas de familia y 45 fichas de fármaco (una por fila; los agrupados con "/" se separan en fichas
  individuales, p. ej. anastrozol y letrozol).
- Mazo "pharmacology": 4 flashcards por fármaco (mecanismo, efecto adverso imprescindible, monitorización, perla)
  → ≈180 flashcards.
- Quiz por familia (F7.3): 5 preguntas por familia → 100 preguntas de selección simple.
- Fichas de toxicidad (toxicidad.schema.json) para las de la columna de efectos adversos que tienen conducta por
  grado: neumonitis por T-DXd, diarrea por abemaciclib y neratinib, QTc por ribociclib, hiperglucemia por
  PI3K/AKT, estomatitis por everolimus, eventos inmunomediados, cardiotoxicidad por anti-HER2, eritrodisestesia
  por capecitabina, neutropenia febril.

## Decisiones del Dr. Ramírez sobre Tiers (2026-10-31)
- Denosumab: solo T1 (en T2–T3 el agente óseo es ácido zoledrónico).
- Aprepitant: T1–T3 (antiemesis de alto riesgo disponible en todos los Tiers).
