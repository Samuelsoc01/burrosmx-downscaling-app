import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card, ChipRow, Stepper, Stat, s } from '../components/ui';
import { Heatmap } from '../components/Heatmap';
import { C, VARS, UNITS, fmt, fmtDelta } from '../theme';
import { ROWS, COLS, makeFields, applyAlpha, rmse } from '../data/synthetic';

const ALPHAS = [0, 0.05, 0.1, 0.25, 0.35, 0.5, 0.75, 1];
const HOURS = [0, 3, 6, 9, 12, 15, 18, 21];
const REGIMES = [{ value: 0, label: 'débil/oeste' }, { value: 1, label: 'débil/este' }, { value: 2, label: 'fuerte/oeste' }, { value: 3, label: 'fuerte/este' }];
const LAYERS = [{ value: 'gfs', label: 'GFS grueso' }, { value: 'base', label: 'Base D5' }, { value: 'corr', label: 'Corrección' },
                { value: 'final', label: 'Final' }, { value: 'err', label: 'Error final' }];

export default function MapScreen() {
  const [v, setV] = useState(1);
  const [hour, setHour] = useState(12);
  const [regime, setRegime] = useState(1);
  const [layer, setLayer] = useState('final');
  const [alphas, setAlphas] = useState([0, 0.35, 0.25, 0]);
  const F = useMemo(() => makeFields(hour, regime), [hour, regime]);
  const P = useMemo(() => applyAlpha(F.base, F.resid, alphas), [F, alphas]);
  const rB = rmse(F.base[v], F.truth[v]), rP = rmse(P[v], F.truth[v]);
  const values = { gfs: F.gfs[v], base: F.base[v], corr: P[v].map((x, k) => x - F.base[v][k]), final: P[v], err: P[v].map((x, k) => x - F.truth[v][k]) }[layer];
  const div = layer === 'corr' || layer === 'err';
  return (
    <View>
      <Card title="Mapa interactivo" subtitle="DATOS SINTÉTICOS de demostración: ilustran el flujo, no son resultados del concurso">
        <Text style={s.small}>Variable</Text>
        <ChipRow options={VARS.map((x, i) => ({ value: i, label: x }))} value={v} onChange={setV} />
        <Text style={s.small}>Capa</Text>
        <ChipRow options={LAYERS} value={layer} onChange={setLayer} color={C.ink} />
        <Text style={s.small}>Régimen de viento</Text>
        <ChipRow options={REGIMES} value={regime} onChange={setRegime} color={C.warn} />
        <Stepper label="Hora UTC" values={HOURS} value={hour} onChange={setHour} format={(h) => `${String(h).padStart(2, '0')}:00`} />
      </Card>

      <Card>
        <ScrollView horizontal contentContainerStyle={{ justifyContent: 'center', flexGrow: 1 }}>
          <Heatmap values={values} rows={ROWS} cols={COLS} cell={9} mode={div ? 'div' : 'seq'} unit={UNITS[v]}
                   title={`${VARS[v]} · ${LAYERS.find((l) => l.value === layer).label}`} />
        </ScrollView>
        <Text style={[s.small, { textAlign: 'center' }]}>Norte arriba · rejilla demo {ROWS}×{COLS} (la real es 70×35)</Text>
      </Card>

      <Card title="Alpha por variable" subtitle="0 = no aplicar la corrección; 1 = aplicarla completa">
        {VARS.map((name, c) => (
          <Stepper key={name} label={`α ${name}`} values={ALPHAS} value={alphas[c]}
                   onChange={(a) => setAlphas((prev) => prev.map((x, k) => (k === c ? a : x)))} format={(a) => a.toFixed(2)} />
        ))}
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <Stat label={`RMSE base (${UNITS[v]})`} value={fmt(rB, 3)} />
          <Stat label={`RMSE final (${UNITS[v]})`} value={fmt(rP, 3)} />
          <Stat label="cambio" value={fmtDelta(rP - rB, 3)} tone={rP <= rB ? C.good : C.bad} />
        </View>
        <Text style={s.small}>Con alpha 0 la variable queda idéntica a la base (salvo el recorte de RH).</Text>
      </Card>
    </View>
  );
}
