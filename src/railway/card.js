import { CardBase, esc } from "./base.js";
import { MR_ICONS, railwayScene, svgPath, zoomButton } from "./scene.js";
import { MR_CSS } from "./styles.js";
import { normalizeConfig, resolveBlocks, resolveTurnouts } from "./model.js";

export class ModelRailwayCard extends CardBase {
  static prefix = "mr";
  static css = MR_CSS;

  static getStubConfig() {
    return {
      layout: "plan",
      blocks: [
        { id: "B1", name: "Main North", occupied: true, train: "BR 218" },
        { id: "B2", name: "Station Loop", occupied: false },
      ],
      turnouts: [
        { id: "LT1", name: "North Point", state: "CLOSED" },
        { id: "LT2", name: "Siding Point", state: "THROWN" },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("model-railway-card-editor");
  }

  _normalize(config) {
    return normalizeConfig(config);
  }

  _configured() {
    this._sent = {};
  }

  _watched() {
    return [...this._config.blocks, ...this._config.turnouts].map((x) => x.entity_id).filter(Boolean);
  }

  // The order sent is shown until the turnout answers, or for 5 s: what its sensor says always wins.
  _act(target) {
    const { turnout, next } = target.closest("[data-turnout]")?.dataset ?? {};
    const t = this._turnouts.find((x) => x.id === turnout);
    if (!t || !this._hass) return;
    if (t.switch) this._hass.callService("homeassistant", next === "THROWN" ? "turn_on" : "turn_off", {}, { entity_id: t.entity });
    else this._hass.callService("mqtt", "publish", { topic: t.topic, payload: next });
    const sent = { state: next, from: this._hass.states?.[t.entity] };
    this._sent[t.id] = sent;
    if (t.entity) {
      setTimeout(() => {
        if (this._sent[t.id] !== sent) return;
        delete this._sent[t.id];
        this._render();
      }, 5000);
    }
    this._render();
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  // The word of Home Assistant for an entity that does not answer.
  _silent() {
    return this._hass?.localize?.("state.default.unavailable") || "—";
  }

  // A turnout whose position is not known is sent to either side; a switch that is not there cannot be.
  _orders(t, label) {
    const button = (next, text) => `<button type="button" data-turnout="${esc(t.id)}" data-next="${next}">${esc(text)}</button>`;
    if (!t.unknown) return button(t.thrown ? "CLOSED" : "THROWN", label);
    if (t.switch) return `<span class="sbadge">${esc(this._silent())}</span>`;
    return `<span class="btn-row">${button("CLOSED", this._t("closed"))}${button("THROWN", this._t("thrown"))}</span>`;
  }

  _planBody(blocks, turnouts) {
    const segs = blocks
      .map((b, i) => {
        const x = 14 + i * 95;
        return `<line x1="${x}" y1="32" x2="${x + 78}" y2="32" stroke="${b.unknown ? "#8a939c" : b.occupied ? "#d97706" : "#0f766e"}" stroke-width="6" stroke-linecap="round"/>
          <text x="${x + 39}" y="52" text-anchor="middle" font-size="10" fill="currentColor">${esc(b.name.length > 16 ? `${b.name.slice(0, 15)}…` : b.name)}</text>`;
      })
      .join("");
    const planTile = `<div class="tile"><svg class="schematic" viewBox="0 0 ${Math.max(320, 23 + blocks.length * 95)} 64">${segs || `<line x1="16" y1="32" x2="304" y2="32" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>`}</svg></div>`;
    const tList = turnouts
      .map((t) => {
        const label = t.thrown ? this._t("thrown") : this._t("closed");
        return `<div class="tile tone-${t.tone}">
          <div class="kv"><strong>${esc(t.name)}</strong>${this._orders(t, label)}</div>
        </div>`;
      })
      .join("");
    return `<div class="list">${planTile}${tList}</div>`;
  }

  _blocksBody(blocks) {
    if (!blocks.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="list">${blocks
      .map(
        (b) => `<div class="tile tone-${b.tone}">
          <div class="kv"><strong>${esc(b.name)}</strong><span class="sbadge">${esc(b.unknown ? this._silent() : b.occupied ? this._t("occupied") : this._t("clear"))}</span></div>
          ${b.train ? `<div class="kv" style="margin-top:3px"><span>${esc(b.train)}</span></div>` : ""}
        </div>`,
      )
      .join("")}</div>`;
  }

  _turnoutsBody(turnouts) {
    if (!turnouts.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="grid">${turnouts
      .map((t) => {
        return `<div class="tile tone-${t.tone}">
          <div class="kv"><strong>${esc(t.name)}</strong><span class="sbadge">${esc(t.unknown ? this._silent() : t.thrown ? this._t("thrown") : this._t("closed"))}</span></div>
          <div class="kv" style="margin-top:6px">${this._orders(t, this._t("toggle"))}</div>
        </div>`;
      })
      .join("")}</div>`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const blocks = resolveBlocks(hass, cfg);
    const turnouts = resolveTurnouts(hass, cfg, this._sent);
    this._turnouts = turnouts;
    const occ = blocks.filter((b) => b.occupied).length;
    const silent = blocks.some((b) => b.unknown);
    const tone = occ > 0 ? "amber" : silent ? "idle" : "ok";

    const title = cfg.title || this._t("card_title");
    const sub = `${occ}/${blocks.length} ${this._t("occupied_short")} · ${turnouts.length} ${this._t("turnouts_short")}`;
    const pillTxt = occ > 0 ? `${occ} ${this._t("occupied")}` : silent ? this._silent() : this._t("clear");

    const look = `banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}`;
    const art = cfg.illustration ? `${railwayScene({ night, uid: this._uid, occupied: occ > 0, thrown: turnouts.slice(0, 3).map((x) => (x.unknown ? null : x.thrown)) })}<div class="scrim"></div>` : "";
    const head = `<div class="head">
        <div class="badge">${svgPath(MR_ICONS.train)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}`;

    let body = "";
    if (!this.mini || this.open) {
      const inner =
        cfg.layout === "blocks"
          ? this._blocksBody(blocks)
          : cfg.layout === "turnouts"
            ? this._turnoutsBody(turnouts)
            : this._planBody(blocks, turnouts);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), { look, art, head, body });
    // The train follows the clock of the page: a turnout thrown redraws the scene, and the train goes on from where it was.
    for (const train of this.shadowRoot.querySelectorAll(".train")) for (const run of train.getAnimations()) if (run.startTime !== 0) run.startTime = 0;
  }
}
