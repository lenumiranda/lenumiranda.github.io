# DECISIONES

Una línea por decisión, con el porqué. Las decisiones del sitio Astro
anterior (fases 1 a 5) quedaron en el historial de git, antes del commit de
la v2; ya no aplican.

## v2 (diciembre 2026)

- Diseño y contenido nuevos, hechos por Elena (con ChatGPT). Reemplazan todo
  el diseño anterior. El visual de la v2 es la referencia.
- Sin frameworks ni dependencias: HTML, CSS y JS. Un script de Node
  (`build.mjs`) arma las páginas. Elena puede abrir y entender cada archivo,
  y no hay paquetes que actualizar.
- Una página HTML por idioma (`/`, `/en/`, `/pt/`) en lugar de cambiar el
  idioma con JavaScript en una sola URL. Con una sola URL, Google indexa un
  idioma y los demás no existen para el buscador.
- Direcciones: `/trayectoria/`, `/en/career/`, `/pt/trajetoria/`;
  `/apacheta/`, `/en/apacheta/`, `/pt/apacheta/`. Cada una en su idioma.
- Se quitó `noindex, nofollow` de la v2: impedía aparecer en Google.
- Las URLs del sitio Astro (`/trabajos/...`, `/sobre-mi/`, `/en/work/...`,
  `/en/about/`, `/notas/`) redirigen a la página nueva más cercana, para no
  dejar links rotos.
- El selector de idioma son links (`<a>`), no botones: cada idioma es una
  página. Ya no se guarda el idioma en el navegador.
- Nombres reales de empresas y clientes: permitidos, por decisión de Elena.
  "Banco Argentino" queda sin nombre; su identificador interno pasó de
  `macro` a `chatbot` porque se veía en el código fuente.
- "Probar el tablero" abre la copia alojada en el sitio
  (`/demos/automation-pm-dashboard/`), con datos ficticios. "Ver
  repositorio" apunta a `lenumiranda/pm-dashboard-public`.
- Email de contacto en `src/contacto.txt`, fuera del código. Si falta, los
  botones de contacto llevan a LinkedIn.
- GitHub visible en el pie: la cuenta `lenumiranda` está recuperada.
- Tema: respeta la preferencia del sistema la primera vez, después recuerda
  la elección (la v2 arrancaba siempre en claro).
- Imagen para compartir (Open Graph) por idioma, con el titular del inicio,
  generada con el navegador del entorno y guardada en `public/og/`.
- Favicon: el monograma "EM" de la cabecera.
- Datos estructurados `Person` (JSON-LD) en el inicio, con LinkedIn y GitHub
  en `sameAs`, para que Google relacione los perfiles.
- El repo pasa de la cuenta temporal `elenano96` a `lenumiranda`, con nombre
  `lenumiranda.github.io`. Con el dominio propio, la dirección pública no
  cambia.
- Mobile, inicio: menú alineado a la izquierda, bajada en una línea, espacio
  visible entre "Hacer" y "que", texto del intro sin cursiva (se leía como
  un bloque). Desktop sin cambios salvo el espacio entre palabras del título.
