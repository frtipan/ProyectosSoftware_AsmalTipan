# Feature Specification: Plataforma de Gemelo Digital para Respuesta ante Desastres

**Feature Branch**: `004-gemelo-digital-plataforma`

**Created**: 2026-10-20

**Status**: Draft

**Input**: User description: "Generar la especificación del sistema del proyecto Gemelo Digital ESPE. Desarrollar una plataforma web de Gemelo Digital para la simulación y gestión de la respuesta ante desastres naturales en el campus universitario, para autoridades del COE, brigadistas, investigadores y comunidad universitaria."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Explorar el campus y sus capas de riesgo (Priority: P1)

Como autoridad del COE, brigadista, investigador o miembro de la comunidad
universitaria, quiero explorar una representación tridimensional del campus y sus
capas de infraestructura y riesgo para comprender el contexto de una emergencia.

**Why this priority**: La representación espacial es la base común para interpretar
telemetría, simulaciones, alertas y rutas de evacuación.

**Independent Test**: Con el campus cargado, un usuario puede navegar, localizar
elementos y activar o desactivar capas sin depender de sensores ni simulaciones.

**Acceptance Scenarios**:

1. **Given** que el modelo espacial del campus está disponible, **When** el usuario
   abre la plataforma, **Then** puede acercar, alejar, rotar e inclinar la vista
   e identificar edificios, vías, accesos, salidas y zonas seguras.
2. **Given** que existen capas de infraestructura o riesgo, **When** el usuario
   activa una capa, **Then** la capa se muestra con una leyenda e identificación
   comprensibles.
3. **Given** que varias capas están activas, **When** el usuario desactiva una,
   **Then** solo esa capa deja de mostrarse y las demás conservan su estado.

---

### User Story 2 - Supervisar telemetría física y virtual (Priority: P1)

Como operador del COE o investigador, quiero consultar mediciones de sensores
físicos y virtuales para conocer las condiciones actuales del campus y detectar
anomalías.

**Why this priority**: La observación de las condiciones del campus permite
detectar cambios y fundamentar simulaciones y decisiones.

**Independent Test**: Se puede registrar una fuente, recibir mediciones válidas e
inválidas, consultar su estado y verificar la pérdida de vigencia de una fuente.

**Acceptance Scenarios**:

1. **Given** que una fuente autorizada envía una medición válida, **When** la
   plataforma la recibe, **Then** muestra su fuente, ubicación, magnitud, unidad,
   hora de observación y estado de vigencia.
2. **Given** que una medición está incompleta, duplicada, fuera de rango o fuera
   de orden, **When** se procesa, **Then** no altera silenciosamente el estado
   vigente y queda registrada con la causa de rechazo o sospecha.
3. **Given** que una fuente física supera el umbral de desconexión, **When** el
   usuario consulta el tablero, **Then** la fuente aparece como no disponible y,
   si existe una fuente virtual válida asociada, se identifica el cambio de origen.
4. **Given** que no existe una fuente virtual válida, **When** se pierde la fuente
   física, **Then** el dato aparece como no disponible y no se inventa una medición.

---

### User Story 3 - Simular escenarios de desastre (Priority: P1)

Como planificador de emergencias o investigador, quiero configurar y ejecutar
escenarios de terremoto, caída de ceniza e inundación para evaluar sus impactos.

**Why this priority**: La simulación permite preparar respuestas y comparar
alternativas antes o durante un simulacro.

**Independent Test**: Cada tipo de desastre puede configurarse y ejecutarse por
separado con parámetros válidos, produciendo un resultado identificable.

**Acceptance Scenarios**:

1. **Given** que el usuario define una intensidad válida para un terremoto,
   **When** inicia la simulación, **Then** se muestran zonas afectadas,
   elementos expuestos y posibles bloqueos.
2. **Given** que el usuario define un nivel válido de caída de ceniza, **When**
   inicia la simulación, **Then** se muestran distribución prevista, efectos sobre
   calidad del aire y elementos expuestos.
