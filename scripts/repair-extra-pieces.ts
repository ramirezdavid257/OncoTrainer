import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

async function repairExtra() {
  const sb = createPipelineSupabaseClient();

  const updatesTrials = [
    {
      shortId: '2fb0362a',
      key_results:
        'La mediana de PFS fue significativamente superior en el grupo abemaciclib (28.2 meses vs 14.8 meses; HR 0.54; IC 95 % 0.42–0.70; p < 0.001). Tasa de respuesta objetiva del 59 % en pacientes con enfermedad medible.'
    },
    {
      shortId: '1d2892b5',
      key_results:
        'La mediana de PFS fue de 13.2 meses con T-DXd frente a 8.1 meses con quimioterapia (HR 0.62; IC 95 % 0.51–0.75; p < 0.001). Los resultados fueron consistentes en la población con expresión ultra-baja de HER2 (IHC >0 a <1+; PFS 13.2 vs 8.3 meses; HR 0.78; IC 95 % 0.50–1.21).'
    },
    {
      shortId: 'a3941e85',
      key_results:
        'La mediana de PFS fue significativamente superior con Dato-DXd (6.9 meses vs 4.9 meses con quimioterapia; HR 0.63; IC 95 % 0.52–0.76; p < 0.001). Menor incidencia de eventos adversos grado ≥3 (21 % vs 45 %). Estomatitis y sequedad ocular requirieron profilaxis con enjuagues de dexametasona.'
    }
  ];

  const { data: trials } = await sb.from('trials').select('id');
  for (const ut of updatesTrials) {
    const t = trials?.find(x => x.id.startsWith(ut.shortId));
    if (t) {
      await sb.from('trials').update({ key_results: ut.key_results, updated_at: new Date().toISOString() }).eq('id', t.id);
      console.log(`Repaired extra trial ${ut.shortId}`);
    }
  }

  const updatesQuestions = [
    {
      shortId: 'f0ffc989',
      rationale:
        'El ensayo de fase III de no inferioridad PERSEPHONE (4088 pacientes) demostró que 6 meses de trastuzumab adyuvante no es inferior a 12 meses (supervivencia libre de enfermedad a 4 años 89.4 % vs 89.8 %; HR 1.07; IC 90 % 0.93–1.24), con una reducción a la mitad de la cardiotoxicidad (4 % vs 8 %; p < 0.0001). Esta evidencia es decisiva para la toma de decisiones éticas y médicas en centros con limitaciones asistenciales o ante toxicidad intercurrente.'
    },
    {
      shortId: '4e289f62',
      rationale:
        'Los algoritmos de seguridad cardíaca de los ensayos NSABP B-31 y HERA establecen que ante una caída de la FEVI por debajo del límite institucional normal (usualmente <50 %) con una disminución ≥10 puntos desde la basal, el trastuzumab debe suspenderse temporalmente. La disfunción miocárdica por trastuzumab no se asocia a daño ultraestructural grave y revierte en la mayoría de los casos tras la suspensión y el soporte médico, permitiendo el reinicio seguro en la mayoría de las pacientes.'
    }
  ];

  const { data: questions } = await sb.from('questions').select('id');
  for (const uq of updatesQuestions) {
    const q = questions?.find(x => x.id.startsWith(uq.shortId));
    if (q) {
      await sb.from('questions').update({ rationale: uq.rationale, updated_at: new Date().toISOString() }).eq('id', q.id);
      console.log(`Repaired extra question ${uq.shortId}`);
    }
  }
}

repairExtra().catch(console.error);
