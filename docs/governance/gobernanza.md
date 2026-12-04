# Gobernanza — bien común territorial

## Principios

| Principio | Aplicación |
|---|---|
| Participación | Comunidades, facilitadores y organizaciones participan en contenidos, decisiones y prioridades |
| Transparencia | Reglas, criterios de validación, cálculos de impacto y decisiones relevantes son públicos |
| Subsidiariedad | Las decisiones se toman en el nivel más cercano posible a quienes son afectados |
| Equidad | Prioridad a acceso, representación y beneficio de comunidades históricamente excluidas |
| Reciprocidad | Quien aporta conocimiento, tiempo o recursos recibe reconocimiento y posibilidad de beneficio |
| Autonomía territorial | Cada región adapta contenidos y prioridades sin perder el núcleo común |
| Datos con propósito | Sólo para mejorar experiencia, medir impacto y habilitar colaboración |
| No extractivismo | Saberes, contenidos y datos generados por comunidades revierten en esas comunidades |

## Modelo de gobernanza

```text
Núcleo fundacional (producto + facilitadores + referentes + especialistas)
        ↓
Consejo Territorial San Juan (~14 integrantes: referentes comunitarios,
facilitadores técnicos, educativos, organizaciones, rurales, municipal, equipo)
        ↓
Consejo Regional Cuyo (cuando se expanda a Mendoza y San Luis)
        ↓
Nodos provinciales con autonomía operativa (expansión nacional)
```

Funciones del Consejo Territorial: validar prioridades, revisar contenidos críticos, proponer rutas y alianzas, monitorear impacto y riesgos, recomendar facilitadores y organizaciones confiables, participar en la evaluación del piloto.

## Roles comunitarios

| Rol | Responsabilidad | Reconocimiento |
|---|---|---|
| Participante | Diagnóstico, acciones, aprendizajes | Perfil, progreso, impacto |
| Referente comunitario | Moviliza barrio, organiza actividades | Perfil verificado, herramientas de gestión |
| Facilitador técnico | Crea/revisa contenidos, acompaña rutas | Perfil verificado, puede cobrar servicios |
| Curador de contenidos | Organiza, revisa y actualiza recursos | Reconocimiento y herramientas editoriales |
| Organización aliada | Proyectos, espacios, contenidos, financiamiento | Perfil institucional |
| Moderador comunitario | Normas, reportes, convivencia | Formación y reconocimiento |
| Investigador | Valida metodologías y datos | Coautoría, datos anonimizados |

## Curaduría de contenidos

```text
Aporte comunitario → Revisión editorial → Validación técnica o territorial
→ Publicación con nivel de confianza → Retroalimentación y actualización
```

Niveles: `community` (referente) · `practitioner` (facilitador) · `technical` (especialista) · `official` (institución).

Reglas: toda ficha declara fuentes, supuestos y limitaciones; nada potencialmente riesgoso (sanitario, hídrico, eléctrico, estructural) sin advertencias claras; todo contenido indica contexto apto; revisión anual o ante cambios normativos; la comunidad puede reportar y proponer mejoras.

## Verificación

- **Facilitadores:** identidad, experiencia o formación, referencias, áreas de expertise, aceptación del código ético, disponibilidad territorial.
- **Proveedores:** identidad y actividad verificables, pertinencia regenerativa, transparencia de precios, sin greenwashing evidente, evaluación continua.
- **Reputación:** calificaciones post-servicio, historial, distinción entre reputación comunitaria y validación técnica, suspensión ante faltas graves.

## Método de trabajo del repositorio (HITUB ligero)

1. Cada iteración es una **épica** con sub-issues nativos.
2. Cada slice abre con **diseño pre-PR** publicado en su issue; la DH (Carlos Leonidas) lo ratifica antes de codificar.
3. Un **PR por slice**, rama `feat/<slice>-v1` desde main; squash anclado al SHA de main verificado post-merge.
4. Registro de cada slice aterrizado (registro ligero hasta que exista piloto con usuarios reales).
5. `packages/shared` es fuente única de catálogos, reglas y contenidos; configurable por territorio.

## Piloto: primeros 90 días

- **Días 1-30:** núcleo fundacional, código ético y normas comunitarias, primeros aliados, criterios de validación, borrador de política de privacidad.
- **Días 31-60:** Consejo Territorial San Juan constituido, facilitadores iniciales, flujo de curaduría, primeras fichas validadas, protocolo de moderación.
- **Días 61-90:** primera asamblea comunitaria, revisión de aprendizajes del piloto, criterios de expansión a Cuyo, primeras alianzas estratégicas.

## Indicadores de gobernanza (meta 90 días)

| Indicador | Meta |
|---|---|
| Organizaciones aliadas activas | 10 |
| Facilitadores verificados | 15 |
| Recursos con validación técnica | 70% del catálogo |
| Contenidos comunitarios publicados | 20 |
| Asambleas o consultas | ≥ 2 |
| Reportes resueltos | 90% en 7 días |
| CSAT comunitario | > 4,2/5 |

## Aliados estratégicos

Universidades (validación técnica, investigación) · Municipios (espacios, convocatorias, datos) · Escuelas (proyectos educativos, familias) · ONG ambientales (facilitadores, redes) · Organizaciones de regantes (conocimiento hídrico) · Cooperativas y huertas (prácticas, semillas) · Empresas responsables (financiamiento, voluntariado) · Medios locales (difusión).

Criterios de selección: coherencia con las tres éticas, conocimiento territorial real, capacidad de aportar, transparencia, interés en impacto colectivo, respeto por saberes locales.
