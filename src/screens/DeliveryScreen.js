import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { Card, Badge, s } from '../components/ui';
import { C, fmtDelta } from '../theme';
import { CANDIDATES } from './AlphaScreen';

// Resultados F0 y Kaggle: se completan cuando existan (no se inventan). Reemplazar null por el valor real.
const F0_RESULTS = { D5: null, E03: null, E11: null, E02: null };
const SUBMISSIONS = [
  { id: 'D5', file: 'submission_p17a_d5_baseline.csv', desc: 'Base D5 sin corrección (referencia para medir los correctores)' },
  ...CANDIDATES.map((c) => ({ id: c.id, file: `submission_p17a_${c.id.toLowerCase()}.csv`, desc: `D5 + corrector ${c.id}, α = [${c.alphas.join(', ')}]` })),
];
const CHECKS = ['columnas id,RH,T,U,V', '646800 filas e ids únicos', 'ids = sample_submission', 'horas UTC múltiplo de 3',
                'valores finitos', 'RH en [0, 100]', 'variables con α = 0 idénticas a la base'];

export default function DeliveryScreen() {
  const [kaggle, setKaggle] = useState({});
  const base = parseFloat(kaggle.D5);
  return (
    <View>
      <Card title="Submissions del cierre P17A" subtitle="Generadas por BurrosMX_P17A_Final.ipynb · no se envían automáticamente a Kaggle">
        {SUBMISSIONS.map((sub) => {
          const v = parseFloat(kaggle[sub.id]);
          return (
            <View key={sub.id} style={{ marginVertical: 6, borderTopWidth: 1, borderTopColor: C.line, paddingTop: 6 }}>
              <Text style={s.mono}>{sub.file}</Text>
              <Text style={s.small}>{sub.desc}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <Text style={{ fontSize: 12, color: C.ink, width: 110 }}>F0 diagnóstico:</Text>
                <Badge text={F0_RESULTS[sub.id] === null ? 'pendiente' : String(F0_RESULTS[sub.id])} tone={F0_RESULTS[sub.id] === null ? C.warn : C.ink} />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                <Text style={{ fontSize: 12, color: C.ink, width: 110 }}>Score Kaggle:</Text>
                <TextInput value={kaggle[sub.id] || ''} onChangeText={(t) => setKaggle((k) => ({ ...k, [sub.id]: t }))} placeholder="anotar"
                           keyboardType="decimal-pad" style={{ borderWidth: 1, borderColor: C.line, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2, width: 90, fontSize: 12 }} />
                {sub.id !== 'D5' && Number.isFinite(v) && Number.isFinite(base) ? (
                  <Text style={{ marginLeft: 8, fontSize: 12, color: v >= base ? C.good : C.bad }}>{fmtDelta(v - base, 5)} vs D5</Text>
                ) : null}
              </View>
            </View>
          );
        })}
        <Text style={s.small}>Los scores que anotes aquí solo viven en esta sesión de la app.</Text>
      </Card>
      <Card title="Validaciones de cada CSV">
        {CHECKS.map((c) => <Text key={c} style={s.p}>✓ {c}</Text>)}
      </Card>
      <Card title="Advertencias metodológicas">
        <Text style={s.p}>• F1 eligió época y alpha: sus scores son optimistas.</Text>
        <Text style={s.p}>• F0 es un diagnóstico posterior a la selección, no un test independiente.</Text>
        <Text style={s.p}>• En test, el corrector se aplica sobre la base full (entrenada con todo el train), que puede tener otro patrón de error que las predicciones OOF.</Text>
      </Card>
    </View>
  );
}
