# PENDIENTES

Lo que falta, en orden de impacto. Nada de esto se ve en el sitio.

## 1. Pasar el repo a la cuenta `lenumiranda` (lo hace Elena)

- [HACER] Crear el repo vacío `lenumiranda.github.io` en
  https://github.com/new (público, sin README ni licencia).
- [HACER] Avisar en la sesión de Claude para que suba el código ahí.
- [HACER] En el repo viejo `elenano96/elenano96.github.io`: Settings → Pages
  → borrar el custom domain. Un dominio solo puede estar en un repo.
- [HACER] En el repo nuevo: Settings → Pages → Source "GitHub Actions";
  Custom domain `elenamiranda.com.ar`; esperar el check verde; Enforce HTTPS.
- [HACER] Cloudflare → DNS: el CNAME `www` pasa de `elenano96.github.io` a
  `lenumiranda.github.io` (sigue en "DNS only").
- [HACER] Cuando el sitio ande desde el repo nuevo: archivar o borrar el repo
  viejo.
- Efecto a saber: con un repo `lenumiranda.github.io` con dominio propio, los
  otros sitios publicados de la cuenta (por ejemplo `pm-dashboard-public`)
  pasan a verse en `elenamiranda.com.ar/pm-dashboard-public/`. GitHub
  redirige las direcciones viejas solo.

## 2. Email de contacto

- [HACER] Crear `src/contacto.txt` con el email en una sola línea. Mientras
  falte, "Escribime" y los links de servicios llevan a LinkedIn.

## 3. Revisar contenido

- [REVISAR] Inglés: el sitio dice B1; el CV anterior decía A2.
- [REVISAR] Cifras: "10+ bancos" y "5 cuentas corporativas". Que coincidan
  con el CV y que puedas sostenerlas en una entrevista.
- [REVISAR] Confidencialidad: con nombres reales (Accusys, ENTA TGA, Domo
  Solutions, AstraZeneca, BCRA, Toltech, Mobomo, OSDE, NoxsLabs), revisá que
  ningún contrato o acuerdo de confidencialidad lo impida.
- [REVISAR] Capturas de Toltech (intranet) y Abrapampa: el sitio dice que se
  ocultaron datos personales; confirmalo con zoom.
- [REVISAR] Tablero: "reemplazó planillas manuales para cinco cuentas". Y
  corregir "EVM" en tu CV: la herramienta no calcula valor ganado.
- [REVISAR] Apacheta: el link a la maqueta cambió a
  `claude.ai/artifact/9kSQgTw2kYC5SYNhYxG29e`. Confirmá que es la versión
  pública correcta y que NoxsLabs está de acuerdo en aparecer.
- [REVISAR] Títulos y descripciones para Google (`META` en `src/copy.js`), en
  los tres idiomas. Los escribí con frases de la v2.
- [REVISAR] Portugués: que lo lea alguien con portugués nativo si podés.
- [DECIDIR] El proyecto "Consultor de stacks" del sitio anterior no está en
  la v2. Queda afuera salvo que lo quieras volver a sumar.

## 4. Después de publicar

- [HACER] Google Search Console: agregar `elenamiranda.com.ar` (verificación
  por DNS en Cloudflare) y enviar `https://elenamiranda.com.ar/sitemap.xml`.
- [HACER] Verificar el dominio en GitHub (Settings del perfil → Pages → Add
  a domain → registro TXT en Cloudflare). Evita que otra cuenta lo tome.
- [HACER] Verificación en dos pasos en GitHub, Cloudflare y Gmail.
- [HACER] Probar cómo se ve el link al compartirlo (LinkedIn Post
  Inspector: https://www.linkedin.com/post-inspector/).
