export type WebGlSupport = {
  supported: boolean;
  reason?: string;
};

export function detectWebGlSupport(): WebGlSupport {
  const canvas = document.createElement("canvas");
  const webgl =
    canvas.getContext("webgl2") ??
    canvas.getContext("webgl") ??
    canvas.getContext("experimental-webgl");

  if (!webgl) {
    return {
      supported: false,
      reason: "Este navegador no habilitó WebGL/WebGL2 para el visor 3D.",
    };
  }

  return { supported: true };
}
