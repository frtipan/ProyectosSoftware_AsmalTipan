# Research: Plataforma de Gemelo Digital para Respuesta ante Desastres

## Decision: React + CesiumJS con adaptador de capas GeoServer

**Rationale**: React organiza la interfaz por capacidades y CesiumJS ofrece el
visor 3D requerido por RF-01. Un adaptador dedicado traduce las capas publicadas
por GeoServer a una representación común, manteniendo el estado de visibilidad,
leyendas y selección fuera de los componentes visuales.

**Alternatives considered**: Un visor GIS 2D no satisface la representación 3D;
acoplar consultas GeoServer directamente a cada componente dificulta pruebas y
provoca duplicación.

**Risks**: Geometrías pesadas y diferencias de WebGL. Mitigar con carga por
extensión visible, límites de datos, medición en tres navegadores y mensajes de
degradación explícitos.

## Decision: FastAPI como fachada de contratos y workers asíncronos

**Rationale**: La API debe validar permisos, comandos y errores, mientras que
simulaciones y recálculos potencialmente largos se ejecutan fuera del ciclo de
solicitud. Los estados `queued`, `running`, `completed` y `failed` hacen visible
el progreso sin inventar resultados.

**Alternatives considered**: Ejecutar simulaciones dentro de la petición bloquea
telemetría y rutas; permitir acceso directo del frontend a PostGIS o GeoServer
rompe los límites de seguridad y trazabilidad.

**Risks**: Jobs huérfanos y reintentos duplicados. Mitigar con idempotency keys,
estado persistido, correlation IDs y consumidores que toleren reintentos.

## Decision: PostgreSQL/PostGIS como fuente transaccional espacial

**Rationale**: Centraliza geometrías, telemetría, impactos, rutas, alertas y
auditoría; PostGIS permite validar geometrías y consultar proximidad dentro del
campus. GeoServer se limita a publicación interoperable, no a la lógica operativa.

**Alternatives considered**: Archivos GIS independientes dificultan concurrencia,
auditoría y consistencia entre impactos y rutas.

**Risks**: Consultas espaciales costosas. Mitigar con índices, bounding boxes,
particionado temporal de telemetría y límites de viewport.

## Decision: MQTT Mosquitto sobre TLS con ACL y QoS 1

**Rationale**: MQTT se ajusta a sensores intermitentes y permite estados retained y
Last Will. TLS, credenciales únicas y ACL restringen cada dispositivo; QoS 1,
deduplicación por `message_id` y secuencia cubren entrega al menos una vez.

**Alternatives considered**: HTTP periódico aumenta sobrecarga y dificulta
desconexiones; QoS 0 no ofrece la garantía requerida para telemetría operativa.

**Risks**: Mensajes duplicados, atrasados o maliciosos. Mitigar validando origen,
timestamp, rango, secuencia, tópico y payload, y persistiendo todo rechazo.

## Decision: Dijkstra como referencia y A* para rutas operativas

**Rationale**: Dijkstra proporciona una implementación de referencia sin
heurística; A* reduce exploración cuando existe una coordenada objetivo usando una
heurística admisible. Ambos comparten el mismo grafo versionado y pesos de
seguridad, distancia y tiempo. Un segmento bloqueado no puede integrar una ruta
segura.

**Alternatives considered**: Floyd-Warshall tiene coste innecesario para consultas
puntuales; devolver la ruta anterior ante un bloqueo viola seguridad y trazabilidad.

**Risks**: Pesos contradictorios o grafo obsoleto. Mitigar con criterios visibles,
versionado de segmentos, invalidación por evento y pruebas comparativas Dijkstra/A*.

## Decision: Seguridad transversal con JWT, RBAC, HTTPS y TLS

**Rationale**: La constitución exige autenticación, autorización de mínimo
privilegio, protección de transporte y pruebas de fallos. Los permisos se evalúan
en la API; los sensores usan credenciales/ACL propias; los secretos se inyectan
desde el entorno.

**Alternatives considered**: Confiar en controles del frontend no protege la API;
credenciales compartidas impiden revocar un dispositivo individual.

**Risks**: Expiración, rotación y configuración incorrecta de certificados.
Mitigar con pruebas de expiración, acceso denegado, TLS, rotación documentada y
health checks.

## Open Decisions Resolved by Assumptions

- El ejecutor concreto de jobs se deja a la fase de implementación; el contrato
  exige estados persistidos e idempotencia.
- Los rangos exactos de sensores y modelos son responsabilidad de expertos de
  gestión de riesgos y se validan como datos de configuración.
- La retención se rige por política institucional; el diseño conserva referencias
  auditables mientras los registros estén dentro del periodo autorizado.
