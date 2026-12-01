# BurrosMX Downscaling · prototipo móvil

Prototipo en React Native (Expo) de la idea de P17A: base D5 + corrector residual + alpha por variable para bajar el GFS
(17×13) a la resolución del WRF (70×35). Sirve para que el equipo vea la app, juegue con ella y construya sobre ella el producto real.

## Probarla

Requisitos: Node.js 22 o superior y la app **Expo Go** en el teléfono.

```bash
npm install
npx expo install --fix   # alinea las versiones con el SDK de Expo instalado
npx expo start           # escanea el QR con Expo Go (o pulsa "w" para abrirla en el navegador)
```

## Qué contiene

| Pestaña | Contenido | Datos |
| --- | --- | --- |
| Inicio | Idea del producto, base D5 y estado de P17A | reales (scores D5 F2/F1) |
| Mapa | Capas GFS → base → corrección → final; alpha por variable, hora y régimen | **sintéticos de demostración** |
| Experimentos | E01–E12 de P17A-04, ordenables | reales |
| Alpha | Curva de alpha común por experimento; candidatos E03/E11/E02 | reales |
| Entregas | Las 4 submissions, validaciones y campo para anotar el score de Kaggle | F0 pendiente (no se inventa) |

Los scores F1 son de selección experimental (no leaderboard). F0 aparece como "pendiente" hasta que se cargue el resultado real.

## Estructura (solo código fuente; sin carpetas nativas ni dependencias extra)

```
App.js                     navegación por pestañas (sin librerías de navegación)
src/theme.js               colores, escalas y constantes (VARS, REF)
src/components/ui.js       tarjetas, chips, selector por pasos, barras
src/components/Heatmap.js  mapa de celdas con Views
src/data/p17a.js           resultados reales de P17A-04 (≈13 KB)
src/data/synthetic.js      campos sintéticos del mapa
src/screens/*.js           pantallas
```

Dependencias: solo `expo`, `react` y `react-native`. `node_modules/`, `.expo/`, `android/` e `ios/` están en `.gitignore`.

## Cómo seguir

- **Datos reales:** reemplazar el objeto de `src/data/p17a.js` por un JSON exportado desde Colab con el mismo formato, y los `null`
  de `F0_RESULTS` en `src/screens/DeliveryScreen.js` por los resultados de `p17a_final_f0_metrics.csv`.
- **Mapas reales:** exportar campos reducidos (p. ej. una hora, 70×35, float16 o enteros escalados) y sustituir `makeFields`.
- **Producto:** servir predicciones desde una API (la inferencia de PyTorch no corre en el teléfono) y consumirla desde las pantallas.
