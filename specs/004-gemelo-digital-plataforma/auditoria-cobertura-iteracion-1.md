# Auditoría de cobertura — Iteración 1

**Proyecto:** Gemelo Digital para la Simulación y Gestión de la Respuesta ante
Desastres Naturales en el Campus de la Universidad de las Fuerzas Armadas ESPE  
**Fecha de auditoría:** 2026-10-20  
**Alcance revisado:** Iteración 1 — RF-01, representación 3D del campus e
infraestructura física

## 1. Fuentes y método

La auditoría compara:

- Los requisitos de [spec.md](../specs/004-gemelo-digital-plataforma/spec.md).
- Las tareas de [tasks.md](../specs/004-gemelo-digital-plataforma/tasks.md).
- La implementación existente en `frontend/`.
- La evidencia de [iteracion-1-campus.md](./iteracion-1-campus.md).

Se usan tres estados:

- **Implementado:** existe implementación verificable y cubre el requisito
  evaluado.
- **Parcial:** existe una parte funcional, pero faltan capacidades exigidas,
  evidencia o integración.
- **Pendiente:** no existe implementación verificable en esta iteración.

La cobertura se presenta con dos perspectivas:

1. **Cobertura de Iteración 1:** avance de las capacidades previstas para RF-01.
2. **Cobertura global:** estado de todos los requisitos funcionales y no
   funcionales de la especificación.

## 2. Resumen ejecutivo

La Iteración 1 entrega un frontend funcional con React, TypeScript, Vite y
CesiumJS. Permite abrir un visor 3D, navegar con zoom, rotación e inclinación,
visualizar un conjunto demostrativo local de edificios, vías y una zona segura,
y mostrar una advertencia cuando WebGL/WebGL2 no está disponible.

La entrega no incorpora todavía backend FastAPI, PostGIS, GeoServer, API de
elementos, capas geoespaciales gestionables, selección de objetos, pruebas
automatizadas ni el dataset institucional completo. Los requisitos de
telemetría, simulaciones, rutas, alertas, seguridad, trazabilidad y
escalabilidad permanecen pendientes.

## 3. Requisitos implementados y parciales

### 3.1 Requisitos funcionales

| Requisito | Estado | Evidencia | Observación |
|---|---|---|---|
| FR-001 / RF-01 | **Parcial** | `CampusViewer.tsx`, `CesiumViewerAdapter.ts`, `campusDataSource.ts` | Hay representación 3D navegable con edificios, vías, un acceso, una zona segura y datos locales demostrativos. Faltan salidas, elementos críticos disponibles, dataset real del campus, selección y consulta de propiedades. |
| FR-016 | **Parcial** | `cesiumConfig.ts`, `CampusPage.tsx` | Se informa la incompatibilidad de WebGL/WebGL2. No se informan aún fallos de consulta, GeoServer, datos desactualizados, simulaciones fallidas ni ausencia de rutas. |

No hay requisitos funcionales completamente implementados de forma integral
frente a la especificación. FR-001 y FR-016 tienen evidencia parcial.

### 3.2 Requisitos no funcionales

| Requisito | Estado | Evidencia | Observación |
|---|---|---|---|
| NFR-001 / Usabilidad | **Parcial** | `CampusPage.tsx`, `iteracion-1-campus.md` | La interfaz incluye instrucciones de navegación y diseño responsive, pero no existe prueba con usuarios ni medición del objetivo del 95% en menos de 3 minutos. |
| NFR-005 / Compatibilidad | **Parcial** | `cesiumConfig.ts`, `CampusPage.tsx` | Se detecta WebGL/WebGL2, pero no se verificó el funcionamiento en Chrome, Firefox y Edge. |

NFR-002, NFR-003, NFR-004 y NFR-006 permanecen pendientes porque todavía no
existen autenticación, comunicaciones protegidas, telemetría, API, carga
representativa ni registros de trazabilidad.

## 4. Requisitos pendientes

### 4.1 Requisitos funcionales pendientes

| Requisito | Estado | Motivo |
|---|---|---|
| FR-002 / RF-02 | Pendiente | No existe ingesta ni registro de telemetría física o virtual. |
| FR-003 / RF-02 | Pendiente | No existe validación de mediciones. |
| FR-004 / RF-03 | Pendiente | No existe simulación de terremoto. |
| FR-005 / RF-04 | Pendiente | No existe simulación de caída de ceniza. |
| FR-006 / RF-05 | Pendiente | No existe simulación de inundación. |
| FR-007 | Pendiente | No existe ciclo de estados de simulación. |
| FR-008 / RF-06 | Pendiente | No existe cálculo de rutas con Dijkstra o A*. |
| FR-009 / RF-06 | Pendiente | No existe recálculo dinámico de rutas. |
| FR-010 / RF-07 | Pendiente | No existe catálogo, activación, desactivación ni leyendas de capas. |
| FR-011 / RF-08 | Pendiente | No existe gestión de alertas. |
| FR-012 / RF-08 | Pendiente | No existe resumen operativo integrado. |
| FR-013 / RF-08 | Pendiente | No existe comparación ni registro de decisiones. |
| FR-014 / RF-08 | Pendiente | No existe generación de reportes. |
| FR-015 | Pendiente | No existe trazabilidad persistida de operaciones y cambios. |
| FR-017 | Pendiente | No existe autenticación ni permisos diferenciados por rol. |

### 4.2 Requisitos no funcionales pendientes

