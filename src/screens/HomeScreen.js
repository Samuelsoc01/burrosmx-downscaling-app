import React from 'react';
import { View, Text } from 'react-native';
import { Card, Stat, Badge, s } from '../components/ui';
import { C, fmt } from '../theme';
import { P17A } from '../data/p17a';

const PHASES = [
  ['P17A-00', 'Auditoría del repositorio y de las predicciones OOF', 'completada'],
  ['P17A-01', 'Bases congeladas D5 y R8 + características 28/54', 'completada'],
  ['P17A-02', 'Arquitecturas, entrenamiento y pruebas en CPU', 'completada'],
  ['P17A-03', 'Validación CUDA, checkpoints y benchmark en T4', 'completada'],
  ['P17A-04', 'Primera tanda E01–E12 (época 1, alpha 0)', 'completada'],
  ['P17A-05A', 'Diagnóstico de residuos y alpha por variable', 'completada'],
  ['Final', 'Diagnóstico F0, modelos finales y 4 submissions', 'pendiente de resultados'],
];

export default function HomeScreen() {
  const d5 = P17A.d5;
  return (
    <View>
      <Card title="Downscaling meteorológico con corrección residual" subtitle="Prototipo BurrosMX · Hackathon IA PUCP 2026">
        <Text style={s.p}>
          El GFS llega en una rejilla gruesa (17×13). El producto entrega RH, T, U y V a la resolución del WRF (70×35).
        </Text>
        <Text style={s.p}>
          1. <Text style={{ fontWeight: '700' }}>Base D5</Text>: promedio de 5 redes del equipo (peso 0.2 cada una).{'\n'}
          2. <Text style={{ fontWeight: '700' }}>Corrector residual</Text>: una red pequeña predice el error que le queda a la base.{'\n'}
          3. <Text style={{ fontWeight: '700' }}>Alpha por variable</Text>: decide cuánto de esa corrección se aplica.
        </Text>
        <Text style={[s.mono, { marginTop: 8 }]}>P_final = P_base + α_v · r̂_norm · REF_v</Text>
        <Text style={s.small}>REF = [25.360, 2.0652, 2.6776, 2.0876] · RH recortada a [0, 100]</Text>
      </Card>

      <Card title="Base D5 (sin corrección)" subtitle={`composition_id ${d5.compositionId} · métrica canónica float64`}>
        <View style={{ flexDirection: 'row' }}>
          <Stat label="score F2" value={fmt(d5.f2, 4)} />
          <Stat label="score F1" value={fmt(d5.f1, 4)} />
          <Stat label="wind F1" value={fmt(d5.windF1, 4)} />
          <Stat label="like F1" value={fmt(d5.likeF1, 4)} />
        </View>
        <Text style={s.small}>score = 1 − media(RMSE_v / REF_v) en horas UTC múltiplo de 3. F1 = 1–15 jun 2024 (selección); F2 = 16–31 may.</Text>
        <Text style={s.small}>Integrantes: {d5.members.join(', ')}</Text>
      </Card>

      <Card title="Estado de la investigación P17A">
        {PHASES.map(([id, desc, st]) => (
          <View key={id} style={{ flexDirection: 'row', alignItems: 'flex-start', marginVertical: 4 }}>
            <Text style={{ width: 70, fontWeight: '700', color: C.ink, fontSize: 12 }}>{id}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, color: C.ink }}>{desc}</Text>
              <Badge text={st} tone={st === 'completada' ? C.good : C.warn} />
            </View>
          </View>
        ))}
      </Card>
    </View>
  );
}
