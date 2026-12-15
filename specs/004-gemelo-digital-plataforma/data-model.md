# Data Model: Plataforma de Gemelo Digital para Respuesta ante Desastres

Todos los identificadores son UUID salvo identificadores físicos de dispositivos.
Las geometrías se almacenan con el CRS institucional y se exponen como GeoJSON
EPSG:4326 en contratos públicos. Todo cambio de estado registra actor o proceso,
instante, causa y referencia al evento que lo provocó.

## CampusElement

Representa edificio, aula, laboratorio, pasillo, grada, salida, vía o zona segura.
Campos: `id`, `kind`, `name`, `code`, `geometry`, `properties`, `active`.
`kind`, `name` y una geometría válida son obligatorios.

## GeospatialLayer

Capa de infraestructura, riesgo, contexto, sensor, impacto o ruta. Campos:
`id`, `name`, `layer_type`, `source`, `visibility_default`, `legend`,
`service_reference`, `active`. La visibilidad no elimina datos.

## SensorSource

Fuente física ESP32 o virtual. Campos: `id`, `source_type`, `name`, `location`,
`capabilities`, `status`, `physical_sensor_id`, `last_seen_at`,
`virtual_fallback_id`. `source_type` es `physical` o `virtual`; un físico tiene
como máximo un fallback vigente.

## TelemetryMessage

Mensaje recibido, validado y persistido antes de actualizar el estado vigente.
Campos: `id`, `source_id`, `message_id`, `observed_at`, `received_at`, `metric`,
`value`, `unit`, `location`, `validation_status`, `validation_errors`, `sequence`.
`message_id` es único por fuente; el estado es `valid`, `invalid`, `stale` o
`suspect`. No se aceptan timestamps futuros fuera de la tolerancia.

## DisasterScenario

Configuración de `earthquake`, `ashfall` o `flood`. Campos: `id`,
`scenario_type`, `parameters`, `created_by`, `created_at`, `status`, `started_at`,
`completed_at`, `failure_reason`. El estado transita `queued` → `running` →
`completed` o `failed`; un fallo conserva la causa.

## Impact

Resultado espacial de una simulación completada. Campos: `id`, `scenario_id`,
`impact_type`, `geometry`, `severity`, `properties`, `created_at`, `version`.
Una geometría inválida o un escenario no completado impide publicar el impacto.

## RouteSegment

Tramo de la red de evacuación. Campos: `id`, `geometry`, `from_node`, `to_node`,
`base_distance`, `base_time`, `transitability`, `risk_level`, `blocked_by`,
`graph_version`. `transitability` es `open`, `restricted` o `blocked`.

## EvacuationRoute

Alternativa calculada entre origen y destino. Campos: `id`, `origin`,
`destination`, `segment_ids`, `distance`, `estimated_time`, `safety_level`,
`warnings`, `algorithm`, `graph_version`, `status`, `calculated_at`,
`invalidated_at`. `status` es `available`, `invalidated` o `no_safe_route`;
`algorithm` es `dijkstra` o `a_star`.

## Alert

Evento derivado de telemetría, simulación o disponibilidad. Campos: `id`,
`origin_type`, `origin_id`, `location`, `severity`, `message`, `status`,
`created_at`, `acknowledged_at`, `resolved_at`. Severidad: `info`, `warning`,
`high`, `critical`; estado: `active`, `acknowledged`, `resolved`, `dismissed`.

## OperationalDecision

Alternativa seleccionada por una autoridad o brigadista. Campos: `id`,
`context_type`, `context_id`, `selected_option`, `justification`, `actor_id`,
`created_at`. Es inmutable; una corrección crea un evento posterior.

## OperationalReport

Resumen de un periodo. Campos: `id`, `period_start`, `period_end`, `scenario_ids`,
`alert_ids`, `route_ids`, `decision_ids`, `generated_by`, `generated_at`.
El periodo debe ser válido y las referencias deben conservarse.

## AuditEvent

Registro inmutable de mensajes, validaciones, cambios de estado, accesos y
decisiones. Campos: `id`, `event_type`, `actor_id`, `entity_type`, `entity_id`,
`occurred_at`, `correlation_id`, `reason`, `payload_reference`.

## Relationships

```text
SensorSource 1 ── * TelemetryMessage
SensorSource 1 ── 0..1 SensorSource (virtual fallback)
DisasterScenario 1 ── * Impact
Impact * ── * RouteSegment
TelemetryMessage / Impact / SensorSource ── * Alert
RouteSegment * ── * EvacuationRoute
OperationalDecision * ── 1 Alert/Scenario/Route context
OperationalReport * ── * Alert/Scenario/Route/Decision
AuditEvent * ── 1 entity
```
