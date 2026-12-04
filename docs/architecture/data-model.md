# Modelo de datos

PostgreSQL + PostGIS. La cadena central de ejecución:

```text
Path → PathStep → Action → UserAction → ActionEvidence → ImpactRecord
```

## Decisiones de modelado

- **Multi-territorio desde el inicio:** `territories` jerárquica (país → provincia → departamento → localidad → barrio) + `territory_profiles` (clima, agua, suelos, riesgos, estaciones). San Juan no acopla el modelo.
- **Lugares con privacidad diferenciada:** cada `place` tiene `exact_geometry` (privada) y `public_geometry` (aproximada, para mapas públicos). `visibility` define privado / barrio / público.
- **Diagnóstico desacoplado del resultado:** `diagnostics` (respuestas, estado) separado de `diagnostic_results` (fortalezas, riesgos, oportunidades) y `dimension_scores`. Permite evolucionar el cuestionario sin recalcular históricos.
- **Motor y contenidos como datos:** reglas de diagnóstico, rutas y fichas viven en `packages/shared` (JSON/TS), no en el código de la API.

## Grupos de tablas

| Grupo | Tablas | Función |
|---|---|---|
| Identidad | `users`, `user_profiles`, `organizations`, `memberships`, `facilitator_profiles` | Personas, organizaciones, roles |
| Territorio | `territories`, `territory_profiles`, `places` | Contexto geográfico y espacios de intervención |
| Diagnóstico | `diagnostic_templates`, `diagnostics`, `diagnostic_results`, `dimension_scores` | Evaluación y Mapa Regenerativo |
| Prácticas | `paths`, `path_steps`, `actions`, `action_steps`, `action_requirements`, `user_actions`, `action_evidence` | Rutas y ejecución |
| Conocimiento | `resources`, `resource_categories`, `species`, `seasonal_calendars`, `case_studies`, `content_reviews` | Biblioteca viva |
| Comunidad | `groups`, `group_members`, `projects`, `project_participants`, `project_tasks`, `events`, `event_registrations`, `offers_needs` | Colaboración colectiva |
| Impacto | `metric_definitions`, `impact_records`, `impact_aggregates`, `goals` | Medición, agregación, metas |

## Roles

`user` · `community_leader` · `facilitator` · `organization_admin` · `content_editor` · `platform_admin` (+ `guest` de lectura pública).

## Estados de `UserAction`

```text
suggested → saved → in_progress → completed → verified → archived
```

`verified` = evidencia suficiente según las reglas de la acción, no validación humana automática.

## Dimensiones semilla (tabla `dimensions`)

`agua` · `suelo_alimentos` · `biodiversidad_territorio` · `energia_clima` · `habitat_construccion` · `residuos_circularidad` · `economia_produccion` · `comunidad_gobernanza` · `salud_cultura_bienestar`

## Métricas semilla (11)

| Código | Métrica | Unidad |
|---|---|---|
| `water_saved` | Agua ahorrada | litros |
| `water_harvested` | Agua captada | litros |
| `organic_waste_composted` | Residuos orgánicos compostados | kg |
| `food_produced` | Alimentos producidos | kg |
| `soil_improved_area` | Superficie de suelo mejorado | m² |
| `native_plants_planted` | Plantas nativas implantadas | unidades |
| `energy_generated` | Energía generada | kWh |
| `energy_saved` | Energía ahorrada | kWh |
| `waste_diverted` | Residuos desviados | kg |
| `community_participants` | Participantes activos | personas |
| `volunteer_hours` | Horas de voluntariado | horas |

Cada métrica declara unidad, método de cálculo, fuente y nivel de confianza. Nunca se presenta una estimación como dato verificado.

## Índices prioritarios

- `places(territory_id)` y `places(public_geometry)` GiST (geoespacial).
- `diagnostics(place_id)`, `user_actions(user_id)`, `user_actions(place_id)`.
- `impact_records(place_id)`, `impact_records(metric_id)`.
- `events(starts_at)`.

## Reglas de integridad

- Un `place` pertenece a una persona o a una organización.
- Un `diagnostic` siempre a un `place` y un `user`.
- Una `user_action` a usuario + lugar + acción.
- Un `impact_record` siempre referencia una métrica definida.
- Sin inscripciones ni membresías duplicadas; sin puntajes duplicados por diagnóstico y dimensión.

## Reglas de negocio

1. **Contexto territorial obligatorio:** ninguna recomendación sin ubicación aproximada.
2. **Diagnóstico progresivo:** ≤ 12 preguntas iniciales; más sólo para desbloquear rutas o calcular impacto.
3. **Recomendación explicable:** siempre se muestran las razones.
4. **Acción verificable:** sólo contribuye a métricas validadas si declara método y, cuando corresponde, evidencia.
5. **Impacto transparente:** toda métrica con fórmula, unidad, fuente, nivel de confianza, fecha y posibilidad de corrección.
6. **Comunidad con límites:** normas públicas, reportes, moderación y trazabilidad.
7. **Privacidad por diseño:** ubicación exacta privada por defecto (privada / aproximada / pública con consentimiento).