| Requisito | Estado | Motivo |
|---|---|---|
| NFR-002 / Seguridad | Pendiente | No existe HTTPS, JWT, TLS, control de acceso ni auditoría de autorización. |
| NFR-003 / Rendimiento | Pendiente | No se midieron telemetría, rutas ni tiempos bajo carga prevista. |
| NFR-004 / Escalabilidad | Pendiente | No existe soporte operativo para sensores físicos/virtuales ni pruebas hasta 10 sensores. |
| NFR-006 / Reconstrucción | Pendiente | No existe almacenamiento de registros de trazabilidad. |

## 5. Porcentaje de cobertura

### 5.1 Cobertura global de la especificación

La especificación contiene **23 requisitos**: 17 funcionales y 6 no
funcionales.

| Categoría | Cantidad |
|---|---:|
| Implementados completamente | 0 |
| Parciales | 4 |
| Pendientes | 19 |

La cobertura global estricta de requisitos completamente implementados es:

**0 / 23 = 0 %**

Como indicador complementario, si cada requisito parcial se cuenta como media
cobertura:

**(0 + 4 × 0,5) / 23 = 8,7 % de cobertura equivalente**

Este porcentaje no significa que la aplicación esté inutilizable; refleja que la
especificación describe la plataforma completa y que la entrega solo cubre la
primera iteración.

### 5.2 Cobertura de la Iteración 1

Para RF-01 se evaluaron seis capacidades observables:

| Capacidad de RF-01 | Estado |
|---|---|
| Visor 3D navegable | Implementado |
| Edificios demostrativos | Implementado |
| Vías físicas demostrativas | Implementado |
| Zona segura demostrativa | Implementado |
| Acceso representado | Implementado de forma demostrativa |
| Salidas y elementos críticos consultables | Pendiente |

Resultado de capacidades visibles: **5 / 6 = 83,3 %**.  
Sin embargo, el cumplimiento integral de RF-01 se mantiene en **parcial**,
porque el requisito exige el campus y sus elementos disponibles, no solo un
dataset de demostración. Además, las tareas de pruebas, selección, capas,
backend y documentación de trazabilidad siguen pendientes.

## 6. Riesgos identificados

1. **Dataset no institucional:** las coordenadas y geometrías actuales son
   demostrativas. Existe riesgo de tomar decisiones sobre una representación
   espacial que no coincide con el campus real.
2. **Ausencia de fuente de datos persistida:** el visor depende de datos
   embebidos en el frontend; no hay PostGIS, GeoServer ni API para actualizar
   infraestructura sin modificar código.
3. **Falta de selección y propiedades:** el usuario puede navegar, pero todavía
   no puede identificar un elemento y consultar nombre, tipo, código y atributos
   como exige la historia de usuario.
4. **Ausencia de pruebas automatizadas:** la validación actual es principalmente
   de compilación y revisión manual. No hay evidencia reproducible de
   navegación, compatibilidad ni manejo de errores.
5. **Cobertura de compatibilidad desconocida:** WebGL se detecta, pero no se ha
   probado el comportamiento en los tres navegadores requeridos.
6. **Rendimiento del bundle:** el build muestra una advertencia por el tamaño
   del bundle de Cesium. Puede afectar carga inicial en redes institucionales.
7. **Deriva de trazabilidad:** varias tareas de Iteración 1 continúan sin marcar
   y no existe una matriz formal que relacione RF-01, tareas, pruebas y
   evidencia.
8. **Riesgo de integración futura:** al no existir todavía límites de API,
   esquemas GeoJSON y modelo PostGIS implementados, la sustitución del dataset
   local puede requerir cambios importantes en el visor.

## 7. Recomendaciones para la Iteración 2

1. **Consolidar RF-01 antes de ampliar el dominio:** completar la selección de
   edificios y vías, el panel de propiedades, la leyenda y la visibilidad
   independiente de capas.
2. **Adoptar una fuente espacial real:** implementar `CampusElement`,
   PostgreSQL/PostGIS, CRS institucional y el endpoint
   `GET /api/v1/campus/elements` con GeoJSON EPSG:4326.
3. **Integrar GeoServer:** publicar infraestructura física, estilos y leyendas,
   con errores visibles y sin ocultar indisponibilidad del servicio.
4. **Crear pruebas automatizadas mínimas:** pruebas unitarias del estado de
   capas, contrato de la API y pruebas de navegador para carga, navegación,
   selección y WebGL no disponible.
5. **Completar la trazabilidad:** actualizar [tasks.md](../specs/004-gemelo-digital-plataforma/tasks.md)
   solo cuando exista evidencia, y registrar en este documento los resultados
   de cada prueba y escenario.
6. **Medir rendimiento y compatibilidad:** probar Chrome, Firefox y Edge, medir
   carga inicial y evaluar división de código o carga diferida de Cesium.
7. **Preparar Iteración 3 con contratos estables:** después de estabilizar
   RF-01, definir el contrato de telemetría MQTT/API, autenticación JWT/TLS y
   roles antes de incorporar sensores y alertas.
8. **No introducir simulaciones todavía:** mantener terremoto, ceniza,
   inundación y rutas fuera de la siguiente iteración hasta que el modelo
   espacial y la API estén disponibles.

## 8. Conclusión

La Iteración 1 cumple el objetivo de establecer un prototipo navegable del
visor 3D y constituye una base técnica válida para RF-01. No representa aún el
cumplimiento completo de RF-01 ni de la plataforma especificada. La prioridad
inmediata debe ser reemplazar el dataset demostrativo por datos espaciales
persistidos, completar la interacción de consulta y agregar pruebas
automatizadas antes de incorporar telemetría o simulaciones.