3. **Given** que el usuario define una profundidad o acumulación válida de
   inundación, **When** inicia la simulación, **Then** se muestran áreas afectadas
   y accesos potencialmente inhabilitados.
4. **Given** que faltan parámetros o son inválidos, **When** el usuario intenta
   ejecutar el escenario, **Then** recibe una explicación y no se genera un
   resultado presentado como válido.
5. **Given** que una simulación fue solicitada, **When** el usuario consulta su
   progreso, **Then** distingue entre pendiente, en ejecución, completada y fallida.

---

### User Story 4 - Obtener y recalcular rutas de evacuación (Priority: P1)

Como brigadista o autoridad del COE, quiero obtener rutas seguras desde un origen
hasta una salida o zona segura y recibir alternativas cuando cambien los riesgos.

**Why this priority**: Las rutas convierten el análisis de impactos en acciones de
evacuación concretas.

**Independent Test**: Se seleccionan origen, destino y escenario, se obtiene una
ruta, se bloquea un tramo y se verifica una alternativa o la ausencia de ruta.

**Acceptance Scenarios**:

1. **Given** que existen origen, destino y una ruta transitable, **When** el
   usuario solicita evacuación, **Then** se muestra la ruta con distancia, tiempo
   estimado, nivel de seguridad y advertencias.
2. **Given** que una simulación, alerta o medición vigente bloquea un tramo,
   **When** cambia su transitabilidad, **Then** las rutas afectadas se recalculan
   y los segmentos modificados quedan identificados.
3. **Given** que hay varias rutas posibles, **When** el usuario las compara,
   **Then** puede distinguirlas por seguridad, distancia, tiempo y advertencias.
4. **Given** que no existe una ruta segura, **When** el usuario solicita una ruta,
   **Then** la plataforma informa la ausencia sin devolver una ruta obsoleta y
   muestra puntos de reunión u opciones parciales cuando estén disponibles.

---

### User Story 5 - Recibir alertas y apoyar decisiones (Priority: P1)

Como autoridad del COE, brigadista o investigador, quiero consultar un resumen
operativo que combine observaciones, impactos, rutas y alertas para seleccionar y
registrar una respuesta.

**Why this priority**: La integración de información permite priorizar acciones
coordinadas y conservar evidencia de las decisiones.

**Independent Test**: Se genera una alerta, se consulta el resumen, se comparan
alternativas, se registra una decisión y se obtiene un reporte del periodo.

**Acceptance Scenarios**:

1. **Given** que una medición o simulación supera un umbral, **When** se genera
   una alerta, **Then** muestra ubicación, origen, severidad, hora y estado de
   atención.
2. **Given** que existen alertas, impactos y rutas activas, **When** una autoridad
   consulta el resumen, **Then** recibe información priorizada y advertencias
   diferenciadas.
3. **Given** que existen varias alternativas de respuesta, **When** la autoridad
   selecciona una, **Then** la plataforma registra la alternativa, el responsable,
   la fecha y la justificación sin borrar el historial.
4. **Given** que termina un simulacro o periodo de emergencia, **When** un usuario
   autorizado solicita un reporte, **Then** este incluye alertas, mediciones,
   escenarios, rutas y decisiones relevantes.

### Edge Cases

- Si el modelo espacial o una capa no está disponible, la plataforma informa el
  fallo y conserva las funciones que no dependan de ella.
- Si el navegador no permite la visualización requerida, la plataforma informa la
  incompatibilidad de forma comprensible.
- Si dos fuentes reportan valores contradictorios, conserva ambos registros,
  advierte la discrepancia y evita una conclusión silenciosa.
- Si llegan mensajes duplicados, fuera de orden o con marcas de tiempo inválidas,
  el estado vigente no retrocede y el evento conserva su trazabilidad.
- Si una simulación falla por datos insuficientes o una dependencia no disponible,
  conserva el escenario como fallido y muestra la causa.
- Si una alerta afecta todos los accesos conocidos, el resultado indica que no hay
  una ruta segura.
