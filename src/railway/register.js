import { pickerDefine } from "../card-picker.js";
import { ModelRailwayCard } from "./card.js";
import { ModelRailwayMiniCard } from "./mini.js";
import { ModelRailwayCardEditor } from "./editor.js";

if (!customElements.get("model-railway-card-editor")) {
  customElements.define("model-railway-card-editor", ModelRailwayCardEditor);
}
pickerDefine("model-railway-card", ModelRailwayCard, "Model Railway", "Show occupied sections on a track plan and control points and signals through JMRI over MQTT.");
pickerDefine("model-railway-mini-card", ModelRailwayMiniCard, "Model Railway (Mini)", "Compact model railway header with expandable track plan.", false);
