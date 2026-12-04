# Seguridad, privacidad y cumplimiento

El objetivo no es sólo cumplir requisitos: es construir confianza. La plataforma maneja ubicaciones, perfiles, evidencias, proyectos comunitarios y datos de organizaciones y territorios potencialmente vulnerables.

## Principios

Privacidad por diseño · mínima recolección · control del usuario (acceder, corregir, exportar, eliminar) · transparencia · seguridad por defecto · responsabilidad y trazabilidad · resiliencia · equidad (la seguridad no puede excluir a comunidades vulnerables) · mejora continua.

## Activos y amenazas principales

| Activo | Riesgo |
|---|---|
| Datos personales | Robo, filtración, uso indebido |
| Ubicación exacta | Exposición de hogares, fincas, comunidades |
| Contenidos técnicos | Desinformación o recomendaciones peligrosas |
| Cuentas | Robo de identidad, suplantación |
| Proyectos comunitarios | Sabotaje, conflicto, manipulación |
| Datos agregados | Reidentificación o uso discriminatorio |
| Infraestructura | Ataques, caídas, pérdida de datos |

Amenazas: credential stuffing, inyección, acceso no autorizado a datos sensibles, suplantación de facilitadores u organizaciones, publicación de contenidos peligrosos, acoso o spam comunitario, reidentificación de datos anonimizados, DoS, uso indebido por terceros.

## Arquitectura de seguridad

```text
Usuario → CDN + WAF + Rate limiting → App web / API
→ Autenticación y autorización → Servicios backend
→ Base de datos cifrada → Auditoría, logs y monitoreo
→ Backups y recuperación
```

## Autenticación y autorización

OAuth 2.0 Authorization Code + PKCE; tokens de vida corta; refresh rotativo; MFA opcional para administradores; bloqueo temporal ante intentos fallidos; RBAC por rol, recurso, organización y proyecto; revocación inmediata; auditoría de cambios críticos.

## Clasificación de datos

| Nivel | Ejemplos | Protección |
|---|---|---|
| Público | Recursos, eventos y proyectos públicos | Acceso abierto controlado |
| Interno | Perfiles, proyectos privados, evidencias | Autenticado y autorizado |
| Sensible | Ubicación exacta, datos de menores, comunidades vulnerables | Restringido y cifrado |
| Agregado | Indicadores territoriales anonimizados | Publicación controlada |

Controles: TLS 1.2+, cifrado en reposo, minimización, anonimización para reportes, pseudonimización, retención limitada, eliminación segura, backups cifrados, mínimo privilegio.

## Ubicación

- Exacta: privada por defecto.
- Aproximada: barrio, zona o radio (para mapas públicos).
- Pública: sólo con consentimiento explícito.
- Geolocalización automática: opcional y revocable. Metadatos de fotos revisados y limpiados.

## Derechos de las personas

Acceder, corregir, exportar, eliminar cuenta y datos, limitar usos, retirar consentimiento, conocer con quién se compartieron, reclamar.

## Seguridad de contenidos

Niveles de validación (`community`/`practitioner`/`technical`/`official`); fuentes, supuestos y limitaciones obligatorios; advertencias claras en contenidos con riesgo; etiquetas de validación; correcciones públicas; retiro de contenidos peligrosos; distinción entre experiencia y evidencia técnica.

## Moderación

Reportes, bloqueo, silencio, filtros, cola de revisión, moderadores comunitarios, escalamiento, registro de decisiones, apelaciones. Principios: prevención antes que sanción, normas claras y visibles, moderación humana en casos sensibles, transparencia, protección de personas vulnerables.

## Infraestructura

HTTPS obligatorio, WAF, rate limiting, gestión de secretos, parches, escaneo de dependencias, análisis estático, backups cifrados y probados, plan de recuperación. Monitoreo: logs estructurados, métricas, alertas de errores y seguridad, trazas, detección de anomalías.

## Respuesta a incidentes

Detección → Contención → Evaluación → Comunicación → Remediación → Aprendizaje. Equipo definido, canales internos/externos, notificación a afectados y autoridades si corresponde, documentación, causa raíz, medidas preventivas.

## Marco normativo argentino

Ley 25.326 de Protección de Datos Personales: licitud, consentimiento, finalidad, proporcionalidad, seguridad; derechos de acceso, rectificación, cancelación y oposición. Política de privacidad clara, términos transparentes, registro de tratamientos, evaluación de impacto cuando corresponda.

## Roadmap de seguridad

| Iteración | Alcance |
|---|---|
| MVP | Autenticación/autorización, cifrado y backups, política de privacidad, T&C, rate limiting, logs |
| Comunidad | Moderación avanzada, auditoría de accesos, pruebas de seguridad, plan de incidentes |
| Cuyo | Control de acceso avanzado, cumplimiento reforzado, pentesting, gestión de proveedores |
| Nacional | Auditorías externas, datos abiertos anonimizados, seguridad continua, continuidad |
