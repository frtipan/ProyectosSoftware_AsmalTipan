# Implementation Plan: Plataforma de Gemelo Digital para Respuesta ante Desastres

**Branch**: `004-gemelo-digital-plataforma` | **Date**: 2026-10-20 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-gemelo-digital-plataforma/spec.md`

## Summary

Se implementará una plataforma web modular para visualizar el campus de la ESPE,
recibir telemetría física y virtual, ejecutar simulaciones de terremoto, ceniza e
inundación, recalcular rutas de evacuación y apoyar decisiones operativas.
React y CesiumJS cubrirán la experiencia 3D; FastAPI expondrá contratos y eventos;
PostgreSQL/PostGIS almacenará el estado espacial y operativo; GeoServer publicará
capas; Mosquitto y ESP32 proporcionarán telemetría; y workers ejecutarán
simulaciones y rutas sin bloquear la API.

## Technical Context

**Language/Version**: Python 3.11+ para backend y workers; TypeScript moderno para
frontend; versiones exactas fijadas en los manifiestos de implementación.

**Primary Dependencies**: React, CesiumJS, FastAPI, Pydantic, SQLAlchemy/Alembic,
PostgreSQL/PostGIS, GeoServer, Mosquitto MQTT 5, ESP32 y un ejecutor de trabajos
asíncronos compatible con el entorno.

**Storage**: PostgreSQL + PostGIS para campus, capas, telemetría histórica,
escenarios, impactos, segmentos, rutas, alertas, decisiones y auditoría.
GeoServer consumirá y publicará las capas espaciales autorizadas.

**Testing**: Pruebas unitarias para reglas y algoritmos; pruebas de contrato para
REST, eventos y MQTT; integración con PostgreSQL/PostGIS, GeoServer, Mosquitto y
workers; pruebas de navegador para flujos 3D; validación manual mediante
`quickstart.md`.

**Target Platform**: Navegadores modernos con WebGL/WebGL2; servidor Linux para
API, workers, PostGIS, GeoServer y Mosquitto; banco inicial de 3 a 10 ESP32 y
fuentes virtuales.

**Project Type**: Aplicación web con frontend 3D, backend API, consumidores MQTT,
servicios GIS y workers de simulación/ruteo.

**Performance Goals**: El 98% de mediciones válidas debe aparecer en menos de
10 segundos; al menos el 95% de rutas afectadas debe actualizarse en menos de
15 segundos bajo la carga prevista; el visor 3D debe conservar las funciones
críticas en tres navegadores modernos.

**Constraints**: HTTPS para acceso web; JWT y control de acceso por rol; MQTT sobre
TLS con credenciales y ACL por dispositivo; QoS 1, deduplicación y ordenamiento de
telemetría; contratos GeoJSON en EPSG:4326; errores explícitos; ningún secreto en
el repositorio; estados de fallo persistidos; Dijkstra para referencia y A* para
consultas con heurística admisible.

**Scale/Scope**: Un campus, 3-10 sensores físicos complementados con sensores
virtuales, tres tipos de desastre, autoridades del COE, brigadistas, investigadores
y comunidad universitaria. Quedan fuera de v1 la coordinación automática con
organismos externos, aplicaciones móviles, realidad aumentada e IA predictiva.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Trazabilidad total**: PASS. RF-01 a RF-08 y NFR-01 a NFR-04 se asignan a
  módulos, contratos, pruebas y escenarios de `quickstart.md`.
- **Arquitectura modular**: PASS. Frontend, backend, GIS, IoT, persistencia,
  simulación y ruteo tienen límites y contratos explícitos.
- **Seguridad por diseño**: PASS. HTTPS, JWT, autorización por rol, TLS, ACL,
  secretos fuera del repositorio y casos de acceso denegado están definidos.
- **Calidad de software**: PASS. El plan exige pruebas unitarias, de integración,
  contrato y navegador para cada frontera relevante.
- **Documentación obligatoria**: PASS. Este plan, el modelo, los contratos y la
  guía de validación documentan decisiones y superficies públicas.
- **Mantenibilidad y Git**: PASS. Se propone estructura separada, commits enfocados
  y validación reproducible.
- **Escalabilidad**: PASS. Se verifican telemetría, rutas y navegador contra las
  metas de la ERS y el crecimiento a 10 sensores físicos.
- **Cumplimiento de la ERS**: PASS. RF-01…RF-08 y NFR-01…NFR-04 se cubren en el
  diseño y no se detectan violaciones que requieran justificación.

## Project Structure

### Documentation (this feature)

```text
specs/004-gemelo-digital-plataforma/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── api-openapi.md
│   └── mqtt-telemetry.md
└── tasks.md                         # /speckit-tasks
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── api/v1/
│   ├── core/
│   ├── db/
│   ├── models/
│   ├── schemas/
│   ├── services/
│   ├── workers/
│   └── main.py
├── migrations/
└── tests/
    ├── contract/
    ├── integration/
    └── unit/

