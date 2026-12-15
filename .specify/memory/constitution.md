<!--
Sync Impact Report
- Version change: 2.0.0 -> 2.1.0
- Modified principles:
  - I. Calidad del Código -> I. Trazabilidad Total
  - II. Arquitectura Modular -> II. Arquitectura Modular Frontend-Backend-GIS-IoT
  - III. Seguridad -> III. Seguridad por Diseño
  - IV. Trazabilidad entre Requisitos e Implementación -> IV. Calidad de Software
  - V. Documentación Obligatoria -> V. Documentación Obligatoria
  - VI. Pruebas Unitarias -> IV. Calidad de Software
  - VII. Mantenibilidad y Escalabilidad -> VII. Escalabilidad
- Added principles:
  - VI. Mantenibilidad y Repositorio Git
  - VIII. Cumplimiento de la ERS
- Added sections: Restricciones de Calidad, Seguridad y Rendimiento; Flujo de Desarrollo
- Removed sections: none
- Follow-up TODOs:
  - TODO(RATIFICATION_DATE) requires confirmation of the original adoption date
-->

# Desarrollo de un Gemelo Digital para la Simulación y Gestión de la Respuesta ante Desastres Naturales en el Campus de la Universidad de las Fuerzas Armadas ESPE 

## Core Principles

### I. Trazabilidad Total
Cada requisito debe poder recorrerse desde la ERS hasta una tarea, un artefacto de
implementación, una prueba y su evidencia de validación. Las tareas MUST identificar
los requisitos y escenarios que atienden; los cambios sin trazabilidad MUST
rechazarse o aprobarse explícitamente como alcance. La trazabilidad es obligatoria
para requisitos funcionales, no funcionales, decisiones técnicas, migraciones,
interfaces y configuraciones.

### II. Arquitectura Modular Frontend-Backend-GIS-IoT
La solución MUST separar responsabilidades de frontend, backend, servicios GIS,
persistencia, ingesta IoT, simulación y enrutamiento mediante módulos cohesivos y
contratos documentados. Las interfaces entre estos módulos MUST validarse y ningún
módulo MUST acceder directamente a los datos internos de otro. La arquitectura
modular permite sustituir componentes y evolucionar el gemelo digital sin
acoplamiento oculto.

### III. Seguridad por Diseño
El acceso a la plataforma MUST protegerse mediante HTTPS. La autenticación MUST
usar JWT con validación de firma, expiración y emisor, y la autorización MUST
aplicar control de acceso por rol y recurso con privilegio mínimo. Las
comunicaciones MQTT y de servicio a servicio que transporten telemetría,
credenciales o mensajes operativos MUST usar TLS y autenticación con ACL cuando
corresponda. Secretos, claves, tokens y credenciales de dispositivos MUST quedar
fuera del repositorio y de los registros. Los cambios de seguridad MUST incluir
pruebas de acceso permitido y denegado, expiración de tokens y protección del
transporte.

### IV. Calidad de Software
Toda regla de negocio, validación, servicio, modelo, contrato o algoritmo nuevo o
modificado MUST contar con pruebas unitarias automatizadas. Las integraciones
entre frontend, backend, GIS, base espacial, MQTT, sensores físicos, sensores
virtuales, simuladores y workers MUST contar con pruebas de integración o de
contrato según corresponda. Las pruebas MUST cubrir casos válidos, límites,
entradas inválidas, fallos y estados de indisponibilidad; un cambio no se
considerará terminado mientras sus pruebas requeridas falten o fallen.

### V. Documentación Obligatoria
Toda API, contrato MQTT, módulo, modelo de datos, configuración, migración,
dependencia operativa y decisión técnica no obvia MUST documentarse en el
repositorio. La documentación MUST actualizarse en el mismo cambio que modifica el
comportamiento. Los contratos, diagramas, instrucciones de operación,
troubleshooting y criterios de validación MUST permanecer consistentes con la
implementación.

### VI. Mantenibilidad y Repositorio Git
El código MUST ser legible, estar organizado por responsabilidades y documentar
las decisiones o comportamientos no obvios. Todo cambio MUST realizarse mediante
el repositorio Git, con commits enfocados, mensajes descriptivos y revisión antes
de integrarse. Los archivos generados, temporales y secretos MUST permanecer fuera
de los commits. Las desviaciones, limitaciones y comandos de validación MUST
registrarse junto con el cambio para conservar su mantenibilidad.

