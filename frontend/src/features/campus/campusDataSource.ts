import {
  Cartesian3,
  Color,
  HeightReference,
  PolygonHierarchy,
  Viewer,
} from "cesium";
import type { Entity } from "cesium";

export const CAMPUS_LAYER_IDS = ["buildings", "roads", "safe-zones"] as const;

export type CampusLayerId = (typeof CAMPUS_LAYER_IDS)[number];

export type CampusElement = {
  id: string;
  name: string;
  code: string;
  kind: "building" | "road" | "safe-zone";
  layerId: CampusLayerId;
  properties: Record<string, string>;
};

type CampusPolygon = CampusElement & {
  coordinates: number[];
  height: number;
  color: Color;
};

const CAMPUS_POLYGONS: CampusPolygon[] = [
  {
    id: "building-central",
    name: "Edificio central",
    code: "DEMO-B01",
    kind: "building",
    layerId: "buildings",
    properties: { origen: "Dataset demostrativo local" },
    coordinates: [
      -78.442,
      -0.312,
      -78.4412,
      -0.312,
      -78.4412,
      -0.3113,
      -78.442,
      -0.3113,
    ],
    height: 28,
    color: Color.fromCssColorString("#4b8bc4"),
  },
  {
    id: "building-laboratories",
    name: "Laboratorios",
    code: "DEMO-B02",
    kind: "building",
    layerId: "buildings",
    properties: { origen: "Dataset demostrativo local" },
    coordinates: [
      -78.4407,
      -0.313,
      -78.4398,
      -0.313,
      -78.4398,
      -0.3123,
      -78.4407,
      -0.3123,
    ],
    height: 20,
    color: Color.fromCssColorString("#6b78bd"),
  },
  {
    id: "safe-zone-north",
    name: "Zona segura norte",
    code: "DEMO-ZS01",
    kind: "safe-zone",
    layerId: "safe-zones",
    properties: { origen: "Dataset demostrativo local" },
    coordinates: [
      -78.4423,
      -0.3105,
      -78.4409,
      -0.3105,
      -78.4409,
      -0.3097,
      -78.4423,
      -0.3097,
    ],
    height: 0,
    color: Color.fromCssColorString("#36b88b"),
  },
];

const CAMPUS_ROADS: Array<
  CampusElement & {
    coordinates: number[];
  }
> = [
  {
    id: "campus-road-main",
    name: "Vía interna principal",
    code: "DEMO-V01",
    kind: "road",
    layerId: "roads",
    properties: { origen: "Dataset demostrativo local" },
    coordinates: [
      -78.443,
      -0.3137,
      -78.439,
      -0.3137,
    ],
  },
  {
    id: "campus-road-east",
    name: "Acceso este",
    code: "DEMO-V02",
    kind: "road",
    layerId: "roads",
    properties: { origen: "Dataset demostrativo local" },
    coordinates: [
      -78.4394,
      -0.3142,
      -78.4394,
      -0.3094,
    ],
  },
];

export type CampusDemoElements = {
  entityIdsByLayer: Record<CampusLayerId, string[]>;
  elementsById: Map<string, CampusElement>;
};

export function addCampusDemoElements(viewer: Viewer): CampusDemoElements {
  const entityIdsByLayer: Record<CampusLayerId, string[]> = {
    buildings: [],
    roads: [],
    "safe-zones": [],
  };
  const elementsById = new Map<string, CampusElement>();

  CAMPUS_POLYGONS.forEach((element) => {
    const positions = Cartesian3.fromDegreesArray(element.coordinates);
    viewer.entities.add({
      id: element.id,
      name: element.name,
      polygon: {
        hierarchy: new PolygonHierarchy(positions),
        material: element.color.withAlpha(element.kind === "building" ? 0.82 : 0.45),
        height: 0,
        extrudedHeight: element.height,
        outline: true,
        outlineColor: element.color,
        heightReference: HeightReference.CLAMP_TO_GROUND,
      },
      properties: {
        code: element.code,
        kind: element.kind,
        name: element.name,
        ...element.properties,
      },
    });
    entityIdsByLayer[element.layerId].push(element.id);
    elementsById.set(element.id, element);
  });

  CAMPUS_ROADS.forEach((road) => {
    viewer.entities.add({
      id: road.id,
      name: road.name,
      polyline: {
        positions: Cartesian3.fromDegreesArray(road.coordinates),
        width: 5,
        material: Color.fromCssColorString("#d7b56d"),
        clampToGround: true,
      },
      properties: {
        code: road.code,
        kind: road.kind,
        name: road.name,
        ...road.properties,
      },
    });
    entityIdsByLayer[road.layerId].push(road.id);
    elementsById.set(road.id, road);
  });

  return { entityIdsByLayer, elementsById };
}

export function getCampusElementFromPickedEntity(
  entity: Entity | undefined,
  elementsById: ReadonlyMap<string, CampusElement>,
): CampusElement | null {
  if (!entity) {
    return null;
  }
  return elementsById.get(entity.id) ?? null;
}
