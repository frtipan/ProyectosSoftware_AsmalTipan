import { useEffect, useRef } from "react";
import { Viewer } from "cesium";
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

  useEffect(() => {
    const support = detectWebGlSupport();
    onReady(support);

    if (!support.supported || !containerRef.current) {
      return;
    }

    const viewer = adapterRef.current.mount(containerRef.current, onSelect);
    viewerRef.current = viewer;

    return () => {
      viewerRef.current = null;
      adapterRef.current.destroy();
    };
  }, [onReady, onSelect]);

  useEffect(() => {
    adapterRef.current.setLayerVisibility(layerState);
  }, [layerState]);

  return (
    <div className="viewer-shell">
      <div className="cesium-viewer" ref={containerRef} aria-label="Visor 3D del campus" />
      <CampusStatus />
    </div>
  );
}
