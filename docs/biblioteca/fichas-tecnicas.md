# Biblioteca v1 — Fichas técnicas aplicadas a San Juan

> Síntesis con atribución de *Guía de Permacultura para el Usuario de la
> Tierra* (Rosemary Morrow, ed. CIDEP Bariloche 2010) y del *Manual de
> Metodologías y Herramientas en Permacultura 1* (Mayi Lekuona / Maïa
> Permaculture). Cada ficha indica la acción de la plataforma que la implementa
> y la métrica que alimenta.

## Ficha 1 — Captación de agua de lluvia (techo × mm)

- **Fuente**: Morrow, cap. 7 (trabajo y funciones del agua; cálculo de
  necesidades de almacenamiento).
- **Qué hacer**: medí el área de techo que desemboca en canaletas (m²),
  multiplicala por la lluvia anual del lugar y obtenés el potencial en litros.
  En San Juan, con unos 94 mm/año, cada 10 m² de techo rinden ~940 litros por
  año. Dimensioná tanque y canaletas a partir de ese número, no al revés.
- **Acción**: `act_calculo_captacion` · **Métrica**: `water_harvested`.
- **Nota territorial**: en clima árido la lluvia es escasa pero concentrada en
  pocos eventos; captar en el pico importa más que promediar.

## Ficha 2 — Suelos degradados y salinos

- **Fuente**: Morrow, cap. 6 (suelo, organismos vivientes; reparación de
  suelos dañados).
- **Qué hacer**: cobertura permanente (mulching), materia orgánica (compost
  maduro), abonos verdes y leguminosas para recuperar nitrógeno; evitar riego
  por aspersión en agua con sales (deja halo en superficie).
- **Ruta**: «Suelo vivo» · **Acciones**: `act_mulching_huerta`,
  `act_compost_maduro_parcela` · **Métrica**: `soil_improved_area`.

## Ficha 3 — Cortavientos y viento Zonda

- **Fuente**: Morrow, cap. 9 (árboles, bosques y cortavientos: cómo funcionan
  y cómo diseñarlos); análisis de sectores del Manual de Maïa.
- **Qué hacer**: barrera vegetal de 2-3 estratos (altas, medianas, arbustos)
  con especies de bajo consumo hídrico (algarrobo, acacia visco, atamisqui,
  jarilla). La barrera **filtra**, no bloquea: frena a distancia de ~5-10 veces
  su altura a sotavento. Protege cultivos, suelo y confort.
- **Acción**: `act_cortavientos_vegetal` · **Métrica**: `native_plants_planted`.
- **Motor**: etiqueta `strong_winds` (v1.2) baja biodiversidad sin cobertura y
  activa la señal de diseño.

## Ficha 4 — Espiral de hierbas (Zona I compacta)

- **Fuente**: Morrow, cap. 12 (Zona I, jardín; diseños de camas).
- **Qué hacer**: muro en espiral de piedras o ladrillos (~1 m de diámetro y
  altura): cara norte/soleada y seca arriba para romero, salvia y tomillo;
  cara sur/húmeda abajo para menta y perejil. Muchos microclimas en 1 m².
- **Acción**: `act_espiral_hierbas` · **Métrica**: `food_produced`.

## Ficha 5 — Mapa de sombras y sectores

- **Fuente**: Manual de Maïa (mapa de sombras; sectores).
- **Qué hacer**: tres pasadas en un día despejado (mañana, mediodía, tarde) y
  marcá en el croquis pleno sol (> 6 h), parcial (3-6 h) y sombra (< 3 h).
  Sobre eso, dibujá los sectores: sol por estación, Zonda, vistas, ruido,
  escurrimiento. Las sombras deciden dónde va cada cosa: huerta en pleno sol,
  descanso y tanques en sombra.
- **Acciones**: `act_mapa_sombras`, `act_croquis_sectores`.

## Ficha 6 — Plan familiar ante sequía y sismo

- **Fuente**: Morrow, cap. 20 (diseñando contra desastres); Manual de Maïa
  (plan de catástrofes).
- **Qué hacer**: agua para 72 h (4 L por persona/día), alimentos que no
  necesitan cocción, linterna y radio a pilas, botiquín, punto de encuentro y
  contacto fuera de la zona. Regla del diseño: cada función crítica respaldada
  por más de un recurso.
- **Acción**: `act_plan_catstrofes` · **Métrica**: `community_participants`.

## Próximas incorporaciones propuestas (no en v1)

- PASTE (inventario de recursos) y máximo uso de los restos (Hemenway) como
  acción de diagnóstico avanzado.
- Gremio del patio árido (ficha de especies asociadas).
- Rueda de evaluación por principios como pantalla de re-diagnóstico.
- Biozonas y acuacultivo urbano (Morrow, caps. 18-19) cuando el piloto
  amplie a fincas.
