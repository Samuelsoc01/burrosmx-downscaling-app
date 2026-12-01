// AndesSAR AI — Inteligencia meteorológica para operaciones de búsqueda y rescate
import React from 'react';
import { View, StatusBar, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/state';
import { C } from './src/theme';
import TopBar from './src/components/TopBar';
import { BottomNav, SideNav } from './src/components/Nav';
import StatusSheet from './src/components/StatusSheet';
import OfflineBanner from './src/components/OfflineBanner';
import Toast from './src/components/Toast';
import HomeScreen from './src/screens/HomeScreen';
import MissionsScreen from './src/screens/MissionsScreen';
import NewMissionScreen from './src/screens/NewMissionScreen';
import MapScreen from './src/screens/MapScreen';
import AnalysisScreen from './src/screens/AnalysisScreen';

function Shell() {
  const { s } = useApp();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const wide = width >= 768;
  const Screen = { home: HomeScreen, missions: MissionsScreen, wizard: NewMissionScreen, map: MapScreen, analysis: AnalysisScreen }[s.view];
  return (
    <View style={[st.root, { paddingTop: insets.top, paddingLeft: insets.left, paddingRight: insets.right }]}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />
      <View style={st.row}>
        {wide ? <SideNav /> : null}
        <View style={st.main}>
          <TopBar wide={wide} />
          <OfflineBanner />
          <View style={st.content}>
            <Screen wide={wide} />
          </View>
          {!wide && s.view !== 'wizard' ? <BottomNav bottomInset={insets.bottom} /> : null}
          {(wide || s.view === 'wizard') && insets.bottom ? <View style={{ height: insets.bottom, backgroundColor: C.white }} /> : null}
        </View>
      </View>
      <StatusSheet />
      <Toast />
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Shell />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.white },
  row: { flex: 1, flexDirection: 'row' },
  main: { flex: 1, minWidth: 0, backgroundColor: C.bg },
  content: { flex: 1, minHeight: 0 },
});
