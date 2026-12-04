# Motor de diagnóstico y recomendación

## Objetivo

El motor no clasifica personas ni asigna una «nota ambiental». Responde tres preguntas:

1. ¿Qué ya está funcionando?
2. ¿Qué necesita atención prioritaria?
3. ¿Cuál es la siguiente acción viable?

## Entradas

| Entrada | Datos | Uso |
|---|---|---|
| Usuario | Rol, experiencia, disponibilidad, presupuesto, intereses | Personalizar dificultad, costo y tipo de ruta |
| Lugar | Territorio, tipo de espacio, superficie, agua, sol, suelo, prácticas existentes | Determinar viabilidad técnica |
| Territorio | Clima, lluvia, temperatura, contexto hídrico, riesgos, estaciones | Adaptar recomendaciones |

## Flujo de diagnóstico (máximo 12 preguntas iniciales)

1. Escala (hogar / barrio / escuela / finca / organización)
2. Territorio
3. Tipo de espacio
4. Superficie disponible
5. Fuente de agua
6. Forma de riego actual
7. Horas de sol
8. Estado del suelo
9. Separación de residuos orgánicos
10. Compostera o material orgánico
11. Huerta, plantas o árboles
12. Prioridades iniciales

Preguntas adicionales sólo cuando desbloquean una ruta (energía → calefacción/consumo; agua → fugas/captación; comunidad → grupo/espacio común).

## Puntaje por dimensión

$$
\text{Puntaje final} = \text{Puntaje base} \times \text{Peso de dimensión} + \text{Ajuste territorial}
$$

| Nivel | Rango | Interpretación |
|---|---|---|
| Inicio | 0-39 | Oportunidades claras de mejora |
| En desarrollo | 40-69 | Prácticas presentes que pueden consolidarse |
| Consolidado | 70-100 | Bases sólidas para profundizar o escalar |

## Reglas iniciales (v1, simples y auditables)

| Condición | Efecto | Razón |
|---|---|---|
| Agua municipal | +40 Agua | Acceso básico con margen de eficiencia |
| Riego manual con manguera | -10 Agua | Mayor probabilidad de uso ineficiente |
| Riego por goteo | +20 Agua | Práctica de mayor eficiencia |
| No separa orgánicos | -15 Residuos | Oportunidad inmediata de compostaje |
| Tiene compostera | +20 Suelo y alimentos | Ciclo de fertilidad existente |
| Tiene huerta o plantas | +15 Suelo y alimentos | Base para producción |
| Más de 6 horas de sol | +15 Energía y clima | Aptitud solar |
| Participa en comunidad | +20 Comunidad | Capacidad colectiva existente |

## Ajustes territoriales (San Juan)

| Etiqueta | Dimensión | Ajuste | Motivo |
|---|---|---|---|
| `arid` | Agua | -15 | Prioridad hídrica |
| `high_solar_radiation` | Energía y clima | +10 | Alta aptitud solar |
| `irrigated_valley` | Agua | -10 | Dependencia de riego |
| `mountain` | Biodiversidad | +5 | Valor ecológico |
| `urban_heat` | Hábitat | -10 | Prioridad de confort térmico |

## Reglas de recomendación (ejemplos v1)

1. **Agua prioritaria en zona árida:** si territorio `arid` y riego no es por goteo → recomendar «Agua que vuelve», prioridad alta, primera acción: medir consumo y detectar fugas.
2. **Compostaje como puerta de entrada:** si no separa orgánicos y escala hogar/escuela → «Suelo vivo», prioridad alta, primera acción: iniciar compostera.
3. **Energía con alta radiación:** si >6 h de sol e interés en energía → «Casa fresca y solar», prioridad media, primera acción: mapear sombra y ventilación.
4. **Activación comunitaria:** si hay participación previa y escala barrio/escuela/organización → «Barrio circular», prioridad alta.

## Arquitectura

```text
Usuario + Lugar + Territorio
        ↓
Normalización de respuestas
        ↓
Cálculo de puntajes por dimensión
        ↓
Detección de fortalezas / riesgos / oportunidades
        ↓
Filtrado de rutas por contexto y viabilidad
        ↓
Priorización (impacto, esfuerzo, costo, interés)
        ↓
Mapa Regenerativo + Rutas + Primeras acciones + Explicaciones
```

## Reglas de diseño del motor

- **Explicabilidad:** cada recomendación muestra sus razones.
- **No determinismo:** el usuario puede elegir otra ruta.
- **Progresividad:** primera acción < 30 minutos.
- **Configurabilidad por territorio:** reglas como datos, no como código.
- **Trazabilidad:** guardar versión del motor, reglas aplicadas y datos usados.
- **Privacidad:** el diagnóstico no requiere ubicación exacta.
- **Equidad:** no priorizar automáticamente soluciones costosas.
- **Honestidad:** métricas derivadas de estimaciones se marcan como tales.
