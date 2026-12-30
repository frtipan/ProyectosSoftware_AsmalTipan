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
de esta entrega.

## Configuración

1. Copiar `frontend/.env.example` a `frontend/.env`.
2. Instalar dependencias:

   ```text
   cd frontend
   npm install
   ```

3. Iniciar el entorno de desarrollo:

   ```text
   npm run dev
   ```

4. Abrir la URL mostrada por Vite.

El plugin de Vite copia automáticamente los recursos de Cesium desde la
dependencia instalada hacia `frontend/public/cesium` durante el build y el
arranque del entorno. El visor no carga una capa base remota por defecto, por lo
que el dataset demostrativo funciona sin token de Cesium ion.

## Validación

```text
cd frontend
npm run build
```

El build y las pruebas unitarias deben finalizar correctamente. En un navegador
compatible se muestra el visor 3D y el texto de navegación; durante la
comprobación se informa el estado de carga. En un navegador sin WebGL/WebGL2 se
muestra una advertencia y no se anuncia navegación disponible. Si Cesium no se
inicializa, la interfaz muestra el error recibido.
