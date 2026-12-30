# Iteración 1: Visor 3D del campus

## Alcance implementado

Esta iteración habilita la experiencia inicial de RF-01:

- Aplicación frontend React + TypeScript.
- Integración de CesiumJS con sus recursos estáticos.
- Visor 3D navegable del campus.
- Acercamiento, alejamiento, rotación e inclinación mediante los controles
  nativos del visor.
- Detección explícita de WebGL/WebGL2 no disponible.
- Estados visibles de comprobación, incompatibilidad y fallo al inicializar Cesium.
- Interfaz responsive con mensaje de compatibilidad.

IoT, MQTT, simulaciones de desastres, rutas de evacuación y backend no forman parte
del alcance funcional de esta entrega. La API solo incluye un endpoint de salud;
no consulta PostGIS ni GeoServer.

## Configuración

Copiar `frontend/.env.example` a `frontend/.env` y `backend/.env.example` a
`backend/.env`. Los ejemplos no contienen credenciales. Configurar los valores
locales de servicios antes de conectarlos:

| Archivo | Variable | Uso en esta iteración |
|---|---|---|
| `frontend/.env` | `VITE_CESIUM_ION_TOKEN` | Opcional; el visor no necesita token para el dataset local. |
| `frontend/.env` | `VITE_CAMPUS_TERRAIN_URL` | Reservada para integrar terreno; aún no se consume. |
| `frontend/.env` | `VITE_CAMPUS_TILES_URL` | Reservada para integrar tiles; aún no se consume. |
| `backend/.env` | `API_PREFIX` | Consumida por FastAPI; por defecto `/api/v1`. |
| `backend/.env` | `DATABASE_URL` | Reservada para PostGIS; la conexión todavía no está implementada. |
| `backend/.env` | `GEOSERVER_URL` | Reservada para GeoServer; la integración todavía no está implementada. |
| `backend/.env` | `GEOSERVER_WORKSPACE` | Workspace previsto para publicar capas; aún no se consume. |

1. Instalar dependencias del frontend:

   ```text
   cd frontend
   npm install
   ```

2. Iniciar el frontend:

   ```text
   npm run dev
   ```

3. Desde otra terminal, iniciar la API:

   ```text
   cd backend
   ..\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
   ```

4. Abrir la URL mostrada por Vite. La API responde en
   `http://127.0.0.1:8000/api/v1/health`.

El plugin de Vite copia automáticamente los recursos de Cesium desde la
dependencia instalada hacia `frontend/public/cesium` durante el build y el
arranque del entorno. El visor no carga una capa base remota por defecto, por lo
que el dataset demostrativo funciona sin token de Cesium ion.

## Validación

```text
cd frontend
npm run lint
npm run format:check
npm test
npm run build
```

```text
cd backend
..\.venv\Scripts\python.exe -m pytest
..\.venv\Scripts\ruff.exe check .
..\.venv\Scripts\ruff.exe format --check .
..\.venv\Scripts\mypy.exe app tests
```

El build y las pruebas unitarias deben finalizar correctamente. En un navegador
compatible se muestra el visor 3D y el texto de navegación; durante la
comprobación se informa el estado de carga. En un navegador sin WebGL/WebGL2 se
muestra una advertencia y no se anuncia navegación disponible. Si Cesium no se
inicializa, la interfaz muestra el error recibido.
