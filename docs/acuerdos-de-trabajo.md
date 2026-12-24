# Acuerdos de trabajo — Closet Bloom (CB)

## 1. Workflow del tablero

| Estado | Qué significa | Quién mueve la tarjeta y cuándo |
|---|---|---|
| To Do | Lista para empezar, con criterios de aceptación y story points | El Product Owner, al planificar el sprint |
| In Progress | Se está trabajando en su rama o espera la aprobación del PR | Quien la toma, al crear la rama |
| Done | Su PR está fusionado en `main` y cumple la Definition of Done | El flujo de Jira, al fusionar el PR |

Automatizaciones activas:

- `CB – Bug entra priorizado`: asigna prioridad High y la etiqueta `reportado-cliente` a cada bug nuevo.
- `CB – Tomar historia`: al pasar una historia a In Progress, la asigna y comenta la rama sugerida.
- `CB – PR fusionado → Done`: al fusionar el PR, pasa el elemento a Done si no tiene otros PR abiertos.

## 2. Definition of Done

Una historia está en Done solo cuando:

- [ ] Cada criterio de aceptación está comprobado con un test o con una prueba manual descrita en el PR.
- [ ] El check `tests` está en verde.
- [ ] Un colaborador aprobó el PR.
- [ ] El PR está fusionado en `main`.
- [ ] El README lista la función nueva.

**Qué se comprueba solo:** GitHub exige la aprobación y el check `tests` antes del merge, y Jira mueve la tarjeta a Done. Los tests por criterio y el README dependen de quien desarrolla.

**Si una historia no cumple:** no se da por terminada y vuelve al backlog.

## 3. Convenciones de nombres

- Rama: `CB-<n>-<descripcion-corta>`
- Commit: `CB-<n> <Verbo en presente> <qué cambia>`
- Título del PR: `CB-<n> <título del elemento en Jira>`
- Smart commits: no se usan, para no exponer el correo personal en un repositorio público.

## 4. Backlog

- Lo mantiene y prioriza José Castro, como Product Owner.
- Las historias siguen el formato "Como <rol>, quiero <acción>, para <beneficio>", con escenarios Dado / Cuando / Entonces.
- Se estiman las historias con story points (1, 2, 3, 5 u 8). Una historia de 8 se divide en dos.

## 5. Lectura de las métricas del Sprint 1

- Velocity: <compromiso> puntos comprometidos y <completado> completados. <Qué significa>
- Burndown: <forma de la línea>
- Lead time y cycle time: <valores por historia y qué dicen>
- Conclusión accionable para el Sprint 2: <una decisión concreta>
- Límite de esta lectura: es un solo sprint con pocos elementos, y <duración real del sprint>. Sirve para empezar a medir, no para sacar tendencias.
