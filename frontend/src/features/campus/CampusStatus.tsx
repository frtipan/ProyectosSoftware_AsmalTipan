import type { WebGlSupport } from "./cesiumConfig";

type CampusStatusProps = {
  support: WebGlSupport | null;
  initializationError: string | null;
};

export function CampusStatus({
  support,
  initializationError,
}: CampusStatusProps) {
  if (initializationError) {
    return (
      <div className="viewer-status" role="alert">
        No se pudo iniciar el visor 3D: {initializationError}
      </div>
    );
  }

  if (!support) {
    return (
      <div className="viewer-status" role="status">
        Comprobando compatibilidad del visor 3D…
      </div>
    );
  }

  if (!support.supported) {
    return (
      <div className="viewer-status" role="status">
        Visor 3D no disponible en este navegador.
      </div>
    );
  }

  return (
    <div className="viewer-status" role="status">
      Navegación 3D disponible: usa el ratón para acercar, rotar e inclinar.
    </div>
  );
}
