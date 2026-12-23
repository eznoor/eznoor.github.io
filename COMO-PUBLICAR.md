# Sitio web de Eznoor: cómo editarlo y publicarlo gratis

El sitio es una carpeta de archivos. No necesitas instalar nada.

```
index.html        Página de inicio
nombre.html       Página "El nombre" (la historia de Eznoor)
politicas.html    Página "Política de reservas y pagos"
css/estilo.css    Colores y diseño
js/config.js      Teléfono, redes, precios, paquetes, fotos y testimonios
js/textos.js      Todos los textos, en español y en inglés
js/comun.js       Menú e idioma (no necesitas tocarlo)
js/inicio.js      Arma la página de inicio (no necesitas tocarlo)
js/politicas.js   Texto de la política de reservas y pagos (español e inglés)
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

## 4. Publícalo (elige una opción)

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

## 5. Dirección propia (opcional, no es gratis)

Puedes comprar un dominio (por ejemplo `eznoor.com`) y conectarlo a GitHub Pages o a
Cloudflare. El dominio se paga al año; el hosting sigue siendo gratis.

## 6. Después de publicar

- Pon la dirección del sitio en la biografía de Instagram y en Facebook.
- Crea tu ficha en Google Business Profile con esa dirección.
- El enlace de tu política queda en `https://TU-SITIO/politicas.html`. Úsalo en el formulario de Google (casilla de aceptación) y donde necesites compartirla.
- Usa un solo teléfono (el de WhatsApp Business) en todos lados.
- En `index.html`, cambia la línea `og:image` por la dirección completa de tu imagen, por
  ejemplo `https://TU-SITIO/images/og.jpg`, para que se vea bien al compartir.
