import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CAMPUS_LAYERS,
  DEFAULT_CAMPUS_LAYER_STATE,
  toggleCampusLayer,
} from "../../src/features/campus/campusLayerState.ts";

test("campus catalog defines each layer managed by visibility state", () => {
  assert.deepEqual(
    CAMPUS_LAYERS.map((layer) => layer.id),
    ["buildings", "roads", "safe-zones"],
  );
  assert.deepEqual(
    CAMPUS_LAYERS.map((layer) => layer.id).sort(),
    Object.keys(DEFAULT_CAMPUS_LAYER_STATE).sort(),
  );
});

test("toggleCampusLayer changes only the selected layer", () => {
  const next = toggleCampusLayer(DEFAULT_CAMPUS_LAYER_STATE, "roads");

  assert.equal(next.roads, false);
  assert.equal(next.buildings, true);
  assert.equal(next["safe-zones"], true);
  assert.equal(DEFAULT_CAMPUS_LAYER_STATE.roads, true);
});

test("toggleCampusLayer can independently restore a hidden layer", () => {
  const hiddenRoads = toggleCampusLayer(
    DEFAULT_CAMPUS_LAYER_STATE,
    "roads",
  );
  const restoredRoads = toggleCampusLayer(hiddenRoads, "roads");

  assert.deepEqual(restoredRoads, DEFAULT_CAMPUS_LAYER_STATE);
});
