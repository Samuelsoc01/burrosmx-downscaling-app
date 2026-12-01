import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Card, ChipRow, DeltaBar, s } from '../components/ui';
import { C, VARS, REF, fmt, fmtDelta } from '../theme';
import { P17A } from '../data/p17a';

// Candidatos y alphas por variable congelados para el cierre (P17A-05A, exploratorio sobre F1)
export const CANDIDATES = [
  { id: 'E03', alphas: [0, 0.10, 0.75, 0] },
  { id: 'E11', alphas: [0, 0.35, 0.075, 0.10] },
  { id: 'E02', alphas: [0, 0.35, 0.25, 0] },
];
const METRICS = [{ value: 'dScore', label: 'Δ score' }, { value: 'dWind', label: 'Δ wind' }, { value: 'dLike', label: 'Δ like' }, { value: 'dWindLike', label: 'Δ wind_like' }];

export default function AlphaScreen({ expId, setExpId }) {
  const [metric, setMetric] = useState('dScore');
  const e = P17A.experiments.find((x) => x.id === expId) || P17A.experiments[0];
  const max = Math.max(1e-9, ...e.sweep.map((r) => Math.abs(r[metric])));
  const d5 = P17A.d5;
  return (
    <View>
      <Card title="Curva de alpha común (F1)" subtitle="Datos reales de P17A-04 · una sola predicción residual reutilizada para cada alpha">
        <ChipRow options={P17A.experiments.map((x) => x.id)} value={e.id} onChange={setExpId} />
        <ChipRow options={METRICS} value={metric} onChange={setMetric} color={C.ink} />
        {e.sweep.map((r) => <DeltaBar key={r.a} label={`α = ${r.a}`} value={r[metric]} max={max} right={fmtDelta(r[metric], 6)} />)}
        <Text style={s.small}>{e.id}: {e.arch} {e.width}, {e.features}. α = 0 reproduce D5 exactamente.</Text>
      </Card>

      <Card title="RMSE por variable con α = 1 frente a D5" subtitle="negativo = la corrección completa ayuda en esa variable">
        {VARS.map((v, i) => {
          const r1 = e.sweep.find((r) => r.a === 1).rmse[i];
          const dn = (r1 - d5.rmseF1[i]) / REF[i];
          return <DeltaBar key={v} label={v} value={-dn} max={0.05} right={fmtDelta(dn, 4)} />;
        })}
        <Text style={s.small}>Δ RMSE / REF (en la barra, a la derecha = mejora).</Text>
      </Card>

      <Card title="Candidatos congelados para el cierre" subtitle="alphas por variable elegidos en P17A-05A (exploratorio F1, oracle)">
        {CANDIDATES.map((c) => (
          <Text key={c.id} style={[s.mono, { marginVertical: 3 }]}>
            {c.id}  α = [{c.alphas.map((a, i) => `${VARS[i]} ${a}`).join(', ')}]
          </Text>
        ))}
        <Text style={s.small}>Su evaluación en F0 y en Kaggle se registra en la pestaña Entregas cuando esté disponible.</Text>
      </Card>
    </View>
  );
}
