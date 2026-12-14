# RETOMAR — estado del proyecto y tareas pendientes

> Leer este archivo al empezar un chat nuevo. Junto con `CLAUDE.md` (decisiones, estructura del
> código y formato de los diagramas) alcanza para seguir sin la conversación anterior.
> Última actualización: 14 de diciembre de 2026 (APK sin escribir la contraseña; Chrome conectado).
>
> **Sesión del 14/12/2026:**
> - La contraseña de firma quedó guardada cifrada en la PC (ver 3.2, punto 2). Primer armado solo, hecho por
>   Claude: `OpenGravity 14-12-2026 14.53.apk` en `G:\Mi unidad\OpenGravity` y en `..\APK`, firmado con la llave
>   propia (comprobado). Tiene lo mismo que el del 25/11; el usuario todavía no lo instaló.
> - Claude Code ya maneja Chrome en la PC (`/chrome` en la sesión de VS Code). Sirve para revisar la versión web;
>   para no tocar los diagramas del usuario, se prueba con un servidor local (otra dirección, otros datos).
> - Flechas curvas y en ángulo recto revisadas en la web con Chrome: se dibujan bien y siguen a la forma al moverla.
> - El nombre OpenGravity se queda (decisión del usuario): cambiar el identificador de Android obligaría a
>   desinstalar y perder los diagramas del teléfono.
> - El usuario probó las flechas en el celular: funcionan bien.
> - **Botones Guardar y Cancelar en el panel** (pedido del usuario): publicado en `main` (v21) y en el APK
>   `OpenGravity 14-12-2026 15.35.apk` (Drive). **Probado en el celular por el usuario: funciona.**
> - **Plantillas nuevas** (organigrama, flujo, ciclo, mapa mental): publicadas en `main` (v22) y en el APK
>   `OpenGravity 14-12-2026 16.15.apk` (Drive). **Probadas en el celular por el usuario: funcionan.**
> - Antes de armar el APK hubo que pedirle al usuario cerrar Chrome, Edge y Excel (quedaban 0,6 GB libres).

## 1. Dónde está todo

| Qué | Dónde |
|---|---|
| Código | GitHub `roruiz57-prog/OpenGravity` (repositorio privado) |
| Rama de trabajo de Claude | `claude/diagram-app-android-windows-7uc7d9` (la nube y la PC; las sesiones en la nube suben ahí sin preguntar) |
| Rama publicada | `main`: Vercel publica solo lo que llega acá |
| App publicada | https://opengravity-seven.vercel.app |
| Proyecto en Vercel | `opengravity` en la cuenta personal "roruiz57-5623's projects" (plan Hobby, gratis) |
| Copia de la v1 | Google Drive → carpeta **OpenGravity** (zip de la primera versión, CLAUDE.md, README.md, vista previa). Está desactualizada. |

## 2. Qué ya funciona (publicado en `main`)
- Editor de diagramas PWA, instalable en Android y Windows, con modo sin conexión.
- Formas: 8 figuras, más texto con brillo y grupos. Bordes continuos, con rayas o con puntos. Flechas con etiqueta.
- Mover un grupo arrastra lo que tiene adentro.
- **Guías magnéticas** (19/11/2026): al arrastrar, la forma se pega a la altura o columna de otra (bordes o centro)
  y aparece una línea rosa. Alt en la PC lo desactiva.
- **Elegir varias** (19/11/2026): Shift + clic en la PC, o el botón "Elegir varias" en el celular. Permite alinear
  (izquierda, centro, derecha, arriba, medio, abajo), repartir parejo (3 o más), mover juntas y borrar.
- **Color de varias a la vez** (20/11/2026, publicado en `main` e incluido en el APK de ese día): con varias elegidas,
  el panel tiene "Color del borde y título" y "Relleno" (el relleno va solo a las formas; textos y grupos no tienen).
  Si todas tienen el mismo color, aparece marcado. Se deshace en un paso.
- **Contraste en fondos claros** (20/11/2026, publicado en `main` e incluido en el APK de ese día): con fondo claro, los colores que van directo sobre el fondo
  (textos, grupos, flechas, formas sin relleno) se **oscurecen al dibujarlos** hasta contraste 3:1 (`visible()` en
  `app.js`). El color guardado no cambia: en fondo oscuro se ve el original. Los títulos sobre relleno no se tocan.