### VII. Escalabilidad
Las decisiones técnicas MUST permitir el crecimiento de sensores físicos y
virtuales, telemetría, usuarios, datos espaciales y simulaciones sin rediseños
innecesarios. La solución MUST conservar contratos estables o documentar y validar
cada ruptura. El rendimiento y la capacidad MUST verificarse con cargas
representativas del campus y con el banco inicial de sensores, que contempla entre
3 y 10 nodos físicos complementados por sensores virtuales.

### VIII. Cumplimiento de la ERS
Toda entrega MUST cumplir explícitamente RF-01, RF-02, RF-03, RF-04, RF-05,
RF-06, RF-07 y RF-08, además de los requisitos no funcionales definidos en la
ERS. El alcance funcional incluye la
representación 3D del campus, telemetría, simulaciones de terremoto, caída de
ceniza e inundación, recálculo de rutas, capas geoespaciales, alertas, reportes y
apoyo a decisiones. Toda desviación MUST registrar requisito afectado, impacto,
justificación, responsable, aprobación y evidencia; la ERS MUST actualizarse si
el cambio aprobado altera el comportamiento especificado.

## Restricciones de Calidad, Seguridad y Rendimiento

La implementación MUST preservar la interoperabilidad entre CesiumJS, FastAPI,
PostgreSQL/PostGIS, GeoServer, Mosquitto, MQTT y ESP32, salvo decisión aprobada y
trazada. Los datos espaciales MUST usar una política documentada de CRS y los
contratos públicos MUST exponer geometrías en el formato definido por la ERS.
La telemetría MUST conservar idempotencia, orden, vigencia, validación y
auditabilidad; los fallos, datos inválidos, servicios no disponibles y ausencia
de rutas seguras MUST comunicarse explícitamente.

Las validaciones de rendimiento MUST comprobar que el 98% de las mediciones
válidas aparece en el tablero en menos de 10 segundos y que al menos el 95% de
las rutas afectadas se recalcula en menos de 15 segundos bajo la carga prevista.
La compatibilidad MUST verificarse en al menos tres navegadores modernos
compatibles con la visualización 3D, sin perder las funciones principales.

## Flujo de Desarrollo

El trabajo MUST avanzar por especificación, planificación, tareas trazables,
implementación modular, pruebas unitarias, pruebas de integración o contrato,
validación de rendimiento, revisión y preparación documentada para la liberación.
Antes de completar una tarea, el autor MUST ejecutar los formateadores, linters,
verificaciones de tipos, compilación, pruebas y validaciones de quickstart
relevantes. Las revisiones MUST comprobar requisitos, seguridad, documentación,
calidad, escalabilidad, mantenibilidad y cumplimiento de RF-01 a RF-08.

## Governance

Esta constitución es el estándar rector para entregar el proyecto. Cuando otra
práctica entre en conflicto con ella, el conflicto MUST resolverse explícitamente
en la especificación o en el registro de revisión.

Toda enmienda MUST describir los principios o secciones afectados, la razón del
cambio, su impacto de compatibilidad, los requisitos ERS afectados y las
migraciones o tareas de seguimiento necesarias. La enmienda MUST actualizar la
versión y la fecha de última modificación, y MUST revisarse antes de su adopción.
Toda revisión de implementación MUST comprobar el cumplimiento de esta
constitución; cualquier desviación MUST documentar justificación, riesgo,
controles compensatorios, responsable y aprobación.

La versión usa versionado semántico para gobernanza: MAJOR indica eliminación o
redefinición incompatible de principios; MINOR indica principios nuevos o
requisitos ampliados materialmente; PATCH indica aclaraciones o cambios de
redacción no semánticos. La fecha de ratificación conserva la fecha original de
adopción y la fecha de última enmienda identifica la adopción de cada cambio.

**Version**: 2.1.0 | **Ratified**: TODO(RATIFICATION_DATE): confirmar la fecha original de adopción | **Last Amended**: 2026-10-20
