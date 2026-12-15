import { Cartesian3, Color, Viewer } from "cesium";
import { addCampusDemoElements } from "./campusDataSource";

export class CesiumViewerAdapter {
  private viewer: Viewer | null = null;

  mount(container: HTMLElement): Viewer {
    if (this.viewer) {
      return this.viewer;
    }

    const viewer = new Viewer(container, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: false,
      sceneModePicker: false,
      selectionIndicator: false,
      timeline: false,
      navigationHelpButton: false,
      shouldAnimate: false,
    });

    viewer.scene.backgroundColor = Color.fromCssColorString("#07111f");
    viewer.camera.setView({
      destination: Cartesian3.fromDegrees(-78.441, -0.313, 1800),
    });
    addCampusDemoElements(viewer);
    this.viewer = viewer;
    return viewer;
  }

  destroy() {
    if (this.viewer && !this.viewer.isDestroyed()) {
      this.viewer.destroy();
    }
    this.viewer = null;
  }
}