- **Flechas curvas o en ángulo recto** (25/11/2026, publicado en `main`, `diagramas-v19`; en el APK armado ese
  día; revisado en la web con Chrome el 14/12/2026; falta probarlo en el celular, sobre todo si se puede tocar
  una flecha fina con el dedo): panel de la flecha → "Trazo": Recta, Curva o En ángulo recto (como en los organigramas). Las flechas de
  antes siguen rectas. La IA también lo elige (ángulo recto para organigramas, curva para ciclos).
  Prueba: `pruebas/prueba_flechas.py`. **Probado en el celular el 14/12/2026: funciona.**
- **Guardar y Cancelar en el panel** (14/12/2026, publicado en `main` como v21 y en el APK del 14/12 15:35; probado en
  el celular: funciona): todos los paneles (forma, texto, grupo, flecha, varias y fondo) tienen al pie, siempre a la vista,
  **Cancelar** y **Guardar**. Los cambios se siguen viendo en vivo. Cancelar vuelve el diagrama a como estaba al abrir
  el panel (también lo movido con el panel abierto), avisa "Cambios descartados" y se puede deshacer. Guardar y la ×
  (o tocar fuera) conservan los cambios; si el usuario prefiere que la × cancele, es un cambio chico.
  Prueba: `pruebas/prueba_panel.py`.
- **Plantillas** (14/12/2026, publicado en `main` como v22 y en el APK del 14/12 16:15; probado en el celular): además
  del Arnés, **Organigrama**, **Diagrama de flujo**, **Ciclo** y **Mapa mental** (`js/plantillas.js`), con textos de
  ejemplo para reemplazar. En el menú, un botón por plantilla bajo "Nuevo desde plantilla" (se generan solos desde
  `PLANTILLAS`, menos "blanco"); en Mis diagramas, la lista "+ Desde plantilla…". Para sumar otra, alcanza con
  agregarla en `plantillas.js`. Prueba: `pruebas/prueba_plantillas.py`.
- **Versión a la vista** (25/11/2026, publicada en `main` como v20; probada en el celular con el APK del 25/11 22:40. Si la instalación
  desde Drive se queda en "instalando": descargar el APK y abrirlo desde Mis archivos → Descargas):
  al pie del menú dice "Versión: APK del 25/11/2026 15:30" (fecha y hora del armado) o "Versión web 20" (el número de
  `CACHE`). El APK se llama `OpenGravity DD-MM-AAAA HH.mm.apk`, con la misma fecha; `Armar APK` deja solo el último en
  `D:\VibeCoding\Diagramas multiplataforma\APK` y en `G:\Mi unidad\OpenGravity` (no toca `OpenGravity-prueba.apk`).
  En Ajustes de Android la misma versión figura como `1.0.AAMMDD.HHmm`. Prueba: `pruebas/prueba_version.py`.
- Fondos: galería de 8, color liso o degradado, textura y estrellas.
- Exportar a PNG, JPG, WebP, SVG y PDF, con opción de fondo transparente.
- **Mis diagramas**: varios diagramas guardados en el dispositivo.
- **Respaldar todos** (23/11/2026; en el APK 1.0.261124.1346, probado en el celular con Drive el 25/11/2026 y
  publicado en `main` ese día, `diagramas-v18`): Mis diagramas → "Respaldar todos…" guarda todo en un archivo, eligiendo el lugar (Drive incluido) con el
  "Guardar como". Se recupera con "Abrir archivo…": agrega lo que falta, no pisa ni duplica. No incluye claves de IA.
  Sin conectar la cuenta de Google (decisión de Rubén). Funciona con Drive en el cuadro de Android.
- **Copia automática de Android desactivada en el APK** (23/11/2026, `allowBackup=false`), para que las claves de IA no
  salgan a la cuenta de Google. No borra una copia anterior. En el A22 estaba activa, así que **el 25/11/2026 se
  rotaron las claves de IA** (Google AI Studio y OpenRouter): cambiadas en la PC con
  `D:\VibeCoding\Herramientas\Cambiar clave de IA.cmd`, en el teléfono a mano (Transcripciones, Tareas y Finanzas y
  OpenGravity), claves viejas borradas y KeePass actualizado. Hecho.
- La app **no pierde lo escrito** si Android la cierra: las claves de IA se guardan al pegarlas, se
  reabre el cuadro que estaba abierto y el borrador del pedido se conserva. Hay botón "Pegar" y los campos
  de clave admiten el autocompletado del gestor de contraseñas.
