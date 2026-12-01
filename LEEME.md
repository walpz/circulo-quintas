# Círculo de Quintas – app instalable (PWA)

Es tu mismo archivo, convertido en una app que se instala desde el navegador, queda como un
ícono en la pantalla de inicio, abre a pantalla completa y **funciona sin internet**.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Tu página (ya no necesita descargar nada de internet) |
| `manifest.webmanifest` | Nombre, colores e íconos de la app |
| `sw.js` | Guarda la app en el teléfono para usarla sin conexión |
| `icons/` | Íconos de la app (Android, iPhone y pestaña del navegador) |

> **Importante:** una app instalable debe estar publicada en una dirección **https://**.
> Si solo abres `index.html` con doble clic funciona como página normal, pero el navegador
> no ofrece instalarla. Publicarla es gratis y toma unos 5 minutos:

## 1) Publicarla gratis (elige una opción)

### Opción A – Netlify Drop (la más rápida)
1. Entra a **app.netlify.com/drop**.
2. **Crea una cuenta gratuita primero** (o inicia sesión). Si arrastras sin cuenta, el sitio
   queda protegido con una contraseña temporal hasta que lo reclames con una cuenta.
3. Arrastra **la carpeta completa** (la que contiene `index.html`, no el `.zip`).
4. Netlify te da una dirección tipo `https://nombre-aleatorio.netlify.app`. Esa es tu app.

### Opción B – GitHub Pages (queda con dirección estable)
1. Crea una cuenta gratuita en **github.com** y un repositorio **público** nuevo (p. ej. `circulo-quintas`).
2. **Add file → Upload files** y arrastra todo el contenido de la carpeta (incluida `icons`). **Commit changes**.
3. **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Espera 1–2 minutos. Tu app queda en `https://TU-USUARIO.github.io/circulo-quintas/`.

## 2) Instalarla en el teléfono

- **Android (Chrome):** abre la dirección → menú ⋮ → **Instalar aplicación** (o *Añadir a pantalla de inicio*).
- **iPhone (Safari):** abre la dirección → botón **Compartir** → **Añadir a pantalla de inicio**.
  (En iPhone tiene que ser desde Safari.)

Desde ahí se abre como cualquier app. La primera vez necesita internet; después funciona sin conexión.

## 3) Actualizarla más adelante

1. Reemplaza los archivos modificados en el sitio (Netlify: vuelve a arrastrar la carpeta; GitHub: sube los archivos).
2. En `sw.js`, cambia `const CACHE_VERSION = 'v2';` por `'v3'`, `'v4'`… cada vez que publiques cambios (esta versión ya trae `'v2'`).
3. Abre la app con internet y ciérrala; al abrirla de nuevo verás la versión nueva.

## Novedades de la versión 2

Todo lo anterior sigue igual; arriba a la izquierda hay un botón de **ajustes** y a la derecha uno de **favoritos**.
Debajo del buscador de acordes hay cinco tarjetas nuevas.

| Función | Dónde está y cómo se usa |
|---|---|
| **Escuchar notas, acordes y escalas** | Toca cualquier nota encendida del mástil para oírla. «▶ Escuchar escala» sube y baja la escala; «▶ Escuchar acorde» toca la mejor posición en guitarra. |
| **Teclado con inversiones** | Tarjeta *Teclado*, bajo el mástil de acordes: muestra el acorde elegido y sus inversiones (Fundamental, 1ª, 2ª y 3ª en acordes de 4 notas), con el nombre tipo `C/E`. Rojo = fundamental. Las teclas suenan al tocarlas. |
| **Posiciones del acorde** | Tarjeta *Posiciones en la guitarra*: hasta 6 diagramas con dedos, cejilla (barra), cuerdas mudas y traste inicial. Toca uno para oírlo. |
| **Progresiones** | Pop, años 50, blues de 12 compases, jazz ii–V–I, Canon, menores y andaluza, siempre en la tonalidad del círculo. También puedes escribir tus propios acordes (`Am F C G` o `Lam Fa Do Sol`). Se reproducen con piano (con conducción de voces y bajo) o con guitarra. |
| **Transponer** | Botones ± ½ tono en la tarjeta de progresiones: mueven la tonalidad del círculo (o respellan tus acordes escritos). |
| **Metrónomo** | 30–240 BPM, compases 2/4 a 6/8, acento en el primer tiempo y «Marcar tempo». Comparte el reloj con las progresiones. |
| **Afinador** | Activa el micrófono, toca una cuerda al aire y verás la nota y los *cents* (verde = afinada, ±5). Toca el nombre de una cuerda para oír su referencia. Sigue la afinación elegida. |
| **Ajustes** | Notación **Do Re Mi** o C D E (cambia todo: círculo, grados, mástiles, teclado, progresiones), **zurdo**, **afinaciones** (estándar, Drop D, medio tono abajo, un tono abajo, DADGAD, Open G, Open D), **capo** 0–9 y volumen. |
| **Favoritos** | Guarda la vista actual (tonalidad, escala y acorde) o una progresión. La app también recuerda tus ajustes y lo último que viste al cerrarla. |

Notas que conviene saber:
- El **afinador** necesita permiso de micrófono y que la app esté en `https://` (si no, el navegador lo bloquea).
- **iPhone:** si el interruptor lateral de silencio está activado, el sonido de la web puede no oírse; desactívalo o sube el volumen.
- Con **capo**, el 0 del mástil es la cejilla; los números bajo el mástil son los trastes reales. En progresiones aparece
  qué *formas* tocar con ese capo.
- Al cambiar de notación, afinación o capo, el acorde que estás mirando **no se reinicia**.
- El sonido es sintético (no son grabaciones), así que la app sigue pesando poco y funciona sin internet.

## Qué cambió en la versión 1 respecto a tu archivo original

**Se conserva igual:** diseño, colores, círculo, campos armónicos y mástiles (en computadora se ve idéntico).

**Para que sea instalable:** se quitó la descarga de Tailwind desde internet (su CSS ya viene incluido), y se añadieron
el manifiesto, el service worker y los íconos.

**Mejoras para móvil:**
- Tocar el círculo ahora **sí cambia la tonalidad** (antes la capa central lo tapaba y solo funcionaba el menú).
- El círculo se ajusta para que quepan sus 12 pautas en pantallas angostas (antes se cortaban los lados).
- Menús más grandes y fáciles de tocar en pantallas táctiles, aviso «Desplaza ↔» en los mástiles y respeto del notch.

**Correcciones de lógica:**
- Cambiar el **modo** de la escala ya no reinicia el **buscador de acordes**.
- Nombres de notas correctos: **Cb** en Gb mayor / Eb menor (antes mostraba B), y los acordes y modos ya no mezclan
  bemoles y sostenidos (p. ej. Re mayor muestra **F#**, no «Gb»).
- El buscador de acordes ahora sigue la tonalidad (bemoles o sostenidos).
- El rótulo del mástil dice desde qué nota se arma la escala, p. ej. «MAPA DE ESCALA · A Dórico».
  (Dórico, Frigio y Locrio parten de la relativa menor; Lidio y Mixolidio, de la tónica mayor.)

## Personalizar
- Nombre bajo el ícono: `short_name` en `manifest.webmanifest` (ahora «Quintas»).
- Íconos: reemplaza los PNG de `icons/` conservando nombres y tamaños.
