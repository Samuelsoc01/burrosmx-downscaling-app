import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { C } from '../theme';

export function Card({ title, subtitle, children, style }) {
  return (
    <View style={[s.card, style]}>
      {title ? <Text style={s.cardTitle}>{title}</Text> : null}
      {subtitle ? <Text style={s.cardSub}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

export function Chip({ label, active, onPress, color = C.primary }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, active && { backgroundColor: color, borderColor: color }]}>
      <Text style={[s.chipText, active && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}

export function ChipRow({ options, value, onChange, color }) {
  return (
    <View style={s.row}>
      {options.map((o) => (
        <Chip key={String(o.value ?? o)} label={o.label ?? String(o)} active={(o.value ?? o) === value}
              onPress={() => onChange(o.value ?? o)} color={color} />
      ))}
    </View>
  );
}

// Selector paso a paso sobre una lista discreta de valores (sin dependencias de sliders).
export function Stepper({ label, values, value, onChange, format = (v) => v }) {
  const i = values.indexOf(value);
  const go = (d) => onChange(values[Math.max(0, Math.min(values.length - 1, i + d))]);
  return (
    <View style={s.stepper}>
      <Text style={s.stepLabel}>{label}</Text>
      <Pressable onPress={() => go(-1)} style={s.stepBtn}><Text style={s.stepBtnText}>−</Text></Pressable>
      <Text style={s.stepValue}>{format(value)}</Text>
      <Pressable onPress={() => go(1)} style={s.stepBtn}><Text style={s.stepBtnText}>+</Text></Pressable>
    </View>
  );
}

// Barra horizontal centrada en cero (valores positivos a la derecha).
export function DeltaBar({ label, value, max, right }) {
  const w = max > 0 ? Math.min(1, Math.abs(value) / max) * 50 : 0;
  const pos = value >= 0;
  return (
    <View style={s.barRow}>
      <Text style={s.barLabel}>{label}</Text>
      <View style={s.barTrack}>
        <View style={s.barAxis} />
        <View style={[s.barFill, { width: `${w}%`, backgroundColor: pos ? C.good : C.bad }, pos ? { left: '50%' } : { right: '50%' }]} />
      </View>
      <Text style={[s.barValue, { color: pos ? C.good : C.bad }]}>{right}</Text>
    </View>
  );
}

export function Stat({ label, value, tone }) {
  return (
    <View style={s.stat}>
      <Text style={[s.statValue, tone && { color: tone }]}>{value}</Text>
      <Text style={s.statLabel}>{label}</Text>
    </View>
  );
}

export function Badge({ text, tone = C.sub }) {
  return <Text style={[s.badge, { color: tone, borderColor: tone }]}>{text}</Text>;
}

export const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: C.line },
  cardTitle: { fontSize: 16, fontWeight: '700', color: C.ink },
  cardSub: { fontSize: 12, color: C.sub, marginTop: 2, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 4 },
  chip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, borderWidth: 1, borderColor: C.line, backgroundColor: '#fff' },
  chipText: { fontSize: 12, color: C.ink, fontWeight: '600' },
  stepper: { flexDirection: 'row', alignItems: 'center', marginVertical: 3 },
  stepLabel: { width: 70, fontSize: 13, color: C.ink, fontWeight: '600' },
  stepBtn: { width: 32, height: 28, borderRadius: 8, backgroundColor: C.bg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line },
  stepBtnText: { fontSize: 18, color: C.ink },
  stepValue: { width: 64, textAlign: 'center', fontSize: 13, fontVariant: ['tabular-nums'], color: C.ink },
  barRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 3 },
  barLabel: { width: 74, fontSize: 12, color: C.ink },
  barTrack: { flex: 1, height: 12, backgroundColor: C.bg, borderRadius: 6, overflow: 'hidden' },
  barAxis: { position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, backgroundColor: C.sub },
  barFill: { position: 'absolute', top: 0, bottom: 0 },
  barValue: { width: 82, textAlign: 'right', fontSize: 11, fontVariant: ['tabular-nums'] },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 6 },
  statValue: { fontSize: 18, fontWeight: '700', color: C.ink, fontVariant: ['tabular-nums'] },
  statLabel: { fontSize: 11, color: C.sub, textAlign: 'center' },
  badge: { alignSelf: 'flex-start', fontSize: 11, borderWidth: 1, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 1, marginTop: 4, overflow: 'hidden' },
  p: { fontSize: 13, color: C.ink, lineHeight: 19, marginTop: 4 },
  small: { fontSize: 11, color: C.sub, marginTop: 4 },
  mono: { fontFamily: 'monospace', fontSize: 12, color: C.ink },
});
