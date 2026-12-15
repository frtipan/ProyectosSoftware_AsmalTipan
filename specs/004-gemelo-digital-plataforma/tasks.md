---
description: "Tareas de la Iteración 1 para representación 3D del campus e infraestructura física"
---

# Tasks: Iteración 1 — Representación 3D del Campus e Infraestructura Física

**Input**: Design documents from `/specs/004-gemelo-digital-plataforma/`

**Scope**: Esta iteración implementa únicamente RF-01 y la User Story 1:
visualizar, navegar y consultar la infraestructura física del campus en 3D.
RF-02 a RF-08, incluyendo la gestión general de capas de riesgo, telemetría,
simulaciones, rutas, alertas y decisiones, quedan fuera de esta iteración.

**Tests**: Incluidos porque la constitución exige pruebas unitarias, de integración
y navegador, y el usuario solicitó tareas de pruebas.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar la estructura mínima para el incremento de campus 3D sin
implementar todavía telemetría, simulaciones o rutas.

- [ ] T001 Crear la estructura de Iteración 1 en `frontend/src/features/campus/`, `frontend/src/services/`, `frontend/src/state/`, `frontend/tests/` y `backend/app/api/v1/`, `backend/app/models/`, `backend/app/schemas/`, `backend/app/services/`, `backend/tests/`
- [X] T002 [P] Inicializar la aplicación frontend TypeScript con React y CesiumJS en `frontend/package.json`, `frontend/src/main.tsx` y `frontend/src/app/App.tsx`
- [ ] T003 [P] Configurar el backend FastAPI y el prefijo `/api/v1` en `backend/app/main.py` y `backend/app/api/v1/router.py`
- [ ] T004 [P] Configurar linting, formateo y comprobaciones de tipos para frontend y backend en `frontend/package.json`, `frontend/tsconfig.json`, `backend/pyproject.toml` y `backend/tests/`
- [ ] T005 [P] Documentar las variables de entorno de Cesium, GeoServer, PostGIS y API en `frontend/.env.example`, `backend/.env.example` y `docs/iteracion-1-campus.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Crear los límites y datos base necesarios antes de implementar la
experiencia 3D.

**⚠️ CRITICAL**: Esta fase debe completarse antes de las tareas de US1.

- [ ] T006 Definir la entidad `CampusElement` en `backend/app/models/campus_element.py` con los campos `id`, `kind`, `name`, `code`, `geometry`, `properties` y `active`; `kind`, `name` y una geometría válida son obligatorios
- [ ] T007 Definir los esquemas de respuesta GeoJSON de elementos del campus en `backend/app/schemas/campus.py`, exponiendo las geometrías públicas en EPSG:4326
- [ ] T008 [P] Crear la migración PostGIS para `CampusElement` en `backend/migrations/versions/001_create_campus_elements.py`, incluyendo una restricción espacial para geometrías válidas y el índice espacial requerido
- [ ] T009 [P] Crear el catálogo inicial de tipos físicos del campus en `backend/app/services/campus_catalog.py` para edificios, aulas, laboratorios, pasillos, gradas, vías, accesos, salidas y zonas seguras
- [ ] T010 Implementar la configuración de CRS institucional y transformación a EPSG:4326 en `backend/app/core/spatial.py`
- [ ] T011 [P] Configurar el adaptador de cliente API del frontend en `frontend/src/services/apiClient.ts` para errores explícitos y respuestas GeoJSON
- [X] T012 [P] Configurar la base Cesium en `frontend/src/features/campus/cesiumConfig.ts`, incluyendo `CESIUM_BASE_URL` y detección de WebGL/WebGL2

**Checkpoint**: La base de datos, el contrato espacial, el catálogo y los
adaptadores frontend/backend están listos; US1 puede implementarse y probarse.

---

## Phase 3: User Story 1 - Explorar el campus y su infraestructura física (Priority: P1) 🎯 MVP

**Goal**: Permitir que un usuario navegue el campus en tres dimensiones, localice
edificios y elementos físicos, y consulte su información sin depender de
telemetría, simulaciones o rutas.

**Independent Test**: Con un dataset mínimo cargado, el usuario abre la plataforma,
acerca, aleja, rota e inclina la vista, identifica un edificio o vía y consulta
sus datos; la navegación básica continúa si una capa auxiliar no está disponible.

### Tests for User Story 1

> Las pruebas deben escribirse antes de la implementación y comprobar los casos
> válidos, límites, errores de carga y compatibilidad 3D.

- [ ] T013 [P] [US1] Crear pruebas unitarias del esquema `CampusElement` en `backend/tests/unit/test_campus_schema.py` para campos obligatorios, tipos de elemento permitidos y geometrías inválidas
- [ ] T014 [P] [US1] Crear pruebas unitarias de transformación CRS en `backend/tests/unit/test_spatial.py` para coordenadas institucionales y salida GeoJSON EPSG:4326
- [ ] T015 [P] [US1] Crear prueba de contrato para `GET /api/v1/campus/elements` en `backend/tests/contract/test_campus_elements_api.py`, verificando `FeatureCollection`, propiedades identificables y respuesta de viewport acotada
- [ ] T016 [P] [US1] Crear prueba de integración PostGIS para consulta de elementos por viewport en `backend/tests/integration/test_campus_elements_query.py`, verificando que solo devuelve elementos activos y visibles dentro de la extensión solicitada
- [ ] T017 [P] [US1] Crear pruebas unitarias del catálogo y del estado de visibilidad en `frontend/tests/unit/campusLayerState.test.ts`
- [ ] T018 [P] [US1] Crear pruebas de navegador para inicialización Cesium, navegación, selección de edificio y consulta de propiedades en `frontend/tests/browser/campusNavigation.spec.ts`
- [ ] T019 [P] [US1] Crear pruebas de navegador para activar dos fuentes de infraestructura, desactivar una y conservar la otra, además de mostrar error explícito cuando una fuente no carga, en `frontend/tests/browser/campusInfrastructureLayers.spec.ts`
- [ ] T020 [P] [US1] Crear prueba de navegador para WebGL/WebGL2 no disponible en `frontend/tests/browser/campusUnsupportedWebgl.spec.ts`, verificando aviso de incompatibilidad y disponibilidad de funciones no 3D cuando sea posible

### Implementation for User Story 1

- [ ] T021 [P] [US1] Implementar el repositorio de elementos físicos con consulta por viewport y filtro `active` en `backend/app/services/campus_elements.py`
- [ ] T022 [US1] Implementar `GET /api/v1/campus/elements` en `backend/app/api/v1/campus.py`, devolviendo GeoJSON EPSG:4326, paginación o límite de viewport y errores estructurados sin ocultar fallos
- [ ] T023 [P] [US1] Preparar el dataset mínimo del campus con edificios, vías, accesos, salidas y zonas seguras en `infrastructure/postgres/seed/campus_elements.geojson`
- [ ] T024 [P] [US1] Configurar en GeoServer la publicación de la infraestructura física y su leyenda en `infrastructure/geoserver/workspaces/espe/campus-elements.sld` y `infrastructure/geoserver/layers/campus-elements.json`
- [ ] T025 [US1] Implementar el cliente typed de elementos del campus en `frontend/src/features/campus/campusApi.ts`, incluyendo estados de carga, vacío y error
- [X] T026 [US1] Implementar el adaptador del ciclo de vida Cesium en `frontend/src/features/campus/CesiumViewerAdapter.ts`, evitando recrear el viewer en cada render y liberando recursos al desmontar
- [X] T027 [US1] Implementar la vista 3D y controles de acercamiento, rotación e inclinación en `frontend/src/features/campus/CampusViewer.tsx`
- [ ] T028 [US1] Implementar la carga de geometría estática del campus y la selección de elementos en `frontend/src/features/campus/campusDataSource.ts`, mostrando nombre, tipo, código y propiedades
- [ ] T029 [US1] Implementar el catálogo de infraestructura, leyendas, visibilidad independiente y estados de carga/error en `frontend/src/features/campus/InfrastructureLayerPanel.tsx` y `frontend/src/features/campus/campusLayerState.ts`
- [ ] T030 [US1] Integrar `CampusViewer`, `InfrastructureLayerPanel` y el estado de selección en `frontend/src/app/App.tsx` y `frontend/src/features/campus/CampusPage.tsx`
- [ ] T031 [US1] Implementar manejo visible de navegador no compatible, fallo de GeoServer y fallo de consulta sin ocultar la causa en `frontend/src/features/campus/CampusStatus.tsx`
- [ ] T032 [US1] Ejecutar las pruebas de US1 y corregir las implementaciones hasta que pasen `backend/tests/unit/test_campus_schema.py`, `backend/tests/contract/test_campus_elements_api.py`, `frontend/tests/unit/campusLayerState.test.ts` y `frontend/tests/browser/campusNavigation.spec.ts`

### Documentation for User Story 1

- [ ] T033 [P] [US1] Documentar el contrato de `GET /api/v1/campus/elements`, filtros, GeoJSON EPSG:4326 y errores en `specs/004-gemelo-digital-plataforma/contracts/api-openapi.md`
- [ ] T034 [P] [US1] Documentar el catálogo físico, CRS, reglas de geometría y carga inicial en `specs/004-gemelo-digital-plataforma/data-model.md`
- [ ] T035 [P] [US1] Actualizar el escenario de campus y capas de `specs/004-gemelo-digital-plataforma/quickstart.md` con comandos, dataset mínimo y resultados esperados de RF-01
- [ ] T036 [US1] Registrar la trazabilidad de RF-01 hacia tareas, pruebas y evidencia de validación en `docs/iteracion-1-campus.md`

**Checkpoint**: US1 es independiente y demostrable cuando el usuario puede
navegar el campus, consultar elementos físicos, mantener visibilidad independiente
y recibir errores explícitos sin depender de las iteraciones posteriores.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Cerrar calidad, rendimiento y documentación de la Iteración 1 sin
incorporar funcionalidades de otras historias.

- [ ] T037 [P] Ejecutar linting, formateo y comprobación de tipos del frontend y backend en `frontend/package.json` y `backend/pyproject.toml`
- [ ] T038 [P] Medir carga inicial, activación de infraestructura, memoria y navegación 3D en `frontend/tests/browser/campusPerformance.spec.ts` con datasets representativos del campus
- [ ] T039 [P] Verificar compatibilidad de la vista 3D en Chrome, Firefox y Edge en `frontend/tests/browser/campusCompatibility.spec.ts`
- [ ] T040 Revisar que no existan secretos, archivos temporales ni datos sensibles en `infrastructure/geoserver/`, `infrastructure/postgres/`, `frontend/` o `backend/`
- [ ] T041 Ejecutar todos los escenarios de RF-01 de `specs/004-gemelo-digital-plataforma/quickstart.md` y registrar resultados, limitaciones y evidencia en `docs/iteracion-1-campus.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias; prepara estructura y herramientas.
- **Foundational (Phase 2)**: Depende de Phase 1 y bloquea US1.
- **User Story 1 (Phase 3)**: Depende de Phase 2; contiene toda la implementación
  de RF-01, sus pruebas y documentación.
