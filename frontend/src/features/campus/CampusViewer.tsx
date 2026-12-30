import { useEffect, useRef, useState } from "react";
import type { Viewer } from "cesium";
import { detectWebGlSupport } from "./cesiumConfig";
import type { WebGlSupport } from "./cesiumConfig";
import { CampusStatus } from "./CampusStatus";
import { CesiumViewerAdapter } from "./CesiumViewerAdapter";
import type { CampusElement } from "./campusDataSource";
import type { CampusLayerState } from "./campusLayerState";

type CampusViewerProps = {
  onReady: (support: WebGlSupport) => void;
  onSelect: (element: CampusElement | null) => void;
  layerState: CampusLayerState;
};

export function CampusViewer({
  onReady,
  onSelect,
  layerState,
}: CampusViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const adapterRef = useRef(new CesiumViewerAdapter());
  const [support, setSupport] = useState<WebGlSupport | null>(null);
  const [initializationError, setInitializationError] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const detectedSupport = detectWebGlSupport();
    setSupport(detectedSupport);
    onReady(detectedSupport);

    if (!detectedSupport.supported || !containerRef.current) {
      return;
    }

    try {
      const viewer = adapterRef.current.mount(containerRef.current, onSelect);
      viewerRef.current = viewer;
      setInitializationError(null);

      return () => {
        viewerRef.current = null;
        adapterRef.current.destroy();
      };
    } catch (error) {
      adapterRef.current.destroy();
      const message = error instanceof Error ? error.message : String(error);
      setInitializationError(message);
    }
  }, [onReady, onSelect]);

  useEffect(() => {
    adapterRef.current.setLayerVisibility(layerState);
  }, [layerState]);

  return (
    <div className="viewer-shell">
      <section
        className="cesium-viewer"
        ref={containerRef}
        aria-label="Visor 3D del campus"
      />
      <CampusStatus
        support={support}
        initializationError={initializationError}
      />
    </div>
  );
}
