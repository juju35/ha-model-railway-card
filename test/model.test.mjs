import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { resolveBlocks, resolveTurnouts, normalizeConfig } = mod;

test("resolves block occupancy and turnout states", () => {
  const hass = {
    states: {
      "binary_sensor.b1": { state: "on", attributes: { friendly_name: "Viaduct", train: "ICE 3" } },
      "switch.lt1": { state: "THROWN", attributes: {} },
    },
  };
  const blocks = resolveBlocks(hass, { blocks: [{ id: "B1", entity_id: "binary_sensor.b1" }] });
  assert.equal(blocks[0].occupied, true);
  assert.equal(blocks[0].train, "ICE 3");

  const turnouts = resolveTurnouts(hass, { mqtt_prefix: "/jmri", turnouts: [{ id: "LT1", entity_id: "switch.lt1" }] });
  assert.equal(turnouts[0].thrown, true);
  assert.equal(turnouts[0].topic, "/jmri/LT1");
  assert.equal(normalizeConfig({ layout: "bad" }).layout, "plan");
});
