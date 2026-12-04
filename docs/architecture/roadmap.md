# Roadmap e iteraciones

## Estrategia

Aplicar permacultura al propio proyecto: **observar e interactuar**, **empezar pequeño y obtener rendimiento**, **integrar en vez de segregar**. Primero un slice vertical end-to-end; la amplitud (dimensiones, escalas, territorios) se agrega por iteraciones.

## Iteración 0: Fundación (semanas 1-3)

Objetivo: base técnica y validación de supuestos.

- [ ] Estructura del repo, convenciones y CI/CD (GitHub Actions: lint, test, build).
- [ ] `apps/web` esqueleto Next.js PWA + `services/api` esqueleto NestJS + PostgreSQL/PostGIS (docker-compose) + migraciones core.
- [ ] Autenticación, roles y permisos.
- [ ] Módulo territorios y lugares (San Juan seed).
- [ ] **En paralelo (campo):** entrevistas con 20-30 actores de San Juan (hogares, escuelas, fincas, ONG, municipio) para validar los supuestos del diseño v1. El diseño v1 todavía no tiene validación de usuarios reales: esta es la observación previa al diseño fino.

Entregable: base técnica funcional + insights de campo incorporados al backlog.

## Iteración 1: Slice vertical «Agua que vuelve» (semanas 4-7)

Objetivo: demostrar el ciclo completo con una escala, una ruta, una dimensión.

Hogar de San Juan → registro → lugar → diagnóstico (12 preguntas) → Mapa Regenerativo → ruta «Agua que vuelve» → acción «Aplicá mulching» (30 min) → evidencia → métrica de impacto con confianza.

Incluye: panel de impacto mínimo, biblioteca mínima (10 fichas de la ruta), recomendación explicada.

## Iteración 2: MVP San Juan (semanas 8-14)

- Tres rutas (Agua que vuelve, Suelo vivo, Barrio circular).
- Biblioteca 20-30 fichas validadas.
- Grupos, eventos, inscripciones.
- Mapa básico de proyectos y recursos.
- Panel de administración de contenidos.
- Piloto en 3-5 barrios o instituciones con talleres de lanzamiento.

**Meta a 90 días:** 500 registros · 60% completa diagnóstico · 40% completa una acción · 20 proyectos · 15 eventos · 3 organizaciones adoptan.

## Iteración 3: Comunidad, organizaciones y Cuyo (meses 4-8)

- Panel organizacional (escuelas, ONG, municipios, cooperativas, regantes).
- Proyectos con metas, equipos, presupuestos y reportes exportables.
- Convocatorias y financiamiento de proyectos.
- Rutas «Casa fresca y solar» y «Territorio resiliente».
- Expansión a Mendoza y San Luis con contenidos adaptados.

## Iteración 4: Plataforma nacional (meses 8-18)

- Motor de rutas configurable por bioma, clima, normativa y cultura local.
- Red nacional de facilitadores y nodos territoriales.
- Marketplace ético, datos abiertos anonimizados, programas con gobiernos y universidades.

## Excluido del MVP

Marketplace con pagos, IA avanzada, integraciones gubernamentales profundas, app nativa, reportes corporativos complejos, funciones sociales masivas, certificaciones, finanzas automatizadas.

## Métricas de producto

| Métrica | Meta inicial |
|---|---|
| Registro | 500 en 90 días |
| Activación (diagnóstico) | 60% de registros |
| Primera acción | 40% de activados |
| Retención 30 días | 25% |
| Rutas iniciadas | 50% de activados |
| Contenido validado | 70% del catálogo |
| CSAT | > 4,2/5 |

## Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Contenidos genéricos inadecuados para zonas áridas | Validación local y co-creación con Consejo Territorial |
| Baja adopción inicial | Aliados, facilitadores, acciones simples < 30 min |
| Exceso de funciones | MVP acotado, un slice a la vez |
| Datos sensibles expuestos | Privacidad por diseño, ubicación aproximada por defecto |
| Promesas de impacto exageradas | Métodos transparentes y niveles de confianza |
| Dependencia de un solo aliado | Red diversa de organizaciones y facilitadores |
