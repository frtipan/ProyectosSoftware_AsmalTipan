export type GeoJsonGeometry =
  | { type: "Point"; coordinates: number[] }
  | { type: "MultiPoint" | "LineString"; coordinates: number[][] }
  | { type: "MultiLineString" | "Polygon"; coordinates: number[][][] }
  | { type: "MultiPolygon"; coordinates: number[][][][] }
  | { type: "GeometryCollection"; geometries: GeoJsonGeometry[] };

export type GeoJsonFeature<TProperties extends Record<string, unknown>> = {
  type: "Feature";
  id?: string | number;
  geometry: GeoJsonGeometry | null;
  properties: TProperties | null;
};

export type GeoJsonFeatureCollection<
  TProperties extends Record<string, unknown>,
> = {
  type: "FeatureCollection";
  features: GeoJsonFeature<TProperties>[];
};

export type ApiProblemDetails = {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
};

export class ApiError extends Error {
  readonly status: number;
  readonly problem?: ApiProblemDetails;

  constructor(status: number, message: string, problem?: ApiProblemDetails) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.problem = problem;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProblemDetails(value: unknown): value is ApiProblemDetails {
  return (
    isRecord(value) &&
    (value.type === undefined || typeof value.type === "string") &&
    (value.title === undefined || typeof value.title === "string") &&
    (value.status === undefined || typeof value.status === "number") &&
    (value.detail === undefined || typeof value.detail === "string") &&
    (value.instance === undefined || typeof value.instance === "string")
  );
}

function isPosition(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.length >= 2 &&
    value.every(
      (coordinate) =>
        typeof coordinate === "number" && Number.isFinite(coordinate),
    )
  );
}

function isCoordinateArray(value: unknown, depth: number): boolean {
  if (!Array.isArray(value)) {
    return false;
  }
  if (depth === 1) {
    return isPosition(value);
  }
  return value.every((item) => isCoordinateArray(item, depth - 1));
}

function isGeoJsonGeometry(value: unknown): value is GeoJsonGeometry {
  if (!isRecord(value) || typeof value.type !== "string") {
    return false;
  }
  if (value.type === "GeometryCollection") {
    return (
      Array.isArray(value.geometries) &&
      value.geometries.every(isGeoJsonGeometry)
    );
  }

  const coordinateDepth: Record<string, number> = {
    Point: 1,
    MultiPoint: 2,
    LineString: 2,
    MultiLineString: 3,
    Polygon: 3,
    MultiPolygon: 4,
  };
  const depth = coordinateDepth[value.type];
  return depth !== undefined && isCoordinateArray(value.coordinates, depth);
}

function isGeoJsonFeatureCollection(
  value: unknown,
): value is GeoJsonFeatureCollection<Record<string, unknown>> {
  if (!isRecord(value) || value.type !== "FeatureCollection") {
    return false;
  }

  return (
    Array.isArray(value.features) &&
    value.features.every(
      (feature) =>
        isRecord(feature) &&
        feature.type === "Feature" &&
        (feature.geometry === null || isGeoJsonGeometry(feature.geometry)) &&
        (feature.properties === null || isRecord(feature.properties)) &&
        (feature.id === undefined ||
          typeof feature.id === "string" ||
          typeof feature.id === "number"),
    )
  );
}

export async function fetchGeoJson(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<GeoJsonFeatureCollection<Record<string, unknown>>> {
  const headers = new Headers(init?.headers);
  headers.set("Accept", "application/geo+json, application/json");
  const response = await fetch(input, { ...init, headers });

  if (!response.ok) {
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/problem+json")) {
      const body: unknown = await response.json();
      if (!isProblemDetails(body)) {
        throw new ApiError(
          response.status,
          "La API devolvio un error mal formado.",
        );
      }
      throw new ApiError(
        response.status,
        body.detail ||
          body.title ||
          response.statusText ||
          "La solicitud a la API fallo.",
        body,
      );
    }

    const detail = await response.text();
    throw new ApiError(
      response.status,
      detail || response.statusText || "La solicitud a la API fallo.",
    );
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (
    !contentType.includes("application/geo+json") &&
    !contentType.includes("application/json")
  ) {
    throw new ApiError(
      response.status,
      `Se esperaba GeoJSON y la API respondio ${contentType || "sin Content-Type"}.`,
    );
  }

  const body: unknown = await response.json();
  if (!isGeoJsonFeatureCollection(body)) {
    throw new ApiError(
      response.status,
      "La API no devolvio un GeoJSON FeatureCollection valido.",
    );
  }

  return body;
}
