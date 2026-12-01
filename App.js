import React, { useRef, useState } from 'react';
import { View, Text, ScrollView, Pressable, StatusBar, StyleSheet, Platform } from 'react-native';
import { C } from './src/theme';
import HomeScreen from './src/screens/HomeScreen';
import MapScreen from './src/screens/MapScreen';
import ExperimentsScreen from './src/screens/ExperimentsScreen';
import AlphaScreen from './src/screens/AlphaScreen';
import DeliveryScreen from './src/screens/DeliveryScreen';

const TABS = [
  { key: 'home', label: 'Inicio' },
  { key: 'map', label: 'Mapa' },
  { key: 'exp', label: 'Experimentos' },
  { key: 'alpha', label: 'Alpha' },
  { key: 'out', label: 'Entregas' },
];

export default function App() {
  const [tab, setTab] = useState('home');
  const [expId, setExpId] = useState('E11');
  const scroll = useRef(null);
  const go = (k) => { setTab(k); scroll.current?.scrollTo({ y: 0, animated: false }); };
  return (
    <View style={st.root}>
      <StatusBar barStyle="dark-content" />
      <View style={st.header}>
        <Text style={st.brand}>BurrosMX</Text>
        <Text style={st.tag}>GFS 17×13 → WRF 70×35 · prototipo</Text>
      </View>
      <ScrollView ref={scroll} contentContainerStyle={st.content}>
        {tab === 'home' && <HomeScreen />}
        {tab === 'map' && <MapScreen />}
        {tab === 'exp' && <ExperimentsScreen onOpen={(id) => { setExpId(id); go('alpha'); }} />}
        {tab === 'alpha' && <AlphaScreen expId={expId} setExpId={setExpId} />}
        {tab === 'out' && <DeliveryScreen />}
      </ScrollView>
      <View style={st.tabbar}>
        {TABS.map((t) => (
          <Pressable key={t.key} onPress={() => go(t.key)} style={st.tab}>
            <Text style={[st.tabText, tab === t.key && st.tabActive]}>{t.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 48 },
  header: { paddingHorizontal: 16, paddingBottom: 8 },
  brand: { fontSize: 22, fontWeight: '800', color: C.ink },
  tag: { fontSize: 12, color: C.sub },
  content: { padding: 12, paddingBottom: 24 },
  tabbar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: C.line, backgroundColor: C.card, paddingBottom: Platform.OS === 'ios' ? 24 : 8 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10 },
  tabText: { fontSize: 12, color: C.sub, fontWeight: '600' },
  tabActive: { color: C.primary },
});