- **Polish (Phase 4)**: Depende de la finalización de US1.

### User Story Dependencies

- **User Story 1 (P1)**: No depende de US2, US3, US4 ni US5. Es el único alcance
  funcional de esta Iteración 1 y constituye el MVP del incremento.

### Internal Dependencies for US1

- T006–T012 deben completarse antes de T021–T031.
- T013–T020 deben escribirse y fallar antes de implementar T021–T031.
- T021 debe preceder a T022; T006–T010 deben preceder a T021.
- T023–T024 pueden ejecutarse en paralelo con T021, pero deben estar disponibles
  antes de T018, T019 y T032.
- T025–T031 dependen del contrato de T022 y del adaptador de T012.
- T033–T036 pueden comenzar cuando las interfaces estén estabilizadas; T036
  depende de la evidencia producida por T032.

## Parallel Execution Examples

### Setup

```text
Task: T002 — Inicializar React + CesiumJS en frontend/package.json
Task: T003 — Configurar FastAPI en backend/app/main.py
Task: T004 — Configurar linting y formateo
Task: T005 — Documentar variables de entorno
```

### User Story 1 Tests

```text
Task: T013 — Pruebas unitarias del esquema CampusElement
Task: T014 — Pruebas unitarias de transformación CRS
Task: T015 — Prueba de contrato de GET /api/v1/campus/elements
Task: T016 — Prueba de integración de viewport PostGIS
Task: T017 — Pruebas del estado de capas frontend
Task: T018 — Prueba de navegador de navegación y selección
Task: T019 — Prueba de visibilidad independiente y errores
Task: T020 — Prueba de WebGL no compatible
```

### User Story 1 Documentation

```text
Task: T033 — Documentar contrato de elementos
Task: T034 — Documentar modelo y CRS
Task: T035 — Actualizar quickstart
```

## Implementation Strategy

1. Completar Setup y Foundational para habilitar un contrato espacial estable.
2. Implementar las pruebas de US1 antes del código y usar el dataset mínimo para
   demostrar un slice funcional del campus.
3. Entregar primero navegación y consulta de elementos; después añadir leyendas,
   visibilidad independiente y degradación explícita.
4. Cerrar con documentación, compatibilidad y mediciones de rendimiento de RF-01.
5. No iniciar RF-02 a RF-08 hasta que T041 confirme el incremento de campus y su
   trazabilidad completa.
