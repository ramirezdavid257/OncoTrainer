import fs from 'node:fs';
import path from 'node:path';

export interface TierResource {
  name: string;
  block: string;
  tier1: boolean;
  tier2: boolean;
  tier3: boolean;
  keywords: string[];
}

export interface TiersData {
  generatedAt?: string;
  version: string;
  resources: TierResource[];
}

const DEFAULT_KEYWORD_MAP: Record<string, string[]> = {
  'IHC: RE, RP, HER2, Ki-67': [
    'ihc',
    'inmunohistoquimica',
    'receptores de estrogeno',
    'receptores de progesterona',
    're',
    'rp',
    'ki-67',
    'ki67'
  ],
  'Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)': [
    'quimioterapia',
    'quimioterapia convencional',
    'antraciclinas',
    'doxorrubicina',
    'epirrubicina',
    'ciclofosfamida',
    'taxanos',
    'paclitaxel',
    'docetaxel',
    'platinos',
    'carboplatino',
    'cisplatino',
    'capecitabina',
    'ifosfamida',
    'mesna',
    'metotrexato',
    '5-fluorouracilo',
    'fluorouracilo',
    '5-fu'
  ],
  'Hormonoterapia (tamoxifeno, inhibidores de aromatasa)': [
    'hormonoterapia',
    'tamoxifeno',
    'inhibidores de aromatasa',
    'inhibidor de aromatasa',
    'anastrozol',
    'letrozol',
    'exemestano',
    'fulvestrant'
  ],
  'Trastuzumab': ['trastuzumab', 'trastuzumab iv', 'trastuzumab intravenoso'],
  'FISH/ISH HER2, Oncotype DX y otras pruebas genómicas': [
    'fish',
    'ish',
    'oncotype',
    'oncotype dx',
    'pruebas genomicas',
    'plataforma genomica',
    'mammaprint',
    'prosigna',
    'endopredict'
  ],
  'Pembrolizumab': ['pembrolizumab'],
  'Inhibidores de CDK4/6': [
    'cdk4/6',
    'cdk4',
    'cdk6',
    'palbociclib',
    'ribociclib',
    'abemaciclib',
    'inhibidor de cdk'
  ],
  'Terapias agnósticas': [
    'terapias agnosticas',
    'terapia agnostica',
    'larotrectinib',
    'entrectinib',
    'dostarlimab'
  ],
  'Agonistas de GnRH (goserelina, leuprolida)': [
    'agonistas de gnrh',
    'agonista de gnrh',
    'goserelina',
    'leuprolida',
    'leuprorelina',
    'triptorelina',
    'supresion ovarica',
    'bloqueo ovarico'
  ],
  'Ácido zoledrónico': [
    'acido zoledronico',
    'zoledronico',
    'zoledronate',
    'bifosfonatos',
    'bifosfonato'
  ],
  'G-CSF (filgrastim)': [
    'g-csf',
    'gcsf',
    'filgrastim',
    'pegfilgrastim',
    'factor estimulante de colonias'
  ],
  'Prueba germinal BRCA1/2': [
    'brca',
    'brca1',
    'brca2',
    'brca1/2',
    'prueba germinal brca',
    'mutacion germinal brca'
  ],
  'Olaparib': [
    'olaparib',
    'parpi',
    'inhibidor de parp'
  ],
  'Trastuzumab subcutáneo': [
    'trastuzumab subcutaneo',
    'trastuzumab sc'
  ],
  'Neratinib': [
    'neratinib'
  ],
  'Pertuzumab': ['pertuzumab'],
  'Gemcitabina': ['gemcitabina'],
  'Nab-paclitaxel': ['nab-paclitaxel', 'paclitaxel unido a albumina', 'nab paclitaxel'],
  'Doxorrubicina liposomal pegilada': ['doxorrubicina liposomal pegilada', 'doxorrubicina liposomal', 'caelyx', 'doxil'],
  'Vinorelbina': ['vinorelbina'],
  'Everolimus': ['everolimus'],
  'Lapatinib': ['lapatinib'],
  'Eribulina': ['eribulina'],
  'Tucatinib': ['tucatinib'],
  'Atezolizumab': ['atezolizumab'],
  'Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)': [
    'anticuerpos conjugados',
    'anticuerpo conjugado',
    'adc',
    't-dm1',
    'tdm1',
    't-dxd',
    'tdxd',
    'trastuzumab emtansina',
    'trastuzumab deruxtecan',
    'sacituzumab',
    'sacituzumab govitecan'
  ],
  'Abiraterona': ['abiraterona']
};

export function parseTiersMarkdown(markdownContent: string): TiersData {
  const lines = markdownContent.split('\n');
  let currentBlock = 'general';
  const resources: TierResource[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('## Mama')) {
      currentBlock = 'mama';
      continue;
    } else if (line.startsWith('## Otros bloques')) {
      currentBlock = 'otros';
      continue;
    } else if (line.startsWith('## ')) {
      currentBlock = line.replace(/^##\s+/, '').toLowerCase();
      continue;
    }

    if (!line.startsWith('|')) continue;
    if (currentBlock === 'general') continue; // Ignorar tabla de definición general de códigos de tiers
    const cells = line.split('|').map((c) => c.trim()).filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
    if (cells.length < 4) continue;

    // Ignorar encabezados o separadores
    if (cells[0].toLowerCase() === 'recurso' || cells[0].toLowerCase() === 'bloque' || cells[0].startsWith('---')) {
      continue;
    }

    let resourceName = '';
    let block = currentBlock;
    let t3Str = '';
    let t2Str = '';
    let t1Str = '';

    if (cells.length === 4) {
      // Formato: | Recurso | Limitados (3) | Intermedios (2) | Óptimos (1) |
      [resourceName, t3Str, t2Str, t1Str] = cells;
    } else if (cells.length === 5) {
      // Formato: | Bloque | Recurso | Limitados (3) | Intermedios (2) | Óptimos (1) |
      const blockCell = cells[0];
      block = blockCell.toLowerCase();
      [, resourceName, t3Str, t2Str, t1Str] = cells;
    }

    const tier3 = t3Str.toLowerCase().includes('sí') || t3Str.toLowerCase().includes('si');
    const tier2 = t2Str.toLowerCase().includes('sí') || t2Str.toLowerCase().includes('si');
    const tier1 = t1Str.toLowerCase().includes('sí') || t1Str.toLowerCase().includes('si');

    // Palabras clave
    const mapped = DEFAULT_KEYWORD_MAP[resourceName];
    const keywords = mapped
      ? [...mapped]
      : [resourceName.toLowerCase()];

    resources.push({
      name: resourceName,
      block,
      tier1,
      tier2,
      tier3,
      keywords
    });
  }

  return {
    version: '1.0',
    resources
  };
}

export function buildTiersJson(): void {
  const root = path.resolve(__dirname, '..');
  const tiersMdPath = path.resolve(root, 'docs/TIERS.md');
  const outputPath = path.resolve(root, 'pipeline/data/tiers.json');

  if (!fs.existsSync(tiersMdPath)) {
    throw new Error(`No se encontró docs/TIERS.md en ${tiersMdPath}`);
  }

  const content = fs.readFileSync(tiersMdPath, 'utf8');
  const data = parseTiersMarkdown(content);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`[build-tiers] Generado exitosamente: ${outputPath} (${data.resources.length} recursos clasificados)`);
}

// Ejecutar si es llamado directamente
if (process.argv[1]?.endsWith('build-tiers.ts')) {
  buildTiersJson();
}