- Recuadro "Protege tus claves" en Ajustes de IA: tope de gasto en OpenRouter y restricción por API en Google.
- **Generar con IA** (Gemini / OpenRouter), probado con llamadas reales con los dos proveedores (19/11/2026).
- Adaptada a pantallas de celular, en vertical y en horizontal.

## 3. Tareas pendientes (en orden)

### 3.1 Publicar "Generar con IA" — HECHO (18/11/2026)
- Copiado a `main` con autorización del usuario. Vercel publica `diagramas-v7`.
- Falta que el usuario lo pruebe en su celular: cerrar y abrir la app dos veces.

### 3.2 App nativa de Android (APK) — INSTALADO EN EL CELULAR (19/11/2026)
**Decisión del usuario (18/11/2026):** la llave nunca sale de su PC. Nada de secretos en GitHub (se borró
`.github/workflows/apk.yml`). El APK se arma en la PC, que tiene Java (Temurin 21) y el SDK de Android Studio.

**Hecho:**
- Proyecto Capacitor 8.6.0 (`package.json`, `capacitor.config.json`, carpeta `android/`), con los íconos.
- Llave creada con `scripts/crear-llave-firma.ps1` en `D:\VibeCoding\Llaves\OpenGravity\opengravity.jks`
  (alias `opengravity`, una sola contraseña). Copia del `.jks` y la contraseña en el gestor de contraseñas
  del usuario, entrada "OpenGravity – Llave de firma del APK". **Si se pierde, no se puede actualizar el APK.**
- `scripts/armar-apk.ps1`: pide la contraseña oculta, arma el APK firmado (~7 min) y lo deja en
  `D:\VibeCoding\Diagramas multiplataforma\APK\OpenGravity.apk`. El número de versión sale de la fecha y hora.
  **Lo corre el usuario en su PowerShell** (Claude no puede escribir la contraseña).
- Armado de prueba sin firmar: funciona.
- **APK de prueba** (`assembleDebug`, llave de prueba de Android): es otra app, "OpenGravity (prueba)"
  (`app.opengravity.diagramas.prueba`), que convive con la definitiva. Copiado a Google Drive →
  OpenGravity → `OpenGravity-prueba.apk` (G:\Mi unidad\OpenGravity en la PC).

- Primer APK firmado (versión 1.0.261119.1255) armado y copiado a Google Drive → OpenGravity → `OpenGravity.apk`.

**Falta:**
1. **HECHO (19/11/2026):** el usuario instaló `OpenGravity.apk` en el celular (Samsung A22) y lo usa.
2. Para cada actualización: el usuario hace doble clic en `D:\VibeCoding\Diagramas multiplataforma\Armar APK.cmd`
   y escribe la contraseña; el script copia solo el APK a `G:\Mi unidad\OpenGravity` (desde el 19/11/2026).
   **Cambio de decisión (14/12/2026): la contraseña se guarda cifrada en la PC, como en Tareas y Notas.** El
   usuario la carga una vez con doble clic en `D:\VibeCoding\Diagramas multiplataforma\Guardar clave de firma.cmd`
   (`scripts/guardar-clave-firma.ps1`: la comprueba contra la llave y la guarda con DPAPI en
   `D:\VibeCoding\Llaves\OpenGravity\clave-firma.dpapi`). Con ese archivo, `armar-apk.ps1` no pregunta y Claude
   puede armar y subir el APK a Drive solo. Riesgo aceptado: cualquier programa o IA con su usuario en esta PC
   puede firmar. Para volver a pedirla en cada armado, borrar el `.dpapi`.