- Si un usuario no tiene autorización suficiente, no puede consultar ni modificar
  información restringida y recibe una respuesta explícita.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001 (RF-01)**: El sistema MUST presentar una representación tridimensional
  navegable del campus, incluyendo edificios, vías, accesos, salidas, zonas
  seguras y elementos críticos disponibles.
- **FR-002 (RF-02)**: El sistema MUST recibir y registrar telemetría de fuentes
  físicas y virtuales autorizadas, asociando cada medición con fuente, ubicación,
  magnitud, unidad y hora de observación.
- **FR-003 (RF-02)**: El sistema MUST validar formato, integridad, vigencia,
  rango, duplicidad y orden de las mediciones antes de incorporarlas al estado
  operativo.
- **FR-004 (RF-03)**: El sistema MUST permitir configurar y ejecutar simulaciones
  de terremoto con parámetros válidos y mostrar sus impactos espaciales.
- **FR-005 (RF-04)**: El sistema MUST permitir configurar y ejecutar simulaciones
  de caída de ceniza y mostrar distribución, exposición y efectos relevantes.
- **FR-006 (RF-05)**: El sistema MUST permitir configurar y ejecutar simulaciones
  de inundación y mostrar áreas afectadas y accesos comprometidos.
- **FR-007 (RF-03, RF-04, RF-05)**: El sistema MUST diferenciar parámetros,
  estado pendiente, ejecución, resultado completado y fallo de cada simulación.
- **FR-008 (RF-06)**: El sistema MUST calcular rutas entre origen y destino y
  mostrar distancia, tiempo estimado, seguridad, advertencias y tramos.
- **FR-009 (RF-06)**: El sistema MUST recalcular las rutas afectadas cuando una
  simulación, alerta o medición vigente cambie la transitabilidad.
- **FR-010 (RF-07)**: El sistema MUST permitir listar, activar, desactivar,
  identificar y consultar capas geoespaciales sin alterar las demás capas.
- **FR-011 (RF-08)**: El sistema MUST generar, priorizar, consultar, actualizar y
  cerrar alertas con origen, ubicación, severidad, hora y estado de atención.
- **FR-012 (RF-08)**: El sistema MUST presentar un resumen que relacione
  telemetría, capas, impactos, bloqueos, rutas y alertas.
- **FR-013 (RF-08)**: El sistema MUST permitir comparar alternativas y registrar
  la decisión seleccionada con responsable, fecha y justificación.
- **FR-014 (RF-08)**: El sistema MUST generar reportes de simulacros o emergencias
  con los datos, alertas, escenarios, rutas y decisiones del periodo solicitado.
- **FR-015**: El sistema MUST conservar trazabilidad de mensajes, validaciones,
  parámetros, resultados, alertas, rutas, decisiones y cambios de estado.
- **FR-016**: El sistema MUST informar explícitamente datos inválidos,
  desactualizados, indisponibilidad de servicios, simulaciones fallidas y ausencia
  de rutas seguras.
- **FR-017**: El sistema MUST aplicar permisos diferenciados para autoridades del
  COE, brigadistas, investigadores y comunidad universitaria.

### Non-Functional Requirements

- **NFR-001 (NFR-01 Usabilidad)**: Al menos el 95% de usuarios de prueba debe
  localizar un elemento, activar una capa y consultar una alerta en menos de
  3 minutos sin asistencia.
- **NFR-002 (NFR-02 Seguridad)**: El acceso y las comunicaciones deben proteger
  credenciales y datos operativos; el 100% de las pruebas de autorización debe
  impedir operaciones no permitidas y registrar el evento.
- **NFR-003 (NFR-03 Rendimiento)**: Al menos el 98% de las mediciones válidas
  debe aparecer en la vista operativa en menos de 10 segundos y el 95% de rutas
  afectadas debe actualizarse en menos de 15 segundos bajo la carga prevista.
- **NFR-004 (NFR-04 Escalabilidad)**: La plataforma debe soportar el crecimiento
  desde el banco inicial de 3 a 10 sensores físicos con sensores virtuales,
  usuarios, telemetría y simulaciones sin degradar los objetivos de rendimiento.
