# Portafoli de Xavier Hijós

Portafoli personal estàtic, preparat per publicar-se directament amb GitHub Pages. El projecte utilitza HTML, CSS i JavaScript natius, sense dependències ni procés de compilació.

[Veure el portafoli publicat](https://xavierhr1.github.io/)

## Previsualització local

Executa `python -m http.server 8000` a l'arrel del repositori i obre [el servidor local](http://localhost:8000/). El servidor permet que el navegador carregui els mòduls de JavaScript.

Les fitxes i els filtres de projectes s'editen a `assets/js/data/projects.js`. Cada fitxa ha de tenir una categoria que coincideixi amb un filtre.

## Estructura

```text
.
├── index.html
└── assets/
    ├── css/
    │   ├── base.css
    │   ├── components.css
    │   └── responsive.css
    └── js/
        ├── main.js
        ├── data/
        │   ├── education.js
        │   └── projects.js
        └── ui/
            ├── education.js
            ├── navigation.js
            └── projects.js
```