3. **Guardar y exportar en el APK (19/11/2026):** antes no guardaba nada (Android ignora las descargas del
   navegador dentro de una app; el usuario lo comprobó). Ahora usa los componentes oficiales Filesystem y Share
   de Capacitor: guarda en **Documentos/OpenGravity** del celular y el botón Compartir funciona. Si Android no
   deja escribir ahí, abre la lista de compartir. Probado solo **simulando** el APK; **falta armar el APK nuevo en
   la PC** (el script ya reinstala los componentes si cambió la lista) **y probarlo en el celular**.
   - **20/11/2026 14:01:** se armó un APK en la PC pero salió **SIN el arreglo** (la PC no había traído lo
     último de GitHub). En el celular, Guardar archivo muestra el aviso viejo "Archivo guardado" y no guarda.
     **Para volver a armarlo:** en la PC, pedirle a Claude Code "trae lo último de GitHub" → confirmar que el
     último cambio es "APK: guardar y exportar con Android (Documentos/OpenGravity) y compartir" → doble clic en
     `D:\VibeCoding\Diagramas multiplataforma\Armar APK.cmd` (esta vez tiene que **instalar componentes**) →
     instalar desde Drive → Guardar archivo tiene que decir "**en Documentos/OpenGravity**".
   - **Cómo ver la versión instalada:** en el celular, Ajustes → Aplicaciones → OpenGravity Diagramas (abajo).
     Formato `1.0.AAMMDD.HHmm` (fecha y hora del armado en la PC).
   - **20/11/2026: `Armar APK` ahora trae solo lo último de GitHub** (`scripts/armar-apk.ps1`). Antes de pedir la
     contraseña: si hay archivos cambiados o cambios guardados en la PC sin subir, **no arma** y avisa; si no hay
     internet, pregunta si arma igual; si el propio script cambió, corre la versión nueva. Muestra en la ventana el
     **último cambio con fecha** con el que va a armar. Trae la rama en la que está la PC (no cambia de rama).
     **No se pudo probar en la nube** (no hay PowerShell): la primera prueba real es en la PC.
   - **20/11/2026, pedido del usuario: elegir dónde guardar.** Guardar archivo y Exportar (PNG, JPG, WebP, SVG, PDF)
     ya no van fijos a Documentos/OpenGravity: abren el cuadro **"Guardar como" de Android** (carpeta y nombre),
     con un componente propio de la app (`GuardarComoPlugin.java`, sin dependencias nuevas). Si el usuario cancela,
     avisa "No se guardó"; si el cuadro falla, abre la lista de compartir. El código de Android compila y las
     pruebas pasan. **HECHO (20/11/2026): el usuario armó el APK nuevo y lo probó en el celular: funciona.**
   - **20/11/2026, también en la PC:** en Chrome y Edge, Guardar y Exportar abren el cuadro "Guardar como" de
     Windows (función del navegador, sin dependencias). En otros navegadores sigue bajando a Descargas.
     Prueba: `pruebas/prueba_guardar_como.py` (PC y APK simulados).
   - **20/11/2026, contraseña del armado:** `Armar APK` la pide en un cuadrito de Windows (tapada con puntos) que
     **admite pegar** con Ctrl+V o clic derecho; el viejo `Read-Host -AsSecureString` no dejaba pegar. Si se pegó,
     la borra del portapapeles. Usado en el armado del 20/11/2026: funcionó.
   - Publicado en `main` el 20/11/2026 (`diagramas-v16`). El usuario probó el "Guardar como" en la PC: funciona.
4. Los datos del APK van aparte de los de la app del navegador: pasar diagramas con Guardar/Abrir archivo
   y pegar de nuevo las claves de IA.

### 3.3 Probar la IA con claves reales — HECHO (19/11/2026)
- **19/11/2026:** el usuario cargó su clave de Google y "Probar y ver modelos" funcionó. Al generar, Google respondió
  error 5xx (servidor saturado). Se agregó: 2 reintentos automáticos (a los 3 s y 8 s) y el detalle de Google en el
  mensaje (`pruebas/prueba_ia_reintento.py`). Con el modelo **Gemini 3.1 Flash-Lite** generó bien un diagrama real
  (el modelo sugerido, un Flash sin "lite", estaba saturado). El usuario dice que el diagrama se ve bien.
- **19/11/2026, ideas tomadas de la app de Transcripciones:** si el modelo sigue saturado tras los reintentos,
  la app prueba sola hasta 2 modelos más de la lista en vivo (primero Flash-Lite, después Flash) y avisa cuál usó,
  sin cambiar el elegido en Ajustes. Si Google pide esperar poco (429 por minuto, ≤ 60 s) espera y reintenta;
  si pide más, es la cuota del día y muestra el error. El modelo sugerido de fábrica ahora es Flash-Lite.
  Varias claves que se turnan: descartado (un diagrama es un solo pedido; cambiar de clave no arregla la saturación).
- **19/11/2026, demora:** en el APK salió una vez "tardó demasiado en responder" (al reintentar funcionó). Ahora cada
  intento espera hasta 60 s; si se vence, reintenta una vez con el mismo modelo y después prueba un modelo más.
  Mientras espera, el estado muestra los segundos que van pasando.
