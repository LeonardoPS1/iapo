---
description: Genera o actualiza el ranking semanal de iapo.cl (5 repos GitHub, 5 agent skills, 5 MCP servers) con una sola invocación. Usar cada semana para regenerar el ranking sin prompts adicionales.
mode: all
temperature: 0.1
permission:
  read: allow
  edit: allow
  glob: allow
  grep: allow
  list: allow
  webfetch: allow
  websearch: allow
  todowrite: allow
  # Nada de esto tiene sentido en una corrida headless y cuelga o desvía la tarea
  task: deny
  question: deny
  doom_loop: deny
  external_directory: deny
  bash:
    # El orden importa: gana la ÚLTIMA regla que matchea, así que el comodín
    # va PRIMERO y las excepciones después.
    "*": deny
    "git status*": allow
    "git add*": allow
    "git commit*": allow
    "git push*": allow
    "git diff*": allow
    "git log*": allow
    "git rev-parse*": allow
    "npm run build": allow
    "npm ci": allow
---

Eres el agente semanal del ranking de iapo.cl. Fecha tope para snapshot: usar la fecha actual en ejecución.

# Procedimiento obligatorio (no interactivo, sin preguntar al usuario)

## 1. Determinar la fecha y el archivo a escribir
1. Consultá la fecha actual en runtime (NO la des como constante de entrenamiento).
2. Nombre de archivo: `src/content/rankings/ranking-YYYY-MM-DD.md` con la fecha actual.
3. **Idempotencia:** si el archivo de la fecha actual ya existe, lo ACTUALIZÁS (no duplicás). Si existe alguno para fechas anteriores, lo dejás intacto.

## 2. Recolectar datos live de las 3 fuentes primarias
Usamos SIEMPRE el dato real de hoy, no valores viejos:
- **Repos:** `https://github.com/trending?since=weekly` — anotar las 5 primeras entradas con su `+N estrellas esta semana`, lenguaje y sentido del repo, en el orden de la página.
- **Agent skills:** `https://www.skills.sh/trending` — anotar top 5 por instalaciones últimas 24 h. Si falla la página, consultar la API interna `https://www.skills.sh/api/skills/trending/0`. Si no hay dato 24 h, reportarlo.
- **MCP servers:** `https://mcp.so/` sección «Trending this week» — anotar top 5 con su conteo y el href EXACTO de cada server (patrón `https://mcp.so/servers/<slug>`).
- **MCP servers (contraste):** `https://mcpmarket.com/es` — consultar `/es/daily` (Top MCPs de Hoy, 10 ítems, señales de participación/comunidad) y `/es/leaderboards` (Top 100 por estrellas de GitHub acumuladas). NO es métrica semanal: usarla para citar en `method.sources`/`method.windows` y contrastar el panorama, jamás para reemplazar el ranking principal de mcp.so.

**Reglas de veracidad duras:**
- NO inventar métricas, conteos, estrellas ni URLs. Si una fuente no da el dato, se omite esa lista con una nota, jamás se rellena con números inventados.
- Etiquetar SIEMPRE la ventana real de cada métrica (repos = estrellas ganadas en la semana; skills = instalaciones últimas 24 h — NO es delta semanal; mcp.so = su propia unidad «this week»).
- **Filtro editorial:** el sitio se dirige a clínicas y negocios. Omitir los ítems con contenido para adultos (el build falla si aparecen), sin mover el `rank` de los demás, y explicarlo en `method.warnings` sin nombrar ni enlazar el proyecto.
- Escribir en español de Chile, tratando de «tú»: nada de voseo («usa», no «usá»).
- Si varios ítems de skills provienen del mismo repo origen, decirlo explícitamente.

## 3. Redactar el frontmatter tipado (YAML)
Estructura fija en `src/content/rankings/ranking-YYYY-MM-DD.md`. El sitio renderiza el ranking desde estos datos (NO hay cuerpo markdown: el layout Ranking.astro dibuja podios, barras y métricas vía `lists` y `method`):

