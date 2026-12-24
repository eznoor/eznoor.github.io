# Sitio web de Eznoor: cómo editarlo y publicarlo gratis

El sitio es una carpeta de archivos. No necesitas instalar nada.

```
index.html        Página de inicio
nombre.html       Página "El nombre" (la historia de Eznoor)
politicas.html    Página "Política de reservas y pagos"
tarjeta.html      Tarjeta digital (contacto, redes, cotizar, galería y QR)
contacto.vcf      Archivo de contacto que se descarga con «Guardar contacto»
css/estilo.css    Colores y diseño
js/config.js      Teléfono, redes, precios, paquetes, fotos y testimonios
js/textos.js      Todos los textos, en español y en inglés
js/comun.js       Menú e idioma (no necesitas tocarlo)
js/inicio.js      Arma la página de inicio (no necesitas tocarlo)
js/politicas.js   Texto de la política de reservas y pagos (español e inglés)
js/tarjeta.js     Arma la tarjeta digital
images/           Tus fotos (lee images/LEEME.txt)
```

## 1. Qué editar y dónde

- **Precios, paquetes, teléfono, redes, enlaces del formulario, fotos del portafolio,
  testimonios:** `js/config.js`. Los textos en dos idiomas se escriben así:
  `['español', 'english']`.
- **Textos del sitio** (títulos, párrafos, "Sobre mí", la historia del nombre): `js/textos.js`.
- **Política de reservas y pagos:** `js/politicas.js` (los números salen de `js/config.js`).
- **Colores:** al inicio de `css/estilo.css`.
- **Programa de referidos:** en `js/config.js`, la línea `referidos`. Mientras esté vacía no
  se muestra; cuando la llenes aparece en "Cómo reservar".

Abre los archivos con el Bloc de notas (o VS Code). Guarda y abre `index.html` con doble
clic para ver los cambios.

## 2. Antes de publicar: el enlace del formulario

Los botones «Llenar el formulario» del sitio llevan a Contacto mientras la línea `formulario` de
`js/config.js` esté vacía. Cuando crees tu Google Forms (mira `FORMULARIO-GOOGLE.md`), pega ahí
el enlace de compartir y los botones empezarán a abrirlo.

## 3. Idioma

El sitio tiene un interruptor ESP / ENG arriba. Recuerda la elección de cada visitante.
Si quieres compartir el sitio directamente en inglés, agrega `?lang=en` al final de la
dirección.

## 4. Logo, favicon y fotos

Todo va en la carpeta `images`. Los nombres deben ser exactos:

| Archivo | Para qué sirve |
|---|---|
| `logo.png` | Reemplaza el texto «EZNOOR.» del encabezado y del pie. Horizontal, fondo transparente, versión clara o turquesa. |
| `favicon.png` | Ícono de la pestaña. Cuadrado, 512 × 512 px, solo el símbolo. |
| `hero.jpg` | Foto de la portada. Vertical (4:5), por ejemplo 1400 × 1750 px. |
| `david.jpg` | Tu foto de «Sobre mí». 800 × 1000 px. |
| `og.jpg` | Imagen al compartir el enlace por WhatsApp o Facebook. 1200 × 630 px. |
| `destacadas/…` | De 12 a 16 fotos para el carrusel de arriba: `destacada-1.jpg` … `destacada-16.jpg`. La tarjeta usa las primeras 8. |
| `portafolio/…` | 4 fotos por categoría, distintas a las destacadas: `bodas-1.jpg` … `drone-4.jpg` (lista completa en `images/LEEME.txt`). |

Para subirlas a GitHub: abre la carpeta `images` del repositorio, toca **Add file → Upload files**,
arrastra los archivos y la carpeta `portafolio`, y toca **Commit changes**. Para cambiar una foto,
sube otra con el mismo nombre y reemplaza la anterior. Espera unos minutos y recarga con
Cmd + Shift + R.

## 5. Publícalo (elige una opción)

### Opción A: GitHub Pages (gratis, estable). Paso a paso

