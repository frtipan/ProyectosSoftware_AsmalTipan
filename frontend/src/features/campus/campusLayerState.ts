import type { CampusLayerId } from "./campusDataSource";

export type CampusLayerState = Readonly<Record<CampusLayerId, boolean>>;

export type CampusLayerDefinition = {
  id: CampusLayerId;
  label: string;
  legend: string;
  color: string;
};

export const CAMPUS_LAYERS: readonly CampusLayerDefinition[] = [
  {
    id: "buildings",
    label: "Edificios",
    legend: "Edificios demostrativos",
    color: "#4b8bc4",
  },
  {
    id: "roads",
    label: "Vías y accesos",
    legend: "Vías y accesos demostrativos",
    color: "#d7b56d",
  },
  {
    id: "safe-zones",
    label: "Zonas seguras",
    legend: "Zonas seguras demostrativas",
    color: "#36b88b",
  },
];

export const DEFAULT_CAMPUS_LAYER_STATE: CampusLayerState = {
  buildings: true,
  roads: true,
  "safe-zones": true,
};

export function toggleCampusLayer(
  state: CampusLayerState,
  layerId: CampusLayerId,
): CampusLayerState {
  return { ...state, [layerId]: !state[layerId] };
}