- **NFR-005**: La plataforma debe funcionar en al menos tres navegadores modernos
  compatibles con visualización tridimensional y mantener las funciones críticas.
- **NFR-006**: Las operaciones y resultados usados en una decisión deben poder
  reconstruirse posteriormente a partir de los registros de trazabilidad.

### Key Entities

- **Campus**: Representación espacial del campus, con edificios, vías, accesos,
  salidas, zonas seguras y elementos críticos.
- **Capa geoespacial**: Conjunto identificable de datos de infraestructura, riesgo,
  sensores, impactos o rutas con visibilidad y leyenda.
- **Fuente de telemetría**: Sensor físico o virtual autorizado, con ubicación,
  capacidades, estado de conectividad y fuente alternativa opcional.
- **Medición**: Observación con valor, unidad, magnitud, instante, vigencia y
  resultado de validación.
- **Escenario de desastre**: Configuración de terremoto, ceniza o inundación con
  parámetros, estado, responsable y fechas.
- **Impacto**: Resultado espacial u operativo de una simulación sobre zonas,
  infraestructura, ambiente o vías.
- **Ruta de evacuación**: Alternativa entre origen y destino, con tramos,
  distancia, tiempo, restricciones, riesgos y nivel de seguridad.
- **Alerta**: Evento derivado de telemetría, simulación o disponibilidad que
  requiere atención.
- **Decisión operativa**: Alternativa seleccionada con responsable, justificación,
  contexto y fecha, sin sobrescribir decisiones anteriores.
- **Reporte operativo**: Resumen consultable de un simulacro o emergencia y de sus
  alertas, escenarios, rutas, mediciones y decisiones.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 95% de los usuarios de prueba puede localizar un elemento del
  campus, activar una capa y consultar su leyenda en menos de 3 minutos.
- **SC-002**: El 98% de las mediciones válidas aparece en la vista operativa en
  menos de 10 segundos durante la carga prevista.
- **SC-003**: El 100% de las mediciones inválidas, desactualizadas,
  contradictorias o no disponibles se muestra con una advertencia que evita
  interpretarlas como actuales.
- **SC-004**: El 100% de los escenarios válidos de terremoto, ceniza e inundación
  produce un resultado con estado, parámetros, fecha e impactos identificables.
- **SC-005**: El 95% de las rutas afectadas por un cambio de transitabilidad se
  actualiza en menos de 15 segundos o informa la ausencia de ruta segura.
- **SC-006**: El 90% de autoridades, brigadistas e investigadores de prueba puede
  interpretar el resumen y seleccionar una alternativa en menos de 5 minutos.
- **SC-007**: El 100% de las operaciones no autorizadas de prueba es bloqueado y
  queda registrado con usuario, operación, fecha y motivo.
- **SC-008**: El 100% de los reportes de prueba permite reconstruir los datos,
  alertas, escenarios, rutas y decisiones incluidos en su periodo.
- **SC-009**: La plataforma mantiene sus funciones críticas en al menos tres
  navegadores modernos y ante el crecimiento del banco a 10 sensores físicos.

## Assumptions

- La primera versión se limita al campus de la Universidad de las Fuerzas Armadas
  ESPE y a simulacros o emergencias gestionados por la institución.
- Los usuarios se autentican mediante cuentas institucionales o cuentas
  administradas por el proyecto y reciben permisos según su rol.
- Los expertos de gestión de riesgos validan los parámetros, rangos y resultados
  de los modelos de terremoto, ceniza e inundación.
- El campus cuenta con información espacial suficiente para edificios, vías,
  accesos, salidas y zonas seguras.
- El banco inicial tendrá entre 3 y 10 sensores físicos y podrá complementarse
  con sensores virtuales.
- La conectividad puede interrumpirse; por ello, la vigencia, indisponibilidad y
  procedencia de cada medición se muestran explícitamente.
- La primera versión no incluye coordinación automática con organismos externos,
  aplicaciones móviles, realidad aumentada ni predicción autónoma mediante IA.
- La retención de datos operativos y auditoría seguirá las políticas
  institucionales que se definan durante la planificación.
