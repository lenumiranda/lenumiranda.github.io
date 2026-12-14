# elenamiranda.com.ar

Portfolio de Elena Miranda en español, inglés y portugués.

HTML, CSS y JavaScript sin dependencias. `build.mjs` genera una página por
idioma en `dist/`, más sitemap, robots y 404.

## Ver en tu computadora

Necesitás Node 20 o más y Python (para el servidor local).

```bash
node build.mjs
python3 -m http.server 8000 -d dist
```

Abrí http://localhost:8000. En Windows, el segundo comando es
`py -m http.server 8000 -d dist`.

## Publicar

`git push` a `main`. El workflow `.github/workflows/deploy.yml` corre
`node build.mjs` y publica `dist/` en GitHub Pages.

## Dónde cambiar cosas

- Textos del inicio y casos: `src/copy.js`.
- Trayectoria y Apacheta: `src/subpages.js`.
- Diseño: `src/style.css` y `src/subpage.css`.
- Imágenes: `src/assets/`.

Más detalle en `CLAUDE.md`.
