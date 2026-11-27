# Manual de Corpustory

El manual de uso de [Corpustory](https://github.com/) para personas no técnicas:
qué hace cada botón, qué guarda cada sección y qué hacer cuando algo no funciona.

Es un sitio **estático**: HTML, CSS y JavaScript sin compilación ni dependencias.
GitHub Pages lo publica tal cual, desde la raíz del repositorio.

## Contenido

| Archivo | Capítulo |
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

`assets/` contiene la hoja de estilos (`site.css`), el comportamiento del sitio
(`app.js`), el índice de capítulos (`nav.js`) y el logo.

## Ver el sitio en tu computadora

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

1. Subí el repositorio a GitHub.
2. *Settings → Pages*.
3. En *Build and deployment*, *Source*: **Deploy from a branch**.
4. Rama **main** y carpeta **/ (root)**. Guardar.
5. En un minuto el sitio está en `https://<usuario>.github.io/corpustory-manual/`.

**Opción B — con el workflow incluido:**

El repositorio trae `.github/workflows/pages.yml`, que publica en cada push a
`main`. Para usarlo, en *Settings → Pages* elegí *Source*: **GitHub Actions** y
hacé un push. La opción A no necesita el workflow; las dos funcionan.

Los enlaces son relativos, así que el sitio funciona igual en la raíz de un
dominio propio o en un subdirectorio como `/corpustory-manual/`.

## Cómo agregar o cambiar un capítulo

1. Copiá cualquier página `.html` de la raíz y renombrala con el número que le
   toca: `19-mi-capitulo.html`.
2. Cambiá el `<title>`, la descripción, la miga (`class="eyebrow"`), el `<h1>` y
   el contenido.
3. Agregá el capítulo en `assets/nav.js`: es la única lista de páginas, y de ahí
   salen la navegación lateral y el buscador.
4. Actualizá los enlaces `Anterior` y `Siguiente` de las páginas vecinas y el
   mapa de la portada.

El JS del sitio genera la navegación, el índice lateral de cada página, los
anclajes de los títulos y el buscador. No hay nada más que mantener.

## Convenciones de escritura

- **Español rioplatense**, con voseo («hacé», «abrí», «elegí»), como en la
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
