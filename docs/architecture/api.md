# API v1 — Convenciones y endpoints del MVP

REST versionada, documentada con OpenAPI como fuente única de verdad.

## Principios

- Resource-oriented, versionada desde `/v1`, paginada (máximo 50 por página, cursor para feeds).
- Errores estructurados (Problem Details) con código legible por máquina.
- Idempotencia en escrituras relevantes (`Idempotency-Key` en creación de acciones, registros de impacto, inscripciones).
- Fechas ISO 8601 UTC; UUID como identificadores externos.

## Autenticación

OAuth 2.0 Authorization Code con PKCE (obligatorio para clientes públicos). Access tokens de vida corta, refresh tokens rotativos.

| Rol | Permisos principales |
|---|---|
| `guest` | Lectura pública limitada |
| `user` | Lugares, diagnósticos, acciones, registros, inscripciones |
| `community_leader` | Grupos, proyectos, moderación local |
| `facilitator` | Recursos, revisión de contenidos, acompañamiento |
| `organization_admin` | Organización, proyectos, miembros, reportes |
| `content_editor` | Rutas, recursos y contenidos validados |
| `platform_admin` | Configuración global, territorios, moderación |

## Endpoints prioritarios del MVP (16)

1. `POST /v1/auth/register`
2. `POST /v1/auth/login`
3. `GET /v1/auth/me`
4. `POST /v1/places`
5. `GET /v1/diagnostic-templates`
6. `POST /v1/diagnostics`
7. `POST /v1/diagnostics/{id}/submit`
8. `GET /v1/diagnostics/{id}/result`
9. `GET /v1/paths`
10. `POST /v1/paths/{id}/start`
11. `GET /v1/actions`
12. `POST /v1/user-actions`
13. `POST /v1/user-actions/{id}/complete`
14. `GET /v1/resources`
15. `GET /v1/events`
16. `GET /v1/impact/user/{id}/summary`

## Módulos (post-MVP)

- Territorios: `GET /v1/territories`, `/{id}/profile`, `/{id}/species`, `/{id}/calendar`
- Contenidos: `GET /v1/resources/{id}/related`, `/v1/species`, `/v1/calendars`, `/v1/case-studies`
- Comunidad: `/v1/groups`, `/v1/projects`, `/v1/events/{id}/registrations`, `/v1/offers-needs`
- Impacto: `/v1/metrics`, `/v1/impact-records`, `/v1/impact/{scopeType}/{scopeId}/summary`, `/v1/goals`
- Organizaciones: `/v1/organizations`, `/{id}/members`, `/{id}/projects`, `/{id}/impact`

## Formato de respuesta

Éxito:

```json
{
  "data": { "id": "9f1c...", "type": "diagnostic", "attributes": {}, "relationships": {} },
  "meta": { "requestId": "req_01H..." }
}
```

Error (Problem Details):

```json
{
  "type": "https://api.permacultur-ar.org/errors/validation-error",
  "title": "Datos inválidos",
  "status": 422,
  "detail": "La solicitud contiene uno o más campos inválidos.",
  "errors": [{ "field": "place.area", "code": "invalid_value", "message": "La superficie debe ser mayor que cero." }],
  "requestId": "req_01H..."
}
```

## Seguridad de la API

HTTPS obligatorio; PKCE obligatorio; rate limiting por IP, usuario y endpoint; validación estricta de entradas; control de acceso por recurso y organización; auditoría de acciones administrativas; cifrado en tránsito y en reposo; minimización de datos y ubicaciones exactas.
