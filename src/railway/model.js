// Data model for ha-model-railway-card: track blocks, turnouts, signals, and JMRI MQTT topics.

const LAYOUTS = new Set(["plan", "blocks", "turnouts"]);

export function resolveBlocks(hass, config = {}) {
  const list = Array.isArray(config.blocks) ? config.blocks : [];
  return list.map((b, i) => {
    const st = b.entity_id ? hass?.states?.[b.entity_id] : null;
    const occupied = st ? st.state === "on" || st.state === "occupied" : Boolean(b.occupied);
    return {
      id: b.id || b.entity_id || `B${i + 1}`,
      name: b.name || st?.attributes?.friendly_name || `Block ${i + 1}`,
      occupied,
      train: st?.attributes?.train || b.train || "",
      tone: occupied ? "amber" : "ok",
    };
  });
}

export function resolveTurnouts(hass, config = {}, overrides = {}) {
  const list = Array.isArray(config.turnouts) ? config.turnouts : [];
  return list.map((t, i) => {
    const id = t.id || t.entity_id || `T${i + 1}`;
    const st = t.entity_id ? hass?.states?.[t.entity_id] : null;
    const state = overrides[id] ?? (st ? st.state : t.state || "CLOSED");
    const thrown = String(state).toUpperCase() === "THROWN" || state === "on";
    return {
      id,
      name: t.name || st?.attributes?.friendly_name || `Turnout ${i + 1}`,
      topic: t.topic || `${config.mqtt_prefix || "/trains/track/turnout"}/${id}`,
      thrown,
      tone: thrown ? "amber" : "ok",
    };
  });
}

export function normalizeConfig(config = {}) {
  const layout = LAYOUTS.has(config.layout) ? config.layout : "plan";
  const theme = ["auto", "day", "night"].includes(config.illustration_theme) ? config.illustration_theme : "auto";
  return {
    ...config,
    layout,
    mqtt_prefix: config.mqtt_prefix || "/trains/track/turnout",
    illustration: config.illustration !== false,
    illustration_theme: theme,
    zoom: config.zoom !== false,
    blocks: Array.isArray(config.blocks) ? config.blocks : [],
    turnouts: Array.isArray(config.turnouts) ? config.turnouts : [],
  };
}
