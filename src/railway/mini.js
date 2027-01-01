import { ModelRailwayCard } from "./card.js";

export class ModelRailwayMiniCard extends ModelRailwayCard {
  mini = true;

  static getConfigElement() {
    const editor = ModelRailwayCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
