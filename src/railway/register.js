import { pickerDefine } from "../card-picker.js";
import { ModelRailwayCard } from "./card.js";
import { ModelRailwayCardEditor } from "./editor.js";
import { ModelRailwayMiniCard } from "./mini.js";

const MODEL_RAILWAY_CARD_VERSION = "__VERSION__";

pickerDefine("model-railway-card-editor", ModelRailwayCardEditor);
for (const [type, Card] of [
  ["model-railway-card", ModelRailwayCard],
  ["model-railway-mini-card", ModelRailwayMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: MODEL_RAILWAY_CARD_VERSION,
    name: type === "model-railway-card" ? "Model Railway" : "Model Railway Mini",
    preview: true,
    description: "Show occupied sections on a track plan and control points and signals through JMRI over MQTT",
    documentationURL: "https://github.com/juju35/ha-model-railway-card",
  });
}

console.info(`%c HA-MODEL-RAILWAY-CARD %c v${MODEL_RAILWAY_CARD_VERSION} `, "background:#0f766e;color:#fff;font-weight:700", "");
