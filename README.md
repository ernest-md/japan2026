# Japón, juntos · 2026—27

Planificador visual de nuestra luna de miel, basado en los dos documentos de DOCS.

## Abrir la aplicación

Desde esta carpeta: `python -m http.server 8080`

Abre http://localhost:8080. No hay que compilar ni instalar dependencias para utilizarla.

## Qué incluye

- Portada fotográfica y tarjetas de las siete bases.
- Imágenes locales de Wikimedia Commons, ampliables, con créditos y enlaces a las licencias.
- Mapa esquemático Leaflet / Instituto Geográfico de Japón (GSI) del viaje completo. La vista inicial es Día a día: galería de fotos, mapa interactivo con paradas numeradas y tramos que abren directamente en Google Maps.
- Alternativas en la agenda para las visitas flexibles.
- Agenda de 23 días: horarios, fotografías, lugares y enlaces a Google Maps.
- Enlaces entre paradas para consultar los recorridos y transportes reales.
- Selector de fecha, acceso al día actual de Japón y avance entre tramos guardado solo en el navegador.
- Traslados y pendientes por día; checklist de revisión en Preparativos.
- Fichas diarias HTML descargables, imprimibles y legibles sin conexión. La web y Google Maps sí requieren conexión.
- Favoritos y lugares visitados.
- Notas por día.
- Alojamiento y enlaces de hotel editables.
- Checklist de preparativos y enlaces oficiales.
- Documentos originales descargables.

Los datos personales se guardan solo en localStorage de este navegador: no se sincronizan entre dispositivos. Los enlaces compartidos incluyen la fecha. Las notas son locales.

## Actualizar DOCS

La vista Día a día usa `assets/daily-data.js`, preparada con la propuesta de orden entregada el 15 de diciembre y guías de Japonismo. `assets/final-plan.js` mantiene los alojamientos y lugares originales. La noche del 10 de enero queda por confirmar.

## Límites de los mapas

En el mapa general las líneas son esquemáticas: no representan trazados de carretera o tren, ni calculan tiempos. Las coordenadas identifican lugares de forma orientativa, no entradas precisas. Google Maps permite consultar el recorrido real. Los alojamientos se muestran por ciudad hasta que se indiquen sus datos.

Las fotos se sirven desde assets/photos y pueden mostrar otra estación del año. Los mapas necesitan conexión para cargar las teselas del Instituto Geográfico de Japón (GSI); las fuentes usan Google Fonts con alternativa del sistema. Los horarios y las reservas proceden de los documentos y deben confirmarse con los operadores.

## Verificación

`node --check app.js`

`node scripts/check.cjs`

Se incluye además scripts/browser-check.cjs para comprobar las vistas, mapas, búsqueda, filtros, almacenamiento y adaptación móvil con Playwright y Chrome. Para ejecutarlo: `npm install --prefix .qa --no-save playwright`, levantar el servidor en el puerto 8080 y ejecutar `node scripts/browser-check.cjs`. Las pruebas usan un perfil aislado y no tocan los datos de tu navegador.
