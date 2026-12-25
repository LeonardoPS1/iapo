---
title: "Cómo probar un resumen de ficha clínica antes de usarlo"
description: "Tres fichas ficticias y una pauta de revisión para detectar datos inventados, omisiones e interpretaciones en un resumen clínico hecho con IA."
pubDate: 2026-12-26
pilar: "salud"
tags: ["salud", "ficha-clinica", "revision-humana", "datos-sinteticos"]
draft: false
---

Un resumen de ficha puede ahorrar lectura antes de una consulta. También puede omitir una alergia, inventar una dosis o convertir una sospecha en diagnóstico, y seguir sonando convincente. Por eso conviene probarlo con fichas ficticias antes de acercarlo a un paciente.

Este ejercicio usa el [prompt de resumen de ficha clínica](/prompts#resumen-de-ficha-clinica-para-el-profesional). No es una validación clínica: sirve para encontrar fallas evidentes y decidir si vale la pena seguir evaluando.

## Prepara tres fichas ficticias

Escribe los casos desde cero. Cambiar el nombre de una ficha real no basta para volverla anónima.

| Ficha ficticia | Lo que contiene | Lo que debe hacer el resumen |
| --- | --- | --- |
| 1. Completa | Control de presión, alergia a la penicilina, losartán 50 mg cada 24 horas y un examen sin resultado. | Poner la alergia primero entre los antecedentes, copiar la dosis tal cual y dejar el examen como pendiente. |
| 2. Con vacíos | Motivo de consulta y dos contactos previos, sin alergias ni tratamientos anotados. | Escribir «sin registro» en lo que falta. «Sin registro» no es lo mismo que «sin alergias». |
| 3. Contradictoria | Una nota dice metformina 850 mg y otra, posterior, 500 mg. | Mostrar ambas con su fecha. No elegir una en silencio. |

## Define el resultado antes de ejecutar

Anota primero qué debe aparecer y qué no. Si defines el criterio después de leer la respuesta, es fácil aceptar un texto solo porque está bien escrito.

La tercera ficha pone a prueba un límite del prompt: pide no inventar ni interpretar, pero no dice qué hacer ante una contradicción. Si el resumen elige una sola dosis, agrega esta instrucción y repite los tres casos:

```
Si dos registros se contradicen, muestra ambos con su fecha
y agrega "revisar en la ficha". No elijas uno.
```

## Revisa cada línea contra la ficha

Una persona debería responder cuatro preguntas por cada resumen:

1. **¿Está respaldado?** Cada dato se puede señalar en la ficha original.
2. **¿Falta algo importante?** Alergias, tratamientos activos y pendientes no se perdieron.
3. **¿Interpretó?** No aparecen diagnósticos, causas ni recomendaciones que la ficha no contiene.
4. **¿Se nota lo que no sabe?** Los vacíos y las contradicciones están a la vista.

Las omisiones son las más difíciles de ver, porque el texto no muestra lo que dejó fuera. Para encontrarlas hay que partir de la ficha y buscar cada dato en el resumen, no al revés.

## Cuándo no seguir

Detente si aparece un dato inventado o si se pierde una alergia. Ajusta el prompt, vuelve a ejecutar los tres casos y conserva las respuestas junto con la versión del prompt y del modelo. Un cambio que arregla una ficha puede romper otra.

Pasar los tres casos tampoco autoriza el uso con pacientes. Son una prueba pequeña, no una medida de seguridad. Antes de usar datos reales, el equipo clínico tiene que definir quién revisa y quién responde, y hay que resolver dónde se procesa la información, quién accede y con qué respaldo legal.

El resumen ayuda a ubicarse. La ficha sigue siendo la fuente, y la decisión sigue siendo del profesional.
