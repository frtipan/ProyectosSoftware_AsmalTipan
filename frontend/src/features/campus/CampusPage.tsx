import { useCallback, useState } from "react";
import { CampusViewer } from "./CampusViewer";
import type { WebGlSupport } from "./cesiumConfig";

export function CampusPage() {
  const [support, setSupport] = useState<WebGlSupport | null>(null);
  const handleReady = useCallback((value: WebGlSupport) => setSupport(value), []);

  return (
    <main className="campus-page">
      <header className="app-header">
        <div>
          <p className="eyebrow">ESPE · GEMELO DIGITAL</p>
          <h1>Campus universitario</h1>
        </div>
        <span className="scope-badge">Iteración 1 · RF-01</span>
      </header>

      {!support?.supported && support?.reason ? (
        <div className="compatibility-warning" role="alert">
          {support.reason} La interfaz informativa permanece disponible, pero no
          se puede mostrar el entorno tridimensional.
        </div>
      ) : null}

      <section className="campus-content">
        <aside className="information-panel">
          <p className="eyebrow">VISUALIZACIÓN ESPACIAL</p>
          <h2>Explora la infraestructura física</h2>
          <p>
            Navega por el campus para comprender la distribución de edificios,
            accesos, vías y zonas seguras.
          </p>
          <ul>
            <li>Acerca y aleja la cámara con la rueda del ratón.</li>
            <li>Rota manteniendo pulsado el botón izquierdo.</li>
            <li>Inclina la vista con el botón derecho.</li>
          </ul>
        </aside>
        <CampusViewer onReady={handleReady} />
      </section>
    </main>
  );
}