**1. Crea tu cuenta**
1. Entra a github.com y toca **Sign up**.
2. Escribe tu correo, una contraseña y tu **nombre de usuario**. Ese nombre será parte de la
   dirección de tu sitio (por ejemplo `eznoor` queda como `eznoor.github.io`). Usa letras
   minúsculas y sin espacios.
3. Resuelve la verificación y escribe el código que te llega al correo.
4. Elige el plan **Free**. Si GitHub te pide activar la verificación en dos pasos, hazlo y guarda
   los códigos de recuperación.

**2. Prepara los archivos**
1. Descomprime `eznoor-sitio.zip` en tu computadora (clic derecho, Extraer todo).
2. Abre la carpeta: debes ver `index.html`, `nombre.html`, `politicas.html` y las carpetas
   `css`, `js` e `images`.

**3. Crea el repositorio**
1. Arriba a la derecha toca el **+** y luego **New repository**.
2. En **Repository name** escribe exactamente `TU-USUARIO.github.io` (tu usuario, en minúsculas).
3. Deja la visibilidad en **Public**.
4. Activa **Add README**.
5. Toca **Create repository**.

**4. Sube los archivos**
1. En la página del repositorio toca **Add file** y luego **Upload files**.
2. Abre la carpeta del sitio, selecciona **todo lo que hay dentro** (index.html, nombre.html,
   politicas.html, css, js, images y COMO-PUBLICAR.md) y arrástralo a la página. No arrastres el ZIP
   ni la carpeta completa.
3. Espera a que termine de cargar y toca el botón verde **Commit changes**.

**5. Activa la publicación**
1. Toca **Settings** (la pestaña con el engranaje del repositorio).
2. En el menú de la izquierda, sección «Code and automation», toca **Pages**.
3. En **Build and deployment**, en **Source** elige **Deploy from a branch**.
4. En **Branch** elige **main** y la carpeta **/ (root)**, y toca **Save**.
5. Espera unos minutos (GitHub indica que puede tardar hasta 10) y recarga. Arriba aparece
   «Your site is live at https://TU-USUARIO.github.io/».

**6. Revisa que todo funcione**
- Abre la dirección y prueba el interruptor ESP / ENG, el menú, los botones de WhatsApp y el del
  formulario, y `https://TU-USUARIO.github.io/politicas.html`.

**7. Agrega tus fotos después**
1. En el repositorio abre la carpeta `images`.
2. Toca **Add file** y **Upload files**.
3. Arrastra `logo.png`, `hero.jpg`, `david.jpg`, `og.jpg` y la carpeta `portafolio` con tus fotos.
   Los nombres exactos están en `images/LEEME.txt`.
4. Toca **Commit changes** y espera unos minutos.

**8. Cambiar textos o precios después**
1. Abre el archivo en GitHub (por ejemplo `js/config.js`).
2. Toca el lápiz (**Edit this file**), haz el cambio y toca **Commit changes**.
3. El sitio se actualiza en unos minutos.

Si prefieres que la dirección sea `TU-USUARIO.github.io/eznoor/`, nombra el repositorio solo
`eznoor`. Todo el sitio funciona igual en las dos opciones.

### Opción B: Cloudflare (gratis, muy rápido de subir)

1. Entra a cloudflare.com/drop y arrastra la carpeta (o un ZIP).
2. Queda visible de inmediato en una dirección de prueba.
3. Para conservarlo, crea una cuenta gratis de Cloudflare y reclámalo.

### Opciones que no recomiendo para un negocio

- **Wix gratis:** no admite este código como sitio completo, mantiene el banner de Wix y la
  dirección wixsite.com. Para quitarlos hay que pagar un plan.
- **Netlify y Vercel gratis:** tienen límites de uso y, según el plan, pueden restringir el
  uso comercial.

## 6. Dirección propia (opcional, no es gratis)

Puedes comprar un dominio (por ejemplo `eznoor.com`) y conectarlo a GitHub Pages o a
Cloudflare. El dominio se paga al año; el hosting sigue siendo gratis.

## 7. Después de publicar

