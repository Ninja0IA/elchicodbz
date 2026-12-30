# El Chico DBZ · blog

Blog de fans de Dragon Ball en español: guías de Dokkan Battle, noticias, artículos y datos curiosos.
Es un sitio estático (HTML, CSS y JavaScript), pensado para GitHub Pages.

## Qué hay en cada carpeta

| Carpeta o archivo | Para qué sirve |
|---|---|
| `index.html` | La página, con todas las pestañas y el texto de las guías y artículos |
| `css/estilo.css` | Colores, letras y diseño |
| `js/app.js` | Carrusel, cuenta regresiva, pestañas y carga del contenido |
| `content/*.json` | Lo que cambias seguido: carrusel, noticias, datos curiosos, GIFs, links y evento activo |
| `img/` | Logo; `img/uploads/` guarda los GIFs e imágenes que subas |
| `admin/` | Panel de administración en `tusitio/admin` |
| `.pages.yml` | Configuración del panel alternativo Pages CMS |

## 1. Publicarlo en GitHub Pages

1. Activa la verificación en dos pasos en tu cuenta de GitHub (Settings > Password and authentication).
2. Crea un repositorio **público**, por ejemplo `elchicodbz`.
3. En el repositorio: **Add file > Upload files** y arrastra todo el contenido de esta carpeta (incluidos `.nojekyll` y `.pages.yml`).
4. Ve a **Settings > Pages**, en *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
5. En uno o dos minutos queda en `https://ninja0ia.github.io/elchicodbz/`. Marca **Enforce HTTPS**.

Para verlo en tu computadora antes de subirlo, abre una terminal en esta carpeta y corre `python -m http.server 8000`, luego entra a `http://localhost:8000`. Abrir el `index.html` con doble clic no carga el contenido, porque el navegador bloquea leer los `.json` así.

## 2. Panel de administración

Una página estática no puede guardar contraseñas de forma segura: cualquiera podría leerlas en el código. Por eso la "llave" del panel es tu cuenta de GitHub. Solo quien tenga permiso de escritura en el repositorio puede guardar cambios, y cada cambio queda registrado.

**Opción A, la más fácil: Pages CMS**
1. Entra a https://app.pagescms.org con tu cuenta de GitHub.
2. Instala su app de GitHub solo en este repositorio.
3. Abre el repositorio: ya aparecen las secciones de `.pages.yml` para editar y subir GIFs.

**Opción B: panel dentro de tu sitio (`/admin`, Sveltia CMS)**
1. `admin/config.yml` ya apunta a `Ninja0IA/elchicodbz`.
2. Entra a `https://ninja0ia.github.io/elchicodbz/admin/`.
3. Inicia sesión con un *token personal* de GitHub: Settings > Developer settings > Fine-grained tokens, solo para este repositorio, permiso **Contents: Read and write**, con fecha de caducidad. No lo compartas ni lo subas al repositorio.
4. Si luego quieres el botón "Iniciar sesión con GitHub", se monta el servicio gratuito `sveltia-cms-auth` en Cloudflare Workers y se pone su dirección en `base_url`.

## 3. Seguridad incluida

- La página trae una política de contenido (CSP) que solo deja cargar archivos del propio sitio y las letras de Google Fonts.
- Los links externos del contenido solo se aceptan si empiezan con `https://`, y el texto se muestra como texto, no como código.
- `/admin` no aparece en buscadores (`robots.txt` y `noindex`).
- No hay contraseñas, claves ni datos de visitantes en el sitio.

## 4. Límites de GitHub Pages

Sitio de hasta 1 GB, unos 100 GB de tráfico al mes y hasta 10 publicaciones por hora. No es para tiendas en línea ni para manejar contraseñas o pagos.

## 5. Para que cargue rápido

- Sube los GIFs a `img/uploads/` con menos de 2 MB cada uno; si pesan más, conviértelos a WebP animado o a video corto.
- Usa nombres de archivo sin espacios ni acentos, por ejemplo `dokkan-z-trazo.gif`.
