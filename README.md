# AndesSAR AI · prototipo móvil

**Inteligencia meteorológica para operaciones de búsqueda y rescate.**

App en React Native (Expo) que lleva a celular y tablet el prototipo de AndesSAR AI para la Hackathon IA PUCP 2026.
El modelo del equipo transforma pronósticos GFS de ~27 km (cuadrícula 17 × 13) en mapas de 3 km (70 × 35) para la
Cordillera Blanca, Áncash: temperatura a 2 m, humedad relativa y viento a 10 m (componentes U y V).

> Modo demostración: todos los valores meteorológicos son **simulados** y no corresponden a pronósticos reales.
> La aplicación no localiza personas, no garantiza la seguridad de una operación, no autoriza vuelos y no sustituye
> el criterio de los profesionales de rescate.

## Probarla

Requisitos: Node.js 22 o superior y la app **Expo Go** en el teléfono.

```bash
npm install
npx expo install --fix   # alinea react-native-svg y safe-area-context con el SDK de Expo instalado
npx expo start           # escanea el QR con Expo Go (o pulsa "w" para abrirla en el navegador)
```

## Pantallas

| Sección | Qué permite |
| --- | --- |
| **Inicio** | Nueva misión, acceso al mapa, misión activa y misiones recientes. |
| **Misiones** | Buscador, filtro activas / finalizadas, detalle, activar misión y crear una nueva en 3 pasos (información general, área de búsqueda con última ubicación conocida y polígono, configuración operativa con umbrales). |
| **Mapa** | Mapa topográfico ilustrativo, capas de temperatura, humedad, viento (con flechas) y elevación; **GFS 27 km vs AndesSAR AI 3 km** con divisor deslizante; sectores A, B y C; panel inferior por sector; línea temporal de 24 h (UTC−5) con reproducción. |
| **Análisis** | Evolución por sector (GFS vs IA o entre sectores), umbrales editables con intervalos resaltados, cambios relevantes, apoyo para **drones** (viento a 10 m y temperatura frente a los límites del operador) e **informe** de misión que se comparte como texto. |

El estado de los datos (en línea, guardado para consulta y antigüedad) se abre desde el ícono de conexión de la barra superior.
Ahí mismo hay controles de **modo demostración** para simular la pérdida de conexión y datos guardados antiguos.

En pantallas anchas (tablet o navegador) la navegación pasa a una barra lateral y el detalle del sector a un panel derecho.

## Estructura

```
App.js                         contenedor, navegación por secciones y diseño adaptable
src/theme.js                   paleta y estilos base
src/state.js                   estado global (misión activa, hora, capa, sector, umbrales…)
src/data/sim.js                fuente única de datos simulados: relieve, 24 h de campos, bloques GFS,
                               estadísticas por sector y observaciones
src/data/images.js             relieve y campos como PNG generados en JavaScript (sin dependencias)
src/data/missions.js           misiones ficticias de demostración
src/components/                mapa (MapCanvas), gráfica, iconos, barra superior, navegación, estado de datos…
src/screens/                   Inicio, Misiones, Nueva misión, Mapa y Análisis
```

Dependencias: `expo`, `react`, `react-native`, `react-native-svg` y `react-native-safe-area-context`.

## Cómo seguir

- **Pronósticos reales:** sustituir `data()` en `src/data/sim.js` por los campos exportados del modelo (70 × 35 por hora y
  variable) y los bloques GFS de entrada; el resto de la app consume esa misma estructura.
- **Servicio de inferencia:** servir las predicciones desde una API y guardarlas en el dispositivo para la consulta sin conexión.

## Autor

Samuel ([@Samuelsoc01](https://github.com/Samuelsoc01)) · Hackathon IA PUCP 2026.
