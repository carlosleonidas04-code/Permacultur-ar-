# Permacultur-ar

> **Diseñá regeneración: desde tu hogar hasta tu territorio.**

Plataforma argentina de permacultura urbana, social, rural y ambiental. Convierte las tres éticas permaculturales —cuidar la Tierra, cuidar las personas, repartir justo el excedente— en diagnóstico contextual, rutas de práctica accionables, comunidad local y medición de impacto.

- **Piloto:** San Juan (zona árida, riego, alta radiación solar)
- **Escala:** San Juan → Cuyo (Mendoza, San Luis) → Argentina
- **Arquitectura conceptual:** núcleo común + extensiones territoriales configurables

## Documentación

| Carpeta | Contenido |
|---|---|
| [`docs/product/`](docs/product/) | Visión, 9 dimensiones, experiencia, motor de diagnóstico, contenidos San Juan |
| [`docs/architecture/`](docs/architecture/) | Modelo de datos, API v1, roadmap e iteraciones |
| [`docs/governance/`](docs/governance/) | Gobernanza (método de trabajo, consejo territorial, validación de contenidos), seguridad y privacidad |
| [`docs/territory/`](docs/territory/) | Perfil territorial San Juan |
| [`docs/business/`](docs/business/) | Modelo de negocio y proyecciones |

## Estructura del repositorio

```text
permacultur-ar/
├── apps/web/           # Frontend PWA (Next.js + React + TypeScript)
├── services/api/       # Backend modular (NestJS + TypeScript)
├── packages/shared/    # Tipos, reglas y contenidos compartidos (fuente única)
├── infrastructure/     # Docker, base de datos, CI/CD
└── docs/               # Especificación y conocimiento del proyecto
```

Los servicios temáticos (diagnóstico, contenidos, comunidad, impacto) nacen como módulos dentro de `services/api` cuando un slice los exija. No se crean carpetas vacías.

## Método de trabajo (HITUB ligero)

1. **Épica** con sub-issues: cada iteración es una épica de GitHub con sub-issues nativos.
2. **Diseño pre-PR:** antes de tocar código, el diseño del slice se publica en el issue y la DH lo ratifica.
3. **Un PR por slice**, rama `feat/<slice>-v1` desde main, squash anclado al SHA de main verificado.
4. **Fuente única:** reglas, catálogos y contenidos viven como datos en `packages/shared` (configurables por territorio sin reescribir código).
5. **Honestidad de datos:** sin fuente no hay dato (null ≠ 0); toda métrica declara método, unidad, fuente y nivel de confianza.

## Slice vertical actual

**«Agua que vuelve» para un hogar de San Juan, de punta a punta:** diagnóstico de 12 preguntas → Mapa Regenerativo → ruta → primera acción (mulching) → registro de impacto. Todo lo demás itera desde ahí.

## Principios rector

- Primero acción, después complejidad: nadie necesita saber permacultura para empezar.
- Contexto antes que catálogo: San Juan primero, adaptable después.
- El acceso esencial (agua, compostaje, seguridad) nunca va detrás de un muro de pago.
- Privacidad por diseño: ubicación exacta privada por defecto.
