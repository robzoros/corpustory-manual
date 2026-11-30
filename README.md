# Manual de Corpustory

El manual de uso de [Corpustory](https://github.com/) para personas no técnicas:
qué hace cada botón, qué guarda cada sección y qué hacer cuando algo no funciona.

Es un sitio **estático**: HTML, CSS y JavaScript sin compilación ni dependencias.
GitHub Pages lo publica tal cual, desde la raíz del repositorio.

## Contenido

El manual está en dos idiomas, con la misma estructura de páginas:

| Carpeta | Idioma | Nota |
| --- | --- | --- |
| `es/` | Español de España | Las 19 páginas del manual + `nav.js` |
| `en/` | English | Misma estructura, traducida |
| `assets/` | — | Estilos (`site.css`), comportamiento (`app.js`) y logo, compartidos por los dos idiomas |

La raíz contiene solo `index.html` (redirige al idioma preferido: guardado en
localStorage o idioma del navegador) y `404.html` para GitHub Pages.

### Páginas del manual

| Archivo (`es/…` y `en/…`) | Capítulo |
| --- | --- |
| `index.html` | Portada y mapa del manual |
| `01-antes-de-empezar.html` | Qué es un proyecto y qué hace falta para abrirlo |
| `02-tu-primer-proyecto.html` | Crear el proyecto: clase, módulos, carpeta |
| `03-la-pantalla.html` | Partes de la ventana, menús, guardado y avisos |
| `04-el-arbol.html` | La barra lateral: crear, editar, ordenar, etiquetar |
| `05-escribir.html` | Editor, vistas, barra de formato, insertar cosas |
| `06-capitulos-y-escenas.html` | Estructura del manuscrito |
| `07-buscar-y-reemplazar.html` | Búsqueda y reemplazo en documento, pestañas y proyecto |
| `08-fichas.html` | Personajes y lugares, vínculos y cronologías |
| `09-notas-y-glosario.html` | Notas de investigación y glosario |
| `10-cronologia.html` | Escalas, eventos, hilos, correspondencias |
| `11-bibliografia.html` | Fuentes, estilos, citas, avisos y lista final |
| `12-tableros.html` | Lienzo con fichas, notas y conexiones |
| `13-esquema.html` | Tabla del manuscrito completo |
| `14-exportar.html` | Formatos, opciones y alcance |
| `15-apariencia-e-idioma.html` | Perfiles de apariencia, idioma, ancho de trabajo |
| `16-atajos-de-teclado.html` | Atajos reales, y los que no existen |
| `17-problemas-frecuentes.html` | Síntoma, causa y solución |
| `18-glosario.html` | Los términos de la aplicación |

Cada idioma tiene su propio `nav.js` (la única lista de páginas: alimenta la
navegación lateral y el buscador). El botón **EN/ES** de la barra superior lleva
a la página equivalente del otro idioma.

## Ver el sitio en tu ordenador

Con el doble clic en `index.html` alcanza para leer, pero la búsqueda necesita un
servidor (los navegadores no leen archivos locales con `fetch`). Para probarlo
completo:

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

En Windows, `py -m http.server 8000` si `python` no está en el PATH.

## Publicar con GitHub Pages

**Opción A — sin configuración, desde la rama:**

1. Sube el repositorio a GitHub.
2. *Settings → Pages*.
3. En *Build and deployment*, *Source*: **Deploy from a branch**.
4. Rama **master** y carpeta **/ (root)**. Guardar.
5. En un minuto el sitio está en `https://<usuario>.github.io/corpustory-manual/`.

**Opción B — con el workflow incluido:**

El repositorio trae `.github/workflows/pages.yml`, que publica en cada push a
`master`. Para usarlo, en *Settings → Pages* elige *Source*: **GitHub Actions** y
haz un push. La opción A no necesita el workflow; las dos funcionan.

Los enlaces son relativos, así que el sitio funciona igual en la raíz de un
dominio propio o en un subdirectorio como `/corpustory-manual/`.

## Cómo agregar o cambiar un capítulo

1. Copia cualquier página `.html` de `es/` y renómbrala con el número que le
   toca: `19-mi-capitulo.html`.
2. Cambia el `<title>`, la descripción, la miga (`class="eyebrow"`), el `<h1>` y
   el contenido.
3. Añade el capítulo en `es/nav.js` (y su equivalente en `en/nav.js`).
4. Actualiza los enlaces `Anterior` y `Siguiente` de las páginas vecinas y el
   mapa de la portada (en los dos idiomas).

El JS del sitio genera la navegación, el índice lateral de cada página, los
anclajes de los títulos y el buscador. No hay nada más que mantener.

## Convenciones de escritura

- **Español de España**, con tuteo («haz», «abre», «elige»), como en la
  interfaz de la aplicación.
- Las etiquetas de la interfaz se escriben con `<span class="ui">Guardado</span>`:
  son las mismas palabras que el lector ve en pantalla.
- Las rutas de menú, con `<span class="path"><span>Archivo</span><span class="sep">›</span><span>Guardar</span></span>`.
- Nada que la aplicación todavía no haga. Las opciones en gris se documentan como
  «próximamente», nunca como si funcionaran.
- Sin capturas de pantalla: los esquemas son cajas CSS, así que envejecen menos
  y pesan nada.

## Accesibilidad

HTML semántico con `header`, `nav`, `main`, `article`, `footer`; enlace de salto;
foco visible; contraste AA en los dos temas; búsqueda operable con teclado
(<kbd>Ctrl</kbd>+<kbd>K</kbd>, flechas, <kbd>Enter</kbd>, <kbd>Esc</kbd>) y
`prefers-reduced-motion` respetado. Los dos temas del sitio siguen la preferencia
del sistema y se pueden cambiar con el botón de la barra superior.

## Licencia

Texto y código de este manual: CC BY 4.0. Corpustory y su logo pertenecen a su
autor.
