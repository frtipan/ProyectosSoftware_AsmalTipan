import type { CampusLayerId } from "./campusDataSource";
import { CAMPUS_LAYERS, type CampusLayerState } from "./campusLayerState";

type InfrastructureLayerPanelProps = {
  layerState: CampusLayerState;
  onToggle: (layerId: CampusLayerId) => void;
};

export function InfrastructureLayerPanel({
  layerState,
  onToggle,
}: InfrastructureLayerPanelProps) {
  return (
    <section className="layer-panel" aria-labelledby="layers-heading">
      <h2 id="layers-heading">Capas del campus</h2>
      <p>La visibilidad de cada capa se controla de forma independiente.</p>
      <ul className="layer-list">
        {CAMPUS_LAYERS.map((layer) => (
          <li key={layer.id}>
            <label>
              <input
                type="checkbox"
                checked={layerState[layer.id]}
                onChange={() => onToggle(layer.id)}
              />
              <span
                className="layer-swatch"
                style={{ backgroundColor: layer.color }}
                aria-hidden="true"
              />
              <span>
                <span className="layer-label">{layer.label}</span>
                <span className="layer-legend">{layer.legend}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
