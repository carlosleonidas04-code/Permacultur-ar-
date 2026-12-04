# Experiencia de usuario y pantallas clave

## Mapa de experiencia

```text
Bienvenida
   ↓
Elegí tu escala: hogar / barrio / institución / finca / organización
   ↓
Ubicá tu territorio
   ↓
Diagnosticá en 5 minutos (≤ 12 preguntas)
   ↓
Mapa Regenerativo
   ↓
Elegí una ruta prioritaria
   ↓
Activá acciones
   ↓
Registrá avances y evidencias
   ↓
Visualizá impacto
   ↓
Conectá con comunidad, proyectos y aliados
```

Flujo mínimo viable: completo en menos de 10 minutos (cuenta o invitado → escala → ubicación → 8-12 preguntas → Mapa Regenerativo → ruta → primera acción → resultado → invitar o unirse).

## Reglas de producto

- Primero acción, después complejidad: no exigir conocimiento permacultural.
- Contexto antes que catálogo: mostrar primero lo relevante para el territorio del usuario.
- Progreso visible: cada acción produce una señal de avance.
- Colectivo desde el inicio: invitar, unirse y compartir desde la primera experiencia.
- Datos mínimos; transparencia en cada cálculo; no culpabilizar; accesibilidad AA.

## Pantallas clave

1. **Bienvenida** — valor en menos de 10 segundos. «Diseñá regeneración: desde tu hogar hasta tu territorio.» Botones: `Comenzar` / `Explorar sin cuenta`.
2. **Elegí tu escala** — la elección adapta diagnóstico, rutas, métricas y funciones visibles.
3. **Territorio** — provincia/departamento/localidad, tipo de espacio, superficie, agua, sol, experiencia. Resultado inmediato contextual: «Estás en una zona árida de San Juan. Podemos priorizar agua, sombra, compostaje y especies adaptadas.»
4. **Diagnóstico** — una pregunta por pantalla, opciones visuales, «no sé», guardado automático, progreso visible.
5. **Mapa Regenerativo** — flor interactiva de 9 pétalos con nivel por dimensión (Inicio 0-39 / En desarrollo 40-69 / Consolidado 70-100). Es un mapa de oportunidades, no un puntaje moral.
6. **Rutas recomendadas** — 2 o 3 rutas, nunca una lista infinita. Cada tarjeta muestra prioridad, costo, duración y **las razones de la recomendación**.
7. **Detalle de ruta** — propósito, requisitos, plan por etapas, acciones, costo, tiempo, impacto, recursos, comunidad, indicadores.
8. **Acción concreta** — título, por qué importa, materiales, 3-6 pasos, tiempo, costo, advertencias, evidencia, siguiente acción sugerida.
9. **Registro de evidencia** — foto, medición, notas. Feedback inmediato con estimación y nivel de confianza.
10. **Panel de impacto** — métricas personales y colectivas con unidad, período y confianza. Exportable para organizaciones.
11. **Comunidad y mapa** — proyectos, eventos, grupos, ofertas y necesidades cercanos; normas visibles desde el onboarding.
12. **Explorar** — búsqueda sin diagnóstico obligatorio; filtros por dimensión, necesidad, escala, nivel y presupuesto.

## Estados vacíos

| Situación | Mensaje | Acción |
|---|---|---|
| Sin diagnóstico | «Todavía no conocemos tu lugar» | «Hacé el diagnóstico en 5 minutos» |
| Sin acciones | «Tu ruta está lista para comenzar» | «Elegí tu primera acción» |
| Sin comunidad cercana | «Aún no hay proyectos cercanos» | «Creá un grupo o invitá a alguien» |
| Sin impacto | «Todavía no registraste avances» | «Completá tu primera acción» |
| Sin conexión | «Algunas funciones requieren conexión» | «Accedé a guías guardadas» |

## Navegación

- Usuario individual: Inicio · Mi lugar · Mapa Regenerativo · Rutas · Acciones · Comunidad · Recursos · Impacto.
- Organización: Resumen · Lugares y proyectos · Participantes · Rutas y acciones · Eventos · Impacto · Reportes.
- Móvil primero: máximo 5 destinos principales visibles.

## Personas usuarias de referencia

- **Marta, vecina de San Juan:** huerta y menos residuos, poco tiempo, sin conocimientos previos. «Quiero empezar algo simple que realmente funcione.»
- **Escuela San Martín:** patio, residuos orgánicos, interés educativo. «Queremos convertir el patio en una experiencia de aprendizaje.»
- **Finca Los Andes:** riego y suelo, experiencia productiva pero poca digital. «Necesito prácticas viables para mi territorio.»
- **Municipio San Juan:** mapa, convocatorias, datos agregados sin exponer datos personales.

## Componentes base

`ActionCard` · `PathCard` · `DimensionBadge` · `ImpactStat` · `TerritoryChip` · `ResourceCard` · `ProjectCard` · `EventCard` · `MapPin` · `ProgressBar` · `EmptyState` · `TrustBadge`.

## Métricas de experiencia (metas iniciales)

| Métrica | Meta |
|---|---|
| Time to first action | < 10 minutos |
| Diagnóstico completado | 60% |
| Rutas iniciadas | 50% de activados |
| Acción completada | 40% |
| Retención 30 días | 25% |
| Task success sin ayuda | 85% |
| SUS > 75 · CSAT > 4,2/5 · NPS > 30 | |
