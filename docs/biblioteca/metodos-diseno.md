# Biblioteca v1 — Metodologías y herramientas de diseño en permacultura

> Fuente: examen y síntesis propios de *Manual de Metodologías y Herramientas en
> Permacultura 1 — Diseño de Lugares*, Mayi Lekuona (Maïa Permaculture), y de
> *Guía de Permacultura para el Usuario de la Tierra*, Rosemary Morrow
> (ed. CIDEP, Bariloche 2010). Síntesis con atribución; sin reproducción de
> texto extenso. El manual de Maïa se distribuye con licencia que permite obras
> derivadas con crédito y sin fines comerciales: este uso (plataforma sin fines
> de lucro) cumple ambas condiciones.
>
> Implementación: ruta **«Diseñá tu lugar»** (5 etapas) + acciones de
> observación y diseño en los seeds; señal v1.2 del motor (viento Zonda).

## Cómo usa esto la plataforma

1. **La ruta «Diseñá tu lugar»** traduce el ciclo de diseño (observar →
   analizar → diseñar → implementar → evaluar) a 5 etapas con acciones
   medibles y de baja barrera de entrada.
2. **Las acciones** (`act_mapa_sombras`, `act_relevar_especies`,
   `act_croquis_sectores`, `act_calculo_captacion`, `act_espiral_hierbas`,
   `act_cortavientos_vegetal`, `act_plan_catstrofes`) son herramientas
   concretas extraídas de esta biblioteca.
3. **El motor v1.2** usa la etiqueta territorial `strong_winds` para
   recomendar la ruta cuando hay viento fuerte sin cobertura vegetal.

## 1. Estructuras de diseño (marcos)

Marcos que ordenan el ciclo completo de diseño; la plataforma adopta un ciclo
genérico de 5 pasos compatible con varios de ellos:

| Estructura | Ciclo (simplificado) | Nota |
|---|---|---|
| SADIMET | Sondeo → Análisis → Diseño → Implementación → Evaluación → Tillicher | La más usada en cursos de diseño |
| GOBRADIMET | Goles → Observación → Límites → Análisis → Diseño → Implementación → Evaluación | Variante con metas primero |
| Dragon Dreaming | Soñar → Planificar → Actuar → Celebrar | Fuerte en lo social y colectivo |
| CEAP / DADI / GROW(ER) | variantes cíclicas | Útiles para proyectos comunitarios |

Decisión de diseño de la plataforma: el ciclo se enseña como práctica
incremental (pequeño → evaluar → ajustar), no como documento estático.

## 2. Herramientas de observación (etapa 1 de la ruta)

- **Mapa base y mapa de sombras**: croquis del lugar con pleno sol (> 6 h),
  sombra parcial (3-6 h) y sombra (< 3 h). → acción `act_mapa_sombras`.
- **DAFOR** (dominantes, abundantes, frecuentes, ocasionales, raras): escala de
  abundancia para relevar plantas y animales sin saber de botánica. →
  `act_relevar_especies`.
- **PASTE** (plantas, animales, estructuras, herramientas, eventos): inventario
  de recursos existentes. Reserva para fichas futuras.
- **Cuestionario al usuario**: ya implementado como wizard de diagnóstico
  (preguntas por pantalla, opción "No sé").

## 3. Herramientas de análisis (etapa 2)

- **Sectores**: energías externas que atraviesan el lugar (sol por estación,
  vientos, helada, incendio, inundación, ruido, vistas). En San Juan el sector
  crítico es el **viento Zonda** → `act_croquis_sectores`.
- **Zonas 0-5**: ordenar por frecuencia de uso (lo más visitado más cerca).
- **Entradas y salidas**: conectar la salida de un componente con la entrada de
  otro (residuos de uno = insumos de otro).
- **Cálculo de recursos**: captación de lluvia = techo (m²) × lluvia (mm) →
  `act_calculo_captacion` (Morrow).
- **Escala de permanencia de Yeomans**: priorizar cambios de mayor a menor
  permanencia (etapa 4 de la ruta).
- **Matriz de prioridades (Eisenhower)**: planificar tareas por urgencia e
  importancia; para uso futuro en rutas largas.

## 4. Herramientas de diseño (etapas 3-4)

- **Ubicación relativa**: cada elemento se coloca donde se beneficia con los
  demás; no hay lugares "al azar".
- **Cada elemento cumple muchas funciones / cada función importante está
  respaldada por muchos elementos**: regla de resiliencia del sistema.
- **Amontonar funciones**: apilar usos sobre el mismo componente o espacio
  (gallinero con techo verde sobre compost con captación pluvial).
- **Gremios y asociaciones**: grupos de especies que se apoyan mutuamente →
  base de la futura ficha "gremio del patio árido".
- **Espiral de hierbas**: microclimas apilados en 1 m² → `act_espiral_hierbas`.
- **Cortavientos**: barrera filtrante de 2-3 estratos que frena el viento sin
  bloquearlo → `act_cortavientos_vegetal`.
- **Diseño incremental**: empezar chico, evaluar en ciclos, ajustar (coherente
  con el método HITUB de la propia plataforma).

## 5. Herramientas de evaluación (etapa 5)

- **4 preguntas**: ¿qué anduvo bien? ¿qué fue un reto? ¿próximos pasos?
  ¿objetivos a largo plazo? → patrón del futuro "re-diagnóstico".
- **PMI** (positivo, mejorable, interesante) y **DAFO**: para evaluaciones de
  proyecto comunitario.
- **Rueda de evaluación según principios**: autoevaluación gráfica por
  dimensión; antecedente conceptual de la flor regenerativa de 9 pétalos.

## Plan de catástrofes (transversal)

El análisis de sectores identifica riesgos (sequía, sismo, ola de calor,
incendio); el plan de catástrofes los convierte en preparación: agua para 72
horas, alimentos sin cocción, punto de encuentro, funciones críticas con
respaldo redundante. → `act_plan_catstrofes` (dimensión comunidad).

## Referencias

- Lekuona, Mayi (Maïa Permaculture). *Manual de Metodologías y Herramientas en
  Permacultura 1 — Diseño de Lugares*. https://maiapermaculture.com
- Morrow, Rosemary. *Guía de Permacultura para el Usuario de la Tierra*.
  Ed. CIDEP, Bariloche, 2010.
- Mollison, B. *Permaculture: A Designer's Manual* (1988); Holmgren, D.
  *Permaculture: Principles and Pathways beyond Sustainability* (2002/2017);
  Fukuoka, M. *The One-Straw Revolution* (1978); Yeomans, P. A. (escala de
  permanencia); McHarg, I. (método de exclusión) — citados por las fuentes.
