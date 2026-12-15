# Iteración 1: Visor 3D del campus

## Alcance implementado

Esta iteración habilita la experiencia inicial de RF-01:

- Aplicación frontend React + TypeScript.
- Integración de CesiumJS con sus recursos estáticos.
- Visor 3D navegable del campus.
- Acercamiento, alejamiento, rotación e inclinación mediante los controles
  nativos del visor.
- Detección explícita de WebGL/WebGL2 no disponible.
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
arranque del entorno.

## Validación

```text
cd frontend
npm run build
```

El build debe finalizar correctamente. En un navegador compatible se debe mostrar
el visor 3D y el texto de navegación. En un navegador sin WebGL/WebGL2 se debe
mostrar una advertencia explícita en lugar de ocultar el fallo.
