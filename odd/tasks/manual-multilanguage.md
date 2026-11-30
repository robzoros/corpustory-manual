# Manual multilingüe (España + English)

Sitio estático del manual de Corpustory (GH Pages, sin build).

## Specs

- S1: "El manual está en español 'argentino', lo quiero en español de España." — convertir toda la prosa de voseo/rioplatense a español peninsular (tuteo, ordenador, memoria USB, etc.).
- S2: "También quiero la versión en inglés" — sitio completo en `en/`: las 19 páginas + índice + 404 derivado.
- S3: "que puedas cambiar entre un idioma y otro" — conmutador visible en la barra superior de cada página que lleva a la página equivalente en el otro idioma; la portada de la raíz redirige al idioma preferido (localStorage + navigator.language).

## Tasks

- T1 [S1,S2,S3] Reestructure: es/ + en/ dirs, per-language nav.js, shared assets/, root redirect + 404 (inline).
- T2 [S1] app.js multilingüe: strings UI por lang, clave de caché por idioma, inyección del conmutador (inline).
- T3 [S1] Convertir es/ a español de España (worker A).
- T4 [S2] Traducir en/ al inglés (worker B).
- T5 [S1,S2,S3] README + verificación local (inline).

## Log

- L1 (original): "El manual está en español \"argentino\", lo quiero en español de España. También quiero la versión en inglés y que puedas cambiar entre un idioma y otro." + corrección "No has hecho nada."
