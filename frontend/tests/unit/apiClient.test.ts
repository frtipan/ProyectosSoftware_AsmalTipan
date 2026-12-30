import assert from "node:assert/strict";
import { test } from "node:test";
import { ApiError, fetchGeoJson } from "../../src/services/apiClient.ts";

async function withFetch(
  implementation: typeof fetch,
  run: () => Promise<void>,
) {
  const originalFetch = Object.getOwnPropertyDescriptor(globalThis, "fetch");
  Object.defineProperty(globalThis, "fetch", {
    configurable: true,
    value: implementation,
  });

  try {
    await run();
  } finally {
    if (originalFetch) {
      Object.defineProperty(globalThis, "fetch", originalFetch);
    } else {
      Reflect.deleteProperty(globalThis, "fetch");
    }
  }
}

test("fetchGeoJson returns a valid FeatureCollection", async () => {
  const collection = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: { type: "Point", coordinates: [-78.44, -0.31] },
        properties: { name: "Edificio de prueba" },
      },
    ],
  };

  await withFetch(
    async (_input, init) => {
      assert.equal(
        new Headers(init?.headers).get("Accept"),
        "application/geo+json, application/json",
      );
      return new Response(JSON.stringify(collection), {
        headers: { "Content-Type": "application/geo+json" },
      });
    },
    async () => {
      const result = await fetchGeoJson("/api/v1/campus/elements");
      assert.equal(result.features.length, 1);
      assert.equal(result.features[0].properties?.name, "Edificio de prueba");
    },
  );
});

test("fetchGeoJson surfaces structured API errors", async () => {
  await withFetch(
    async () =>
      new Response(
        JSON.stringify({
          type: "about:blank",
          title: "Unavailable",
          status: 503,
          detail: "GeoServer no disponible.",
        }),
        {
          status: 503,
          headers: { "Content-Type": "application/problem+json" },
        },
      ),
    async () => {
      await assert.rejects(
        fetchGeoJson("/api/v1/campus/elements"),
        (error) =>
          error instanceof ApiError &&
          error.status === 503 &&
          error.message === "GeoServer no disponible.",
      );
    },
  );
});

test("fetchGeoJson surfaces unstructured HTTP error responses", async () => {
  await withFetch(
    async () =>
      new Response("Servicio temporalmente fuera de linea.", {
        status: 502,
        headers: { "Content-Type": "text/plain" },
      }),
    async () => {
      await assert.rejects(
        fetchGeoJson("/api/v1/campus/elements"),
        (error) =>
          error instanceof ApiError &&
          error.status === 502 &&
          error.message === "Servicio temporalmente fuera de linea.",
      );
    },
  );
});

test("fetchGeoJson rejects an invalid success payload", async () => {
  await withFetch(
    async () => {
      const body = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: { type: "Point" },
            properties: {},
          },
        ],
      };
      return new Response(JSON.stringify(body), {
        headers: { "Content-Type": "application/json" },
      });
    },
    async () => {
      await assert.rejects(
        fetchGeoJson("/api/v1/campus/elements"),
        (error) =>
          error instanceof ApiError &&
          error.status === 200 &&
          error.message.includes("FeatureCollection"),
      );
    },
  );
});
