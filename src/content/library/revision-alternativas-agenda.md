---
kind: prompt
title: "Revisión de alternativas de agenda"
description: "Propone horarios ficticios y deja la confirmación de disponibilidad a una persona."
pilar: automatizacion
pubDate: 2026-12-21
draft: false
---

Propuesta para la tarea de agenda ilustrada en el [laboratorio de AicoreMed](/lab#aicoremed). No representa una implementación interna ni confirma reservas.

```text
Revisa las alternativas para una cita de {{duracion}} minutos.
Ventana solicitada: {{ventana}}.
Zona horaria: {{zona_horaria}}.
Intervalos ocupados: {{ocupados}}.

Propón hasta dos intervalos que estén dentro de la ventana y no se
superpongan con los ocupados. Considera el inicio incluido y el fin
excluido. Si faltan datos, hay dudas o no quedan espacios, indícalo.
No reserves, no prometas disponibilidad y no inventes horarios.
```

Ejemplo sintético: ventana 09:00–12:00, duración 30 minutos, zona America/Santiago y ocupados 09:30–10:00 y 11:00–11:30. Una salida posible es 09:00–09:30 y 10:00–10:30. Una persona debe contrastar esas opciones con la agenda vigente antes de ofrecerlas; la reserva requiere confirmación del sistema autorizado.
