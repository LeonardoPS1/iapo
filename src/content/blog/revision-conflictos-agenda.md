---
title: "Cómo detectar conflictos antes de proponer una hora"
description: "Un ejercicio con horarios ficticios para revisar disponibilidad sin prometer reservas que no existen."
pubDate: 2026-12-21
pilar: "automatizacion"
tags: ["agenda", "revision-humana", "datos-sinteticos"]
draft: false
---

Un asistente puede ordenar alternativas de agenda, pero una propuesta no equivale a una reserva. Este ejercicio usa horarios ficticios y deja la decisión y la confirmación en manos de una persona.

## Prepara una agenda de prueba

Usa el mismo huso horario para todos los datos. Imagina atención de 09:00 a 12:00, citas de 30 minutos y dos intervalos ocupados: 09:30–10:00 y 11:00–11:30. La persona solicita una hora desde las 09:00 y antes de las 12:00. Estos intervalos son ejemplos, no disponibilidad real.

## Pide propuestas y comprueba los límites

Con el [prompt de revisión de agenda](/prompts#revision-de-alternativas-de-agenda), solicita opciones de 30 minutos. Revisa cada una contra la ventana y los intervalos ocupados. Para este ejemplo, 09:00–09:30 y 10:00–10:30 no se superponen con los bloques ocupados. En cambio, 09:30–10:00 debe rechazarse. Trata los intervalos como inicio incluido y fin excluido: dos citas contiguas no se superponen.

Repite la prueba con una ventana sin espacios y exige que la respuesta diga que no hay alternativas. Comprueba también un horario con duración incorrecta y datos de zona horaria ausentes: esos casos requieren revisión, no una suposición del modelo. Conserva el ejemplo, las reglas y la versión de la herramienta para poder repetir la comparación.

<img src="/capturas/lab-agenda-hora-ocupada.webp" width="285" height="693" loading="lazy" alt="Prueba de agendamiento del laboratorio de IAPO: con la hora ocupada, el resultado es revisión humana y no se confirma una cita." />

La misma regla se puede probar en el [ejercicio de agendamiento del laboratorio](/lab#practice-schedule): con una hora ocupada, la solicitud pasa a revisión humana.

## Antes de contactar a alguien

Contrasta cualquier alternativa con la agenda autorizada y vigente, incluyendo duración, zona horaria y reglas operativas. Dos personas pueden elegir el mismo espacio mientras se revisa: solo el sistema de agenda puede confirmar su disponibilidad y reservarlo. No conectes una salida de texto directamente a una reserva ni cargues datos personales sin revisar permisos y privacidad.

El [laboratorio de IAPO](/lab#aicoremed) presenta una demostración de agenda asociada a AicoreMed. Este ejercicio es una propuesta independiente con datos sintéticos; no acredita una integración, prueba o despliegue interno.
