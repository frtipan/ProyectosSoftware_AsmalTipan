import assert from "node:assert/strict";
import { test } from "node:test";
import { detectWebGlSupport } from "../../src/features/campus/cesiumConfig.ts";

function withCanvasContexts(
  contexts: Record<string, unknown>,
  run: () => void,
) {
  const originalDocument = Object.getOwnPropertyDescriptor(
    globalThis,
    "document",
  );
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      createElement: () => ({
        getContext: (name: string) => contexts[name] ?? null,
      }),
    },
  });

  try {
    run();
  } finally {
    if (originalDocument) {
      Object.defineProperty(globalThis, "document", originalDocument);
    } else {
      Reflect.deleteProperty(globalThis, "document");
    }
  }
}

test("detectWebGlSupport reports when WebGL is unavailable", () => {
  withCanvasContexts({}, () => {
    const result = detectWebGlSupport();

    assert.equal(result.supported, false);
    assert.match(result.reason ?? "", /WebGL\/WebGL2/);
  });
});

test("detectWebGlSupport accepts WebGL2", () => {
  withCanvasContexts({ webgl2: {} }, () => {
    assert.deepEqual(detectWebGlSupport(), { supported: true });
  });
});
