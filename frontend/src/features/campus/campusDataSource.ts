import {
  Cartesian3,
  Color,
  HeightReference,
  PolygonHierarchy,
  Viewer,
} from "cesium";

type CampusPolygon = {
  id: string;
  name: string;
  kind: "building" | "safe-zone";
  coordinates: number[];
  height: number;
  color: Color;
};

const CAMPUS_POLYGONS: CampusPolygon[] = [
  {
    id: "building-central",
    name: "Edificio central",
    kind: "building",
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
    kind: "building",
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
    kind: "safe-zone",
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

const CAMPUS_ROADS = [
  {
    id: "campus-road-main",
    name: "Vía interna principal",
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
    coordinates: [
      -78.4394,
      -0.3142,
      -78.4394,
      -0.3094,
    ],
  },
];

export function addCampusDemoElements(viewer: Viewer) {
  CAMPUS_POLYGONS.forEach((element) => {
    const positions = Cartesian3.fromDegreesArray(element.coordinates);
    const entity = viewer.entities.add({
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
        kind: element.kind,
        name: element.name,
        source: "dataset-demostrativo-local",
      },
    });

    entity.description = `${element.name} · ${element.kind}`;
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
        kind: "physical-road",
        name: road.name,
        source: "dataset-demostrativo-local",
      },
    });
  });
}
