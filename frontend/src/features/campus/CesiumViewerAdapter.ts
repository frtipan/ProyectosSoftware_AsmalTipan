import {
  Cartesian3,
  Color,
  Entity,
  ScreenSpaceEventHandler,
  ScreenSpaceEventType,
  Viewer,
} from "cesium";
import type { Cartesian2 } from "cesium";
import type { CampusElement, CampusLayerId } from "./campusDataSource";
import {
  CAMPUS_LAYER_IDS,
  addCampusDemoElements,
  getCampusElementFromPickedEntity,
} from "./campusDataSource";
import type { CampusLayerState } from "./campusLayerState";
import { DEFAULT_CAMPUS_LAYER_STATE } from "./campusLayerState";

export class CesiumViewerAdapter {
  private viewer: Viewer | null = null;
  private clickHandler: ScreenSpaceEventHandler | null = null;
  private entityIdsByLayer: Record<CampusLayerId, string[]> = {
    buildings: [],
    roads: [],
    "safe-zones": [],
  };
  private elementsById = new Map<string, CampusElement>();

  mount(
    container: HTMLElement,
    onSelect: (element: CampusElement | null) => void,
  ): Viewer {
    if (this.viewer) {
      return this.viewer;
    }

    const viewer = new Viewer(container, {
      animation: false,
      baseLayer: false,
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
    this.viewer = viewer;

    viewer.scene.backgroundColor = Color.fromCssColorString("#07111f");
    viewer.camera.setView({
      destination: Cartesian3.fromDegrees(-78.441, -0.313, 1800),
    });

    const campusElements = addCampusDemoElements(viewer);
    this.entityIdsByLayer = campusElements.entityIdsByLayer;
    this.elementsById = campusElements.elementsById;
    this.setLayerVisibility(DEFAULT_CAMPUS_LAYER_STATE);

    const clickHandler = new ScreenSpaceEventHandler(viewer.scene.canvas);
    this.clickHandler = clickHandler;
    clickHandler.setInputAction(
      (movement: { position: Cartesian2 }) => {
        const pickedObject = viewer.scene.pick(movement.position);
        const pickedId =
          pickedObject && "id" in pickedObject ? pickedObject.id : undefined;
        const entity =
          pickedId instanceof Entity
            ? pickedId
            : typeof pickedId === "string"
              ? viewer.entities.getById(pickedId)
              : undefined;
        onSelect(getCampusElementFromPickedEntity(entity, this.elementsById));
      },
      ScreenSpaceEventType.LEFT_CLICK,
    );

    return viewer;
  }

  setLayerVisibility(layerState: CampusLayerState) {
    if (!this.viewer) {
      return;
    }

    CAMPUS_LAYER_IDS.forEach((layerId) => {
      this.entityIdsByLayer[layerId].forEach((entityId) => {
        const entity = this.viewer?.entities.getById(entityId);
        if (entity) {
          entity.show = layerState[layerId];
        }
      });
    });
  }

  destroy() {
    this.clickHandler?.destroy();
    this.clickHandler = null;
    if (this.viewer && !this.viewer.isDestroyed()) {
      this.viewer.destroy();
    }
    this.viewer = null;
    this.entityIdsByLayer = { buildings: [], roads: [], "safe-zones": [] };
    this.elementsById.clear();
  }
}
