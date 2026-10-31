-- OncoTrainer · Semilla inicial
-- Bloques publicados (para que la app muestre el catálogo) y la estructura del piloto
-- de mama en revisión, para que el editor la confirme antes de generar contenido.

insert into public.blocks (slug, name, description, sort, status, origin) values
  ('mama',          'Mama',                      'Cáncer de mama temprano y metastásico por subtipo', 10, 'published', 'human'),
  ('ginecologico',  'Ginecológico',              'Ovario, endometrio y cuello uterino',               20, 'published', 'human'),
  ('genitourinario','Genitourinario',            'Próstata, vejiga, riñón y testículo',               30, 'published', 'human'),
  ('digestivo',     'Digestivo',                 'Esófago, estómago, colorrectal, páncreas, hígado y vías biliares', 40, 'published', 'human'),
  ('pulmon',        'Pulmón y tórax',            'CPCNP por biomarcador, CPCP y mesotelioma',         50, 'published', 'human'),
  ('cabeza-cuello', 'Cabeza y cuello',           'Carcinoma escamoso y tumores de glándulas salivales', 60, 'published', 'human'),
  ('sarcomas',      'Sarcomas y GIST',           'Partes blandas, óseos y GIST',                      70, 'published', 'human'),
  ('melanoma',      'Melanoma y piel',           'Melanoma y carcinomas cutáneos',                    80, 'published', 'human'),
  ('snc',           'Sistema nervioso central',  'Gliomas y metástasis cerebrales',                   90, 'published', 'human'),
  ('toxicidades',   'Toxicidades y urgencias',   'irAEs, TKIs, ADCs, quimioterapia y urgencias oncológicas', 100, 'published', 'human');

with b as (select id from public.blocks where slug = 'mama')
insert into public.pathologies (block_id, slug, name, sort, status, origin)
select b.id, v.slug, v.name, v.sort, 'in_review', 'human'
from b, (values
  ('her2-positivo',  'Cáncer de mama HER2+',                    10),
  ('rh-positivo',    'Cáncer de mama RH+ / HER2−',              20),
  ('triple-negativo','Cáncer de mama triple negativo',          30)
) as v(slug, name, sort);

insert into public.scenarios (pathology_id, slug, name, subtype, stage, setting, sort, status, origin)
select p.id, v.slug, v.name, v.subtype, v.stage, v.setting, v.sort, 'in_review', 'human'
from public.pathologies p
join (values
  ('her2-positivo',   'her2-temprano',        'HER2+ temprano: neoadyuvancia y adyuvancia', 'HER2+ (RH+ o RH−)', 'I–III',  'perioperative', 10),
  ('her2-positivo',   'her2-metastasico',     'HER2+ metastásico',                          'HER2+',             'IV',     'first_line',    20),
  ('rh-positivo',     'rh-adyuvante',         'RH+/HER2− temprano',                         'RH+ / HER2−',       'I–III',  'adjuvant',      10),
  ('rh-positivo',     'rh-metastasico',       'RH+/HER2− metastásico',                      'RH+ / HER2−',       'IV',     'first_line',    20),
  ('triple-negativo', 'tn-temprano',          'Triple negativo temprano',                   'RH− / HER2−',       'I–III',  'perioperative', 10),
  ('triple-negativo', 'tn-metastasico',       'Triple negativo metastásico',                'RH− / HER2−',       'IV',     'first_line',    20)
) as v(pslug, slug, name, subtype, stage, setting, sort) on v.pslug = p.slug;

-- Fuentes candidatas: el editor decide cuáles se autorizan
insert into public.content_sources (kind, name, version, url, authorized, notes) values
  ('guideline', 'NCCN Guidelines: Breast Cancer', null, 'https://www.nccn.org/guidelines/category_1', false, 'Confirmar versión vigente antes de autorizar'),
  ('guideline', 'ESMO Clinical Practice Guidelines: Early Breast Cancer', null, 'https://www.esmo.org/guidelines', false, 'Confirmar versión vigente antes de autorizar'),
  ('guideline', 'ESMO Clinical Practice Guidelines: Metastatic Breast Cancer', null, 'https://www.esmo.org/guidelines', false, 'Confirmar versión vigente antes de autorizar');
