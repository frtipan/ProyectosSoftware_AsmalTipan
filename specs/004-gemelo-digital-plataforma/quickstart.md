# Quickstart de Validación

Esta guía valida los flujos principales sin incluir implementaciones completas,
migraciones ni suites de prueba.

## Prerrequisitos

- Docker/Compose o servicios equivalentes para PostgreSQL/PostGIS, GeoServer y
  Mosquitto.
- Python 3.11+, Node.js LTS y navegador con WebGL/WebGL2.
- Dependencias instaladas desde los manifiestos del proyecto.
- Dataset mínimo del campus, capas, red de evacuación y 3-10 sensores físicos o
  simuladores virtuales.
- Certificados de desarrollo, credenciales de prueba y roles COE, brigadista,
  investigador y comunidad universitaria fuera del repositorio.

## Arranque

```text
docker compose -f infrastructure/compose/docker-compose.yml up -d
python -m uvicorn backend.app.main:app --reload
npm --prefix frontend run dev
```

Verificar que `/api/v1` responde, que los contratos están disponibles y que el
frontend informa incompatibilidad si WebGL no está disponible.

## Escenario 1: campus y capas (RF-01, RF-07)

1. Abrir el frontend y navegar, rotar e inclinar el campus.
2. Activar una capa de infraestructura y otra de riesgo.
3. Seleccionar un edificio y consultar su información.
4. Desactivar una capa.

**Resultado esperado**: se visualizan elementos y leyendas; solo la capa
desactivada desaparece y las demás conservan su estado.

## Escenario 2: telemetría y failover (RF-02)

1. Publicar un mensaje válido en `espe/v1/device/esp32-01/telemetry`.
2. Publicar uno inválido, uno duplicado y uno fuera de orden.
3. Publicar estado `offline` o detener el simulador.
4. Verificar una fuente virtual asociada y vigente.

**Resultado esperado**: el mensaje válido aparece en menos de 10 segundos; los
rechazos quedan trazados; el tablero marca la desconexión y usa el fallback solo
si está vigente.

## Escenario 3: simulaciones (RF-03, RF-04, RF-05)

1. Crear un terremoto con intensidad válida y consultar `queued`, `running` y
   `completed`.
2. Repetir para ceniza e inundación.
3. Enviar parámetros inválidos y detener una dependencia.

**Resultado esperado**: cada resultado muestra impactos, parámetros y fecha; los
fallos conservan estado y causa; ningún fallo aparece como resultado válido.

## Escenario 4: rutas (RF-06)

1. Solicitar una ruta entre un origen y una zona segura usando A*.
2. Compararla con Dijkstra sobre el mismo grafo y criterios.
3. Bloquear un segmento mediante escenario o alerta.
4. Esperar `route.invalidated` y consultar la nueva ruta.
5. Bloquear todos los segmentos posibles.

**Resultado esperado**: la ruta se actualiza en menos de 15 segundos, muestra
advertencias y devuelve `no_safe_route` sin utilizar una ruta obsoleta.

## Escenario 5: alertas, decisiones y reporte (RF-08)

1. Provocar una alerta por umbral de telemetría.
2. Revisar severidad, origen, ubicación y estado.
3. Registrar una decisión con un usuario autorizado.
4. Intentar repetirla sin permiso y verificar el rechazo.
5. Generar un reporte del periodo.

**Resultado esperado**: el tablero prioriza la alerta; la decisión y el reporte
reconstruyen los datos, escenarios, rutas y eventos utilizados.

## Escenario 6: seguridad y rendimiento (NFR-01 a NFR-04)

1. Acceder con un JWT válido, expirado y con rol insuficiente.
2. Verificar HTTPS/TLS, ACL por dispositivo y ausencia de secretos en logs.
3. Ejecutar la carga prevista con 3-10 sensores.
4. Medir visualización de telemetría, recalculo de rutas y tareas principales en
   tres navegadores modernos.

**Resultado esperado**: se bloquean accesos indebidos y quedan auditados; el 98%
de mediciones aparece en menos de 10 segundos, el 95% de rutas afectadas se
actualiza en menos de 15 segundos y se conservan las funciones críticas.

Los detalles de entidades están en [data-model.md](data-model.md) y los contratos
en [api-openapi.md](contracts/api-openapi.md) y
[mqtt-telemetry.md](contracts/mqtt-telemetry.md).