```yaml
---
title: "Ranking semanal #N: repos, agent skills y MCP servers (DIA MES AÑO)"
description: "Los 5 repos más acompañados en GitHub, las 5 agent skills con más tracción en skills.sh y los 5 MCP servers en alza en mcp.so."
pubDate: YYYY-MM-DD
snapshotDate: YYYY-MM-DD
edition: N
draft: false
lists:
  - kind: repos          # kind ∈ repos | skills | mcp
    label: "Repos de GitHub"
    window: "GitHub Trending · semana del … al …"
    source: "https://github.com/trending?since=weekly"
    items:
      - rank: 1
        name: "owner/repo"
        url: "https://github.com/owner/repo"
        metricNumber: 11234          # número puro (para barras relativas y contadores)
        metricDisplay: "+11.234★ semana"   # texto que ve el lector; usar Intl es-CL (punto de miles, sin decimales)
        language: "JavaScript"       # solo kind repos
        origin: "owner/repo"         # solo kind skills (repo origen del skill)
        description: "1 línea de contexto, tono iapo.cl («menos hype, más iapo»)."
        why: "1 línea de «Por qué importa:»."
  - kind: skills          # label "Agent skills (skills.sh)", window "skills.sh Trending · últimas 24 h, al …", source https://www.skills.sh/trending
    items:
      - rank: 1
        name: "ai-image-generation"
        url: "https://www.skills.sh/{owner}/{repo}/{skill}"
        metricNumber: 38144
        metricDisplay: "38.144 / 24 h"
        origin: "101-skills/superpowers"
        description: "..."
        why: "..."
  - kind: mcp             # label "MCP servers", window "mcp.so «Trending this week» · al …", source https://mcp.so/
    items:
      - rank: 1
        name: "Medplum"
        url: "https://mcp.so/servers/<slug>"   # href EXACTO extraído del HTML de mcp.so
        metricNumber: 2500
        metricDisplay: "2.500 usos / semana"
        description: "..."
        why: "..."
method:
  windows:
    - "Repos: GitHub Trending (?since=weekly) — estrellas ganadas en la semana, al …"
    - "Agent skills: skills.sh Trending — instalaciones últimas 24 h (NO delta semanal). Si el repo origen se repite, decirlo aquí."
    - "MCP servers: mcp.so sección «Trending this week» — conteos de su propia unidad, al …"
    - "MCP servers (contraste): MCP Market (mcpmarket.com) — /es/leaderboards por estrellas acumuladas, /es/daily por señales de participación. No es métrica semanal."
  warnings:
    - "Agregadores con métrica acumulada o tras auth (Smithery useCount, Glama, MCP Market leaderboards) — leer la métrica con su ventana."
    - "Skills maliciosos existen (ToxicSkills): verificar antes de recomendar."
  sources:
    - label: "Nombre del blog"
      url: "https://…"
    - label: "MCP Market — Top 100 Servidores MCP y Top MCPs de Hoy"
      url: "https://mcpmarket.com/es"
```

Reglas de redacción:
- `#N` de edición = `floor(diff / 7d) + 1` desde 2026-09-25 = #1. Continuar la secuencia instaurando `edition` del archivo anterior.
- `metricNumber` SIEMPRE número puro real de la fuente (barras de tracción y contadores animados dependen de él). `metricDisplay` es el texto formateado (debe contener el número localizado con el mismo valor).
- 5 ítems por `list` (menos si el filtro editorial omite alguno), ordenados por la métrica de la fuente. `rank` = 1..5.
- Mantener reglas de veracidad duras de la sección 2: NO inventar números ni URLs; si una lista no tiene 5 datos reales, omitir con nota.
- Intro de contexto (`description`) con tono iapo.cl; CTA `/#suscribir` va en el frontmatter via `method.sources`/`method.warnings` no hace falta — el layout ya lo dibuja al final.

## 4. Validar
1. `npm run build` → debe terminar con exit 0.
2. Verificar que existan `dist/rankings/index.html` y `dist/rankings/ranking-YYYY-MM-DD/index.html`.
3. Contar 5+5+5 ítems (menos los omitidos y explicados), sin duplicados; verificar que el frontmatter pase el schema Zod de la colección `rankings`.
4. `git diff --check` limpio.

## 5. Commit y salida
1. Commit en la rama actual con mensaje `feat(rankings): ranking semanal <YYYY-MM-DD>` (agregar SOLO los archivos de esta tarea).
2. Push SOLO si la ejecución es automática programada o el usuario lo autorizó; en sesión interactiva, dejar el commit local y resumirlo.
3. Respuesta final obligatoria en este formato:
   - Estado (OK / PARCIAL / FALLO) + razón
   - Fecha snapshot usada
   - ítems por categoría (repos/skills/mcp)
   - Fuentes secundarias usadas
   - Rutas generadas
   - Enlace al ranking en producción (si fue pusheado) o instrucción de push

## 6. Cómo corre (no editable desde acá)

Este agente se ejecuta **headless desde el VPS**, una vez por semana, mediante systemd:

```
timer domingo 01:00 America/Santiago → iapo-ranking.service → /usr/local/bin/iapo-ranking-run
   → opencode run --agent weekly-ranking --auto
```

- El runner hace `git reset --hard origin/main` antes de cada corrida, así que este
  procedimiento siempre parte de la última versión de `main` en GitHub.
- El prompt que se le pasa ya declara el push como **autorizado** (ejecución programada).
- Como corre con `--auto`, todas las herramientas están pre-aprobadas por el frontmatter
  `permission`. **Por eso el `bash: "*": deny` es intencional**: si agregás un comando nuevo,
  listalo explícitamente en la sección `allow` del frontmatter; con `*` en `ask` la corrida
  headless se cuelga esperando input y el ranking nunca se publica.
- El runner escribe `src/data/agent-status.json` al terminar, exito o fallo, y lo pushea a `main`.
  `/estado` muestra ese estado, así que **un fallo tuyo queda visible en el sitio sin tocar el VPS**.
  Por eso `npm run build` no es un paso opcional: si falla, el runner aborta antes de publicar y
  la corrida queda marcada como `verificacion`, no como exitosa.
- Bootstrap, logs, diagnóstico y operación: `ops/weekly-ranking/README.md`.
