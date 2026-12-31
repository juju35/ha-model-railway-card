import { ModelRailwayCard } from "./card.js";

export class ModelRailwayMiniCard extends ModelRailwayCard {
  constructor() {
    super();
    this.mini = true;
    this.open = false;
  }
}