frontend/
├── src/
│   ├── app/
│   ├── components/
│   ├── features/
│   │   ├── campus/
│   │   ├── telemetry/
│   │   ├── simulations/
│   │   ├── routes/
│   │   └── decisions/
│   ├── services/
│   └── state/
└── tests/
    ├── browser/
    ├── integration/
    └── unit/

infrastructure/
├── geoserver/
├── mosquitto/
├── postgres/
└── compose/

sensor-simulators/
├── virtual_sensors/
└── tests/
```

**Structure Decision**: Se adopta una aplicación web separada en `backend/`,
`frontend/`, `infrastructure/` y `sensor-simulators/`. Los contratos y artefactos
de la feature permanecen versionados en `specs/004-gemelo-digital-plataforma/`.
Las pruebas se ubican junto al límite que validan y las integraciones cruzadas se
mantienen en suites dedicadas.

## Development Iterations

1. **Iteración 0 — Fundaciones y contratos**: repositorio, configuración,
   autenticación base, esquemas de error, CI, PostGIS, convenciones de trazabilidad,
   contratos REST/MQTT y dataset mínimo del campus.
2. **Iteración 1 — Campus y GIS**: modelo espacial, publicación de capas,
   visor 3D, leyendas, selección de elementos y degradación explícita cuando una
   capa no está disponible.
3. **Iteración 2 — Telemetría IoT**: registro de fuentes, ingesta MQTT/TLS,
   validación, idempotencia, vigencia, estado de conexión y fallback virtual.
4. **Iteración 3 — Simulaciones**: escenarios de terremoto, ceniza e inundación,
   estados de jobs, impactos espaciales, errores y auditoría.
5. **Iteración 4 — Rutas y decisiones**: grafo de evacuación, Dijkstra como
   referencia, A* para consultas, invalidación/recalculo, alertas, tablero,
   decisiones y reportes.
6. **Iteración 5 — Endurecimiento y liberación**: rendimiento, seguridad,
   compatibilidad de navegadores, pruebas de carga, recuperación de fallos,
   documentación y validación completa del quickstart.

## Technical Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Rendimiento del visor 3D con muchas geometrías | Alto | Generalizar/segmentar capas, carga por vista, medir en tres navegadores y degradar con mensaje explícito. |
| Telemetría duplicada o fuera de orden | Alto | Clave única por fuente y mensaje, secuencia/instante, persistir rechazos y actualizar solo el estado vigente. |
| Pérdida de Mosquitto, GeoServer o workers | Alto | Health checks, estados de fallo persistidos, reintentos acotados y no presentar resultados obsoletos como actuales. |
| Datos espaciales inconsistentes | Alto | Validación de geometrías, CRS documentado, catálogo de elementos y pruebas de contrato GeoJSON. |
| Rutas inseguras tras cambios concurrentes | Crítico | Versionar transitabilidad, invalidar rutas afectadas y devolver `no_safe_route` cuando no exista alternativa vigente. |
| Exposición de credenciales o permisos excesivos | Crítico | TLS, JWT validado, ACL por dispositivo, RBAC, secretos externos, auditoría y pruebas negativas. |
| Modelos de desastre no validados | Alto | Separar motor de dominio de la API, validar parámetros con expertos y etiquetar resultados como simulados. |
| Crecimiento de sensores y eventos | Medio | Consumidores idempotentes, procesamiento asíncrono, índices espaciales/temporales y pruebas hasta 10 sensores iniciales. |

## Dependencies

- Dataset espacial validado del campus, CRS y catálogo de elementos.
- PostgreSQL con extensión PostGIS y permisos de migración.
- GeoServer configurado con capas publicables y credenciales no versionadas.
- Mosquitto MQTT 5 con TLS, certificados, credenciales y ACL por dispositivo.
- ESP32 o simuladores virtuales para telemetría y estados de conexión.
- Modelos y rangos aprobados para terremoto, ceniza e inundación.
- Red de evacuación con nodos, segmentos, pesos, zonas seguras y bloqueos.
- Criterios institucionales para retención, auditoría y roles de usuario.
