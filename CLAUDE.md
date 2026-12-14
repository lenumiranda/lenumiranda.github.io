# CLAUDE.md

Portfolio trilingüe (ES, EN, PT) de Elena Miranda. HTML, CSS y JavaScript sin
frameworks ni dependencias. Un script de Node (`build.mjs`) genera una página
HTML completa por idioma en `dist/`. Publicado en GitHub Pages con dominio
propio.

## Contexto para cada sesión nueva

Leé esto, `PENDIENTES.md` (lo que falta) y `DECISIONES.md` (lo ya decidido:
no volver a discutirlo) antes de proponer cambios.

- Sitio: https://elenamiranda.com.ar (ES en `/`, EN en `/en/`, PT en `/pt/`).
- Repo: cuenta de GitHub `lenumiranda`, rama `main`.
- Dominio en NIC.ar, DNS en Cloudflare: 4 registros A a GitHub Pages y CNAME
  `www`, **todos "DNS only" (nube gris)**. No activar el proxy naranja.
- GitHub Pages: origen "GitHub Actions", custom domain cargado, Enforce HTTPS.
- La v2 (diseño actual) reemplazó al sitio Astro anterior en diciembre de
  2026. Lo que diga el historial sobre Astro, "documento técnico editorial",
  cobalto o reglas de "sin nombres de empresas" ya no aplica.
- Elena trabaja desde distintos dispositivos y su nivel de programación es
  básico: explicaciones paso a paso, en español, simples pero técnicamente
  correctas.

### Flujo de trabajo

1. `git pull` antes de tocar nada.
2. Hacer el cambio en los tres idiomas.
3. `node build.mjs` (tiene que terminar con "Listo") y revisar en
   `python3 -m http.server 8000 -d dist` → http://localhost:8000.
4. Commit con mensaje en español y `git push` a `main`: se publica solo en
   alrededor de un minuto. Verificar en https://elenamiranda.com.ar.
5. Si cambia algo pendiente o se decide algo, actualizar `PENDIENTES.md` o
   `DECISIONES.md` en el mismo commit.

## Dónde está cada cosa

```
build.mjs            genera dist/: páginas por idioma, sitemap, robots, 404,
                     redirecciones de las URLs del sitio viejo
src/copy.js          textos del inicio (COPY), casos del carrusel (SUITE) y
                     de "Ver más" (MORE_CASES), orden (CARD_ORDER, MORE_ORDER),
                     direcciones por idioma (ROUTES) y títulos y
                     descripciones para buscadores (META)
src/subpages.js      textos de Trayectoria y Apacheta
src/art.js           ilustraciones SVG de los casos sin captura
src/site.js          carrusel, fichas (dialog), pestañas de servicios, tema
src/subpage.js       botón de tema de las páginas internas
src/style.css        diseño, mobile y modo oscuro
src/subpage.css      estilos de Trayectoria y Apacheta
src/assets/          retrato, capturas e ilustraciones
src/contacto.txt     email de contacto (una línea). Si falta, los botones
                     de contacto llevan a LinkedIn
public/              se copia tal cual: CNAME, favicon, og/ (imágenes para
                     compartir), demos/ (copia del tablero, datos ficticios)
```

Cada caso en `copy.js` tiene, por idioma, una lista en este orden:
`[nombre, tipo, descripción, mi rol, resultado, alt de la imagen principal,
alt de las extra...]`.

## Reglas

- Todo cambio de texto va en ES, EN y PT. El inglés y el portugués se
  escriben como texto propio, no como traducción literal.
- No inventar experiencia, métricas, clientes ni opiniones de Elena. Lo que
  no se sabe va a `PENDIENTES.md`, nunca al sitio.
- Los nombres reales de empresas y clientes están permitidos (decisión de
  Elena, v2). Las demos usan datos ficticios y lo dicen.
- Sin texto de relleno ni buzzwords. Primera persona, concreto.
- El diseño de la v2 es el de referencia: no cambiar lo visual sin pedido.
  Antes de publicar un cambio visual, mirar inicio, trayectoria y una ficha
  en desktop y mobile, claro y oscuro.
- Ediciones puntuales; no reescribir archivos completos sin necesidad.
- Si agregás una página o cambiás una dirección: actualizar `ROUTES` y
  `META` en `copy.js`, y agregar la redirección vieja en `OLD` de `build.mjs`.

## Buenas prácticas ya aplicadas (mantenerlas)

- HTML completo por idioma (los buscadores no necesitan ejecutar JS).
- `canonical`, `hreflang` (es, en, pt-BR, x-default), Open Graph y Twitter
  card con imagen por idioma, datos estructurados `Person` (JSON-LD).
- `sitemap.xml` con alternativas por idioma y `robots.txt`.
- Tema: respeta la preferencia del sistema y recuerda la elección.
- `prefers-reduced-motion` desactiva animaciones.
- CSS y JS con `?v=` por compilación para que no quede caché vieja.
