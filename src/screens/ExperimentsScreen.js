import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Card, DeltaBar, ChipRow, Badge, s } from '../components/ui';
import { C, VARS, fmt, fmtDelta } from '../theme';
import { P17A } from '../data/p17a';

const SORTS = [{ value: 'id', label: 'ID' }, { value: 'delta', label: 'Δ α=1' }, { value: 'params', label: 'Parámetros' }];

export default function ExperimentsScreen({ onOpen }) {
  const [sort, setSort] = useState('id');
  const ex = [...P17A.experiments].sort((a, b) => (sort === 'delta' ? b.deltaA1 - a.deltaA1 : sort === 'params' ? a.params - b.params : a.id.localeCompare(b.id)));
  const max = Math.max(...ex.map((e) => Math.abs(e.deltaA1)));
  return (
    <View>
      <Card title="Primera tanda E01–E12 (P17A-04)" subtitle="Datos reales · F1 = selección experimental, no leaderboard">
        <Text style={s.p}>Las 12 redes eligieron la época 1 y alpha 0: aplicar el corrector completo (α = 1) empeoró F1 en todas.</Text>
        <ChipRow options={SORTS} value={sort} onChange={setSort} color={C.ink} />
        {ex.map((e) => <DeltaBar key={e.id} label={e.id} value={e.deltaA1} max={max} right={fmtDelta(e.deltaA1, 4)} />)}
        <Text style={s.small}>Δ score F1 respecto a D5 con α = 1 (izquierda = peor).</Text>
      </Card>
      {ex.map((e) => (
        <Pressable key={e.id} onPress={() => onOpen(e.id)}>
          <Card title={`${e.id} · ${e.arch} ${e.width} · ${e.features}`}>
            <Text style={s.small}>
              corrige {e.outVars.join(', ')} · {e.params.toLocaleString('es-MX')} parámetros · {e.epochs} épocas (mejor {e.bestEpoch}) · {fmt(e.minutes * 60, 0)} s en T4 · {fmt(e.gpuMiB, 0)} MiB
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Badge text={`α seleccionado ${e.alphaSelected}`} tone={C.sub} />
              <Badge text="ver curva de alpha →" tone={C.primary} />
            </View>
          </Card>
        </Pressable>
      ))}
    </View>
  );
}
