# Acuerdos de trabajo — Closet Bloom (CB)

## 1. Workflow del tablero

| Estado | Qué significa | Quién mueve la tarjeta y cuándo |
|---|---|---|
| To Do | Lista para empezar, con criterios de aceptación y story points | El Product Owner, al planificar el sprint |
| In Progress | Se está trabajando en su rama o espera la aprobación del PR | Quien la toma, al crear la rama |
| Done | Su PR está fusionado en `main` y cumple la Definition of Done | El flujo de Jira, al fusionar el PR. Si el flujo se detiene, quien desarrolla la mueve a mano y anota la causa |

Automatizaciones activas:

- `CB – Bug entra priorizado`: asigna prioridad High y la etiqueta `reportado-cliente` a cada bug nuevo.
- `CB – Tomar historia`: al pasar una historia a In Progress, la asigna y comenta la rama sugerida.
- `CB – PR fusionado → Done`: al fusionar el PR, pasa el elemento a Done si no tiene otros PR abiertos. En el Sprint 1 se disparó en los cuatro PR, pero se detuvo en la condición `development[pullrequests].open = 0`, probablemente porque Jira aún no había actualizado el estado del PR. Las tarjetas se movieron a mano.

## 2. Definition of Done

Una historia está en Done solo cuando:

- [ ] Cada criterio de aceptación está comprobado con un test o con una prueba manual descrita en el PR.
- [ ] El check `tests` está en verde.
- [ ] Un colaborador aprobó el PR.
- [ ] El PR está fusionado en `main`.
- [ ] El README lista la función nueva.

**Qué se comprueba solo:** GitHub exige la aprobación y el check `tests` antes del merge. Jira debe mover la tarjeta a Done con el flujo de PR fusionado; mientras ese flujo se detenga, hay que comprobarlo a mano. Los tests por criterio y el README dependen de quien desarrolla.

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

El Sprint 1 empezó y terminó el 23 de diciembre de 2026, en menos de dos horas.

- **Velocity:** 6 puntos comprometidos y 6 completados (CB-2, CB-3 y CB-4). Se cumplió el compromiso, con un alcance pequeño.
- **Burndown:** el trabajo restante bajó en dos escalones, de 6 a 3 puntos a las 22:39 y de 3 a 0 a las 22:56. El primero junta dos historias porque sus tarjetas se movieron a Done al mismo tiempo.
- **Lead time y cycle time:**

| Historia | Creada | In Progress | Done | Lead time | Cycle time |
|---|---|---|---|---|---|
| CB-2 | 21:42 | 22:14 | 22:39 | 57 min | 25 min |
| CB-3 | 21:43 | 22:20 | 22:39 | 56 min | 19 min |
| CB-4 | 21:43 | 22:53 | 22:56 | 73 min | 3 min |

- **Qué dicen:** más de la mitad del lead time de cada historia fue espera en To Do. El cycle time de CB-4 no representa el trabajo real, porque la tarjeta pasó a In Progress segundos después del merge. Los de CB-2 y CB-3 incluyen unos 12 minutos entre el merge y el paso manual a Done.
- **Conclusión accionable para el Sprint 2:** mover cada historia a In Progress antes de crear su rama y no comprometer más de 6 puntos.
- **Límite de esta lectura:** es un solo sprint, de un día y con tres historias. Sirve para empezar a medir, no para sacar tendencias ni para comparar con otros proyectos.
