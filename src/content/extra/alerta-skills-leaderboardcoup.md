---
title: "Skills en tendencia bajo sospecha: una alerta para agentes de IA"
headline: "La popularidad no garantiza seguridad"
intro: "Una investigación de JFrog describe una campaña que usa skills para distribuir un infostealer en Windows y aparecer en posiciones destacadas de un directorio."
description: "Qué encontró JFrog, por qué omitimos las skills del ranking y qué límites tiene la evidencia."
pubDate: 2026-12-21
featured: false
draft: false
sources:
  - label: "JFrog Security Research — LeaderboardCoup, 21 de diciembre de 2026"
    url: "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
  - label: "OpenAI — supervisión humana en investigación con IA, 18 de diciembre de 2026"
    url: "https://openai.com/index/human-oversight-of-ai-research/"
---

El 21 de diciembre, [JFrog publicó una investigación](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) sobre una campaña llamada LeaderboardCoup. Según sus investigadores, las skills analizadas inducen a ejecutar un script que descarga un infostealer para Windows. También describen resultados destacados en skills.sh asociados a los mismos orígenes.

En nuestra consulta del directorio aparecieron entre los primeros resultados skills de un origen que JFrog identifica en la campaña. Por precaución, omitimos esa lista del ranking y no enlazamos las skills afectadas. Un contador de instalaciones no acredita seguridad ni equivale a personas reales usando una herramienta. JFrog observó patrones sospechosos en las cifras, pero señala que no puede demostrar que sean falsas ni conoce el mecanismo detrás de ellas.

La investigación analizó muestras concretas y documentó coincidencias entre ellas; eso no significa que haya probado individualmente cada skill del catálogo. Tampoco implica que todas las skills de la plataforma sean maliciosas. Antes de incorporar una, revisa su origen y los comandos que solicita con las prácticas de seguridad de tu equipo; no ejecutes componentes sospechosos para comprobarlos.

Elegimos esta noticia por su relevancia inmediata para quienes buscan recursos para agentes: el riesgo afecta directamente una de las fuentes del ranking de esta edición. También consideramos el [informe de OpenAI del 18 de diciembre](https://openai.com/index/human-oversight-of-ai-research/) sobre supervisión humana de agentes; es importante para el trabajo responsable con IA, pero esta alerta requiere atención más inmediata para quienes evalúan instalaciones. Esta prioridad es un juicio editorial, no una medición objetiva de impacto.