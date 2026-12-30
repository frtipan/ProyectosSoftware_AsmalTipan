import { useCallback, useState } from "react";
import { CampusViewer } from "./CampusViewer";
import type { WebGlSupport } from "./cesiumConfig";
import type { CampusElement, CampusLayerId } from "./campusDataSource";
import { InfrastructureLayerPanel } from "./InfrastructureLayerPanel";
import {
  DEFAULT_CAMPUS_LAYER_STATE,
  toggleCampusLayer,
} from "./campusLayerState";

export function CampusPage() {
  const [support, setSupport] = useState<WebGlSupport | null>(null);
  const [selectedElement, setSelectedElement] = useState<CampusElement | null>(
    null,
  );
  const [layerState, setLayerState] = useState(DEFAULT_CAMPUS_LAYER_STATE);
  const handleReady = useCallback(
    (value: WebGlSupport) => setSupport(value),
    [],
  );
  const handleSelect = useCallback(
    (element: CampusElement | null) => setSelectedElement(element),
    [],
  );
  const handleLayerToggle = useCallback((layerId: CampusLayerId) => {
    setLayerState((current) => toggleCampusLayer(current, layerId));
  }, []);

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
          <h2>Explora el campus</h2>
          <p>
            Dataset demostrativo local. Sus ubicaciones no representan
            cartografía institucional validada.
          </p>
          <ul>
            <li>Acerca y aleja la cámara con la rueda del ratón.</li>
            <li>Rota manteniendo pulsado el botón izquierdo.</li>
            <li>Inclina la vista con el botón derecho.</li>
          </ul>
          <InfrastructureLayerPanel
            layerState={layerState}
            onToggle={handleLayerToggle}
          />
          <section
            className="element-details"
            aria-labelledby="element-details-heading"
            aria-live="polite"
          >
            <h2 id="element-details-heading">Elemento seleccionado</h2>
            {selectedElement ? (
              <>
                <dl>
                  <div>
                    <dt>Nombre</dt>
                    <dd>{selectedElement.name}</dd>
                  </div>
                  <div>
                    <dt>Tipo</dt>
                    <dd>{selectedElement.kind}</dd>
                  </div>
                  <div>
                    <dt>Código</dt>
                    <dd>{selectedElement.code}</dd>
                  </div>
                  {Object.entries(selectedElement.properties).map(
                    ([key, value]) => (
                      <div key={key}>
                        <dt>{key}</dt>
                        <dd>{value}</dd>
                      </div>
                    ),
                  )}
                </dl>
                <button
                  className="clear-selection"
                  type="button"
                  onClick={() => setSelectedElement(null)}
                >
                  Limpiar selección
                </button>
              </>
            ) : (
              <p>
                Selecciona un edificio, una vía o una zona segura en el visor.
              </p>
            )}
          </section>
        </aside>
        <CampusViewer
          onReady={handleReady}
          onSelect={handleSelect}
          layerState={layerState}
        />
      </section>
    </main>
  );
}
