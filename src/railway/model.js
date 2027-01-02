// Data model for ha-model-railway-card: track blocks, turnouts, signals, and JMRI MQTT topics.

const LAYOUTS = new Set(["plan", "blocks", "turnouts"]);

const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);

// « active » and « inactive » are those of the sensors of JMRI.
const OCCUPIED = new Set(["on", "occupied", "active"]);
const CLEAR = new Set(["off", "clear", "free", "inactive"]);
const TURNOUT_STATES = new Set(["on", "thrown", "off", "closed"]);

export function resolveBlocks(hass, config = {}) {
  return rows(config.blocks).map((b, i) => {
    const st = b.entity_id ? hass?.states?.[b.entity_id] : null;
    // An entity that does not answer says nothing of the track: never « clear ».
    const state = String(st?.state ?? "").trim().toLowerCase();
    const unknown = Boolean(b.entity_id) && !OCCUPIED.has(state) && !CLEAR.has(state);
    const occupied = b.entity_id ? OCCUPIED.has(state) : Boolean(b.occupied);
    return {
      id: b.id || b.entity_id || `B${i + 1}`,
      name: b.name || st?.attributes?.friendly_name || `Block ${i + 1}`,
      occupied,
      unknown,
      train: st?.attributes?.train || b.train || "",
      tone: unknown ? "idle" : occupied ? "amber" : "ok",
    };
  });
}

export function resolveTurnouts(hass, config = {}, sent = {}) {
  return rows(config.turnouts).map((t, i) => {
    const id = t.id || t.entity_id || `T${i + 1}`;
    const st = t.entity_id ? hass?.states?.[t.entity_id] : null;
    const waiting = sent[id] && sent[id].from === (st ?? undefined);
    const state = waiting ? sent[id].state : st ? st.state : t.state || "CLOSED";
    const normalized = String(state).trim().toLowerCase();
    const thrown = normalized === "thrown" || normalized === "on";
    const unknown = Boolean(t.entity_id) && !waiting && (!st || !TURNOUT_STATES.has(normalized));
    return {
      id,
      name: t.name || st?.attributes?.friendly_name || `Turnout ${i + 1}`,
      entity: t.entity_id || null,
      // A switch is turned over by Home Assistant itself, unless a topic is given.
      switch: /^(switch|input_boolean)\./.test(t.entity_id || "") && !t.topic && !config.mqtt_prefix,
      topic: t.topic || `${config.mqtt_prefix || "/trains/track/turnout"}/${id}`,
      thrown,
      unknown,
      tone: unknown ? "idle" : thrown ? "amber" : "ok",
    };
  });
}

export function normalizeConfig(config = {}) {
  const layout = LAYOUTS.has(config.layout) ? config.layout : "plan";
  const theme = ["auto", "day", "night"].includes(config.illustration_theme) ? config.illustration_theme : "auto";
  return {
    ...config,
    layout,
    illustration: config.illustration !== false,
    illustration_theme: theme,
    zoom: config.zoom !== false,
    blocks: rows(config.blocks),
    turnouts: rows(config.turnouts),
  };
}
