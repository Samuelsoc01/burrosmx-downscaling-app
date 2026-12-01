import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C, diverging, sequential } from '../theme';

// Mapa de celdas con Views (sin librerías de gráficos). values: arreglo plano rows×cols, fila 0 = norte.
function HeatmapBase({ values, rows, cols, cell = 9, mode = 'seq', range, title, unit = '' }) {
  let lo = range ? range[0] : Infinity, hi = range ? range[1] : -Infinity;
  if (!range) for (const v of values) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const amax = Math.max(Math.abs(lo), Math.abs(hi)) || 1;
  const color = (v) => (mode === 'div' ? diverging(v / amax) : sequential(hi > lo ? (v - lo) / (hi - lo) : 0.5));
  const grid = [];
  for (let i = 0; i < rows; i++) {
    const row = [];
    for (let j = 0; j < cols; j++) row.push(<View key={j} style={{ width: cell, height: cell, backgroundColor: color(values[i * cols + j]) }} />);
    grid.push(<View key={i} style={st.row}>{row}</View>);
  }
  return (
    <View style={st.wrap}>
      {title ? <Text style={st.title}>{title}</Text> : null}
      <View style={st.frame}>{grid}</View>
      <Text style={st.legend}>
        {mode === 'div' ? `±${amax.toFixed(2)} ${unit}` : `${lo.toFixed(1)} – ${hi.toFixed(1)} ${unit}`}
      </Text>
    </View>
  );
}

export const Heatmap = memo(HeatmapBase);

const st = StyleSheet.create({
  wrap: { alignItems: 'center', marginHorizontal: 4 },
  title: { fontSize: 12, fontWeight: '700', color: C.ink, marginBottom: 4 },
  frame: { borderWidth: 1, borderColor: C.line },
  row: { flexDirection: 'row' },
  legend: { fontSize: 10, color: C.sub, marginTop: 3, fontVariant: ['tabular-nums'] },
});