- **HECHO (19/11/2026):** el usuario generó diagramas reales con **Gemini** y con **OpenRouter** (respaldo) y funcionan bien.
- Para configurar en otro dispositivo, el usuario tiene que:
  1. Crear una clave gratis en https://aistudio.google.com/apikey.
  2. Pegarla en la app: botón **IA** → **Ajustes de IA** → **Probar y ver modelos** → **Guardar**.
  3. Opcional: pegar también la clave de OpenRouter (https://openrouter.ai/keys) como respaldo.
- Si falla, pedirle **el texto exacto del mensaje de error** que muestra la app. Los mensajes dicen si la
  clave no es válida, si se agotó el límite, si faltan créditos, si el modelo no existe o si no hay conexión.
- Cosas para revisar con el uso real:
  - que la IA ubique bien los elementos, sin superponerlos;
  - que el modelo sugerido sea razonable;
  - si OpenRouter acepta `response_format` con el modelo gratuito elegido (con el modelo que usó el usuario, funcionó).

### 3.4 Pruebas automáticas — HECHO (19/11/2026)
- **19/11/2026, en la sesión en la nube:** `prueba_alinear.py` falló en distintos pasos de una corrida a otra.
  **20/11/2026: en la PC pasa** (dos corridas seguidas, las 5 pruebas en verde). Era cosa del entorno de la nube.
- Todas en `pruebas/` (Python + Playwright, sin otras dependencias). Un solo comando, que levanta el servidor solo:
  `python pruebas/correr_todas.py`. **Correrlo antes de proponer publicar.**
- `prueba_editor.py`: crear, conectar, mover, deshacer y exportar PNG (escritorio y celular); las 8 formas, bordes y
  flechas que salen del borde real; grupos; los 8 fondos y el cambio de colores; exportar PNG (normal y
  transparente), JPG, WebP, SVG y PDF (el PDF se valida por dentro, sin `pdfinfo`).
- `prueba_biblioteca.py`: migración desde la clave vieja, crear, abrir, renombrar, duplicar, borrar, guardar e importar.
- `prueba_ia.py`: sin clave, lista de modelos, crear, modificar y deshacer, respuesta rota, respaldo y error.
- `prueba_ia_reintento.py`: saturación, demora, límite por minuto, cuota del día y modelo sugerido.
- `prueba_alinear.py`: guías magnéticas y selección múltiple.
- `prueba_color_contraste.py`: color de varias (escritorio y celular) y contraste en fondo claro.
- `prueba_panel.py`: botones Guardar y Cancelar del panel (escritorio y celular).
- `prueba_plantillas.py`: crear desde cada plantilla, en el menú (escritorio y celular) y en Mis diagramas.
- `comun.py`: funciones compartidas. Las capturas van a `pruebas/capturas/` (ignorada por git).

### 3.5 Proteger las claves de IA
- **HECHO (19/11/2026):** el usuario puso un tope de gasto mínimo en sus claves de **OpenRouter**.
- **HECHO (19/11/2026):** las dos claves de **Google AI Studio** (proyecto "Gemini Project",
  `gen-lang-client-0591703445`; "Gemini API Key" del 2/4/2026 y "Gemini API Key 2" del 27/10/2026) ya estaban
  restringidas a **Gemini API** y vinculadas a una cuenta de servicio (sistema nuevo de Google). "Restricciones de
  aplicaciones" queda en **Ninguno** a propósito: por sitio web rompería el APK. La app usa una de esas dos claves,
  compartida con la app de Transcripciones. No se modificó nada.
- **HECHO (19/11/2026):** la regla ya está en el `CLAUDE.md` de usuario de la PC (sección "Credenciales",
  unificada con las reglas que ya había). Vale para todos sus proyectos de Claude Code.
- **HECHO (19/11/2026):** la misma regla, resumida, está en sus **preferencias personales de claude.ai**
  (reemplazó la versión corta que tenía), para la web y el celular.

### 3.6 Que la nube entre a la notebook — NO DISPONIBLE (20/11/2026)
- Idea: que una sesión en la nube traiga lo último de GitHub en la PC, así el usuario solo hace doble clic en
  Armar APK y escribe la contraseña. **La firma igual se hace en la PC**: la llave y la contraseña no salen de ahí.
- Estado: la notebook **NOTEBOOK-LOCAL** tiene la carpeta **VibeCoding** en su lista de Remote Control, pero
  **no la ofrece a sesiones en la nube** (sin motivo informado). Causa probable: la app de Claude de escritorio
  desactualizada en Windows, o la función todavía no habilitada para la cuenta.
- **20/11/2026:** el usuario cerró y reabrió la app de Claude en la PC; **sigue sin ofrecerla**. Probablemente la
  función no está habilitada todavía para la cuenta. Volver a probar más adelante, sin insistir.
- Mientras tanto ya no hace tanta falta: desde el 20/11/2026 `Armar APK` trae solo lo último de GitHub.
- **Decisión del usuario (20/11/2026): trabajar en los dos lados, la nube y VS Code en la PC**, con GitHub como
  puente (no hace falta que la nube entre a la PC). Detalle en `CLAUDE.md` → "Ramas y forma de trabajar en dos lados".
  **No volver a proponer que la nube entre a la PC** (carpetas de Remote Control para sesiones en la nube) salvo que el
  usuario lo pida. Ojo, es otra cosa que el **`/remote-control` de Claude Code**, que el usuario **sí usa** para manejar
  desde el celular la sesión de VS Code en su PC (ver 3.7).

### 3.7 Escritorio remoto de Google para usar la PC desde el celular — HECHO (20/11/2026)
- Para correr `Armar APK` sin estar frente a la PC (la contraseña se escribe igual en la PC, vía la sesión remota).
- El usuario instaló **Chrome Remote Desktop** en la PC (remotedesktop.google.com/access → Configurar acceso
  remoto), con acceso sin que nadie acepte del otro lado. El **PIN** está en su gestor de contraseñas (nunca en el chat).
  La cuenta de Google tiene verificación en dos pasos. Probado desde el celular: pide el PIN y conecta.
- En el celular (Samsung A22) usa la app Chrome Remote Desktop en modo **Entrada en pantalla** (táctil). Gestos:
  toque = clic, dos dedos = clic derecho, pellizcar = zoom, tres dedos abajo = barra de la app (opción de ajustar
  el tamaño del escritorio al celular, para que la barra de tareas no se vea diminuta).
- También puede entrar desde la notebook de su casa: remotedesktop.google.com/access en Chrome o Edge, misma cuenta
  y PIN, sin instalar nada.
- Para VS Code / Claude Code desde el celular usa `/remote-control`; el escritorio remoto es para lo que corre en
  Windows (el CMD de `Armar APK` y su cuadro de contraseña).

## 4. Ideas que el usuario vio y todavía no eligió
- **Sincronización automática con Google Drive**: el respaldo manual ya existe; la automática exigiría conectar la cuenta.
- Botón "Instalar app" dentro del menú.

## 5. Detalles conocidos (no son errores urgentes)
- Los diagramas viven **en cada dispositivo**: el celular y la PC no se sincronizan.
- Borrar un grupo borra solo el marco; lo de adentro queda. Es a propósito.
- En el celular vertical, un diagrama ancho se ve chico; se agranda con dos dedos.
- La protección de Vercel ("Vercel Authentication") quedó en el valor por defecto. El usuario abre la app
  sin problema; si algún día le pide iniciar sesión, es por esa protección.

## 6. Forma de trabajar con el usuario
- No es programador (practica *vibecoding*). Responder en español latinoamericano, directo y sin jerga.
- **Antes de ejecutar algo, confirmar en una frase lo que se entendió.**
- **Seguridad de credenciales es prioridad:** ver la regla en `CLAUDE.md`. Nada de secretos en GitHub ni en el chat.
- **Antes de trabajar, traer lo último de GitHub; al terminar, subir.** El usuario trabaja en la nube y en VS Code
  en su PC, en la misma rama. Las sesiones en la nube suben también a la rama de trabajo sin preguntar.
- **Pedir autorización cada vez** antes de copiar a `main`.
  El usuario suele responder "Sí, copialo a main".
- En cada cambio a los archivos de la app, **subir la versión de `CACHE` en `sw.js`** (hoy `diagramas-v22`).
  Si no, el celular sigue mostrando la versión vieja.
- Después de publicar, recordarle: "cierra la app y ábrela dos veces".
- Probar en escritorio (1400×860) y celular (360×740) antes de proponer publicar.
