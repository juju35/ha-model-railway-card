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

test("unrecognized feedback is neither clear nor closed", () => {
  const entity_id = "sensor.track";
  const hass = { states: { [entity_id]: { state: "fault" } } };
  assert.ok(resolveBlocks(hass, { blocks: [{ entity_id }] })[0].unknown);
  assert.ok(resolveTurnouts(hass, { turnouts: [{ entity_id }] })[0].unknown);
  hass.states[entity_id].state = "OCCUPIED";
  assert.ok(resolveBlocks(hass, { blocks: [{ entity_id }] })[0].occupied);
});

test("the sensors of JMRI say ACTIVE and INACTIVE", () => {
  const entity_id = "sensor.track";
  const block = (state) => resolveBlocks({ states: { [entity_id]: { state } } }, { blocks: [{ entity_id }] })[0];
  assert.deepEqual([block("ACTIVE").occupied, block("ACTIVE").unknown], [true, false]);
  assert.deepEqual([block("INACTIVE").occupied, block("INACTIVE").unknown], [false, false]);
});