- Pon la dirección del sitio en la biografía de Instagram y en Facebook.
- Crea tu ficha en Google Business Profile con esa dirección.
- El enlace de tu política queda en `https://TU-SITIO/politicas.html`. Úsalo en el formulario de Google (casilla de aceptación) y donde necesites compartirla.
- Usa un solo teléfono (el de WhatsApp Business) en todos lados.
- En `index.html`, cambia la línea `og:image` por la dirección completa de tu imagen, por
  ejemplo `https://TU-SITIO/images/og.jpg`, para que se vea bien al compartir.

## 8. Cómo aplicar los cambios que te entregue Claude

Cada vez que se haga un cambio al sitio, recibirás un `eznoor-sitio.zip` completo y actualizado.

1. Descomprime el ZIP.
2. En GitHub, en la raíz del repositorio, toca **Add file → Upload files**.
3. Selecciona todo lo que hay dentro de la carpeta (Cmd + A) y arrástralo a la página.
4. Toca **Commit changes**. GitHub reemplaza los archivos que cambiaron y deja igual los demás.
5. Espera unos minutos y recarga el sitio con Cmd + Shift + R.

Tus fotos de `images` no se tocan: el ZIP no las trae, así que no se borran ni se reemplazan.

**Importante:** si editas un archivo directamente en GitHub (por ejemplo `js/config.js`), avísale a
Claude qué cambiaste. Si no, la próxima vez que subas el ZIP completo, ese archivo volvería a la
versión anterior.

### Si le envías fotos, logo o favicon a Claude

Claude puede recortarlas, cambiarles el tamaño, optimizarlas y ponerles el nombre correcto. Te
devuelve un ZIP con la carpeta `images` lista: lo descomprimes, arrastras la carpeta `images` a
«Upload files» y haces **Commit changes**.

## 9. Tarjeta digital

Está en `https://eznoor.github.io/tarjeta.html`. Es la dirección que va en el QR, en la biografía
de Instagram y en WhatsApp Business.

- **Datos de contacto:** nombre, teléfono, correo, redes y formulario salen de `js/config.js`.
- **Guardar contacto:** descarga `contacto.vcf` (nombre, teléfono, correo, sitio y redes). Si cambias
  un dato, edita también ese archivo con el Bloc de notas.
- **QR:** `images/qr-tarjeta.png` ya apunta a la tarjeta. Imprímelo en tus tarjetas, stickers o
  empaques. Si algún día cambias de dirección, hay que generar un QR nuevo.
- **Reseñas:** cuando tengas el enlace de reseñas de Google, pégalo en la línea `resena` de
  `js/config.js` y aparece un botón «Déjanos una reseña».
- **Galería:** usa las mismas fotos del portafolio (las primeras 8).

## 10. Si subí los archivos pero el sitio no cambia

1. **Revisa dónde quedaron los archivos.** En la página principal del repositorio, `index.html` y las
   carpetas `css`, `js` e `images` deben verse en la raíz. Si ves una carpeta llamada `eznoor-sitio`,
   subiste la carpeta y no su contenido: bórrala y vuelve a subir el contenido.
2. **Confirma que se publicó.** En el repositorio abre la pestaña **Actions**: debe haber una ejecución
   «pages build and deployment» en verde (con palomita). Si está en amarillo, espera unos minutos; si
   está en rojo, abre la ejecución para ver el error.
3. **Mira la fecha de los archivos.** Abre `css/estilo.css` en GitHub: arriba dice cuándo fue el
   último cambio. Debe ser el de tu última subida.
4. **Evita el caché del navegador.** Recarga con Cmd + Shift + R, abre una ventana privada, o agrega
   `?v=2` al final de la dirección. GitHub Pages guarda cada archivo unos 10 minutos.
5. **Comprueba el archivo publicado.** Abre `https://eznoor.github.io/css/estilo.css` y busca una línea
   que sepas que cambió. Si ahí está nueva pero la página se ve igual, es el caché del navegador.

Los archivos HTML llevan un número de versión en los enlaces a CSS y JS (`?v=…`), para que el
navegador los refresque cuando el HTML cambia.

**Para saber qué versión tienes publicada:** abre `https://eznoor.github.io/version.txt`. Debe mostrar el
mismo número que lleva el nombre del ZIP que subiste (por ejemplo `20261223b`). Si muestra otro, estás
viendo (o subiste) una versión anterior.

