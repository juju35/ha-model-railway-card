import { MR_ICONS, railwayScene, svgPath, zoomButton } from "./scene.js";
import { MR_CSS } from "./styles.js";
import { normalizeConfig, resolveBlocks, resolveTurnouts } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const mrWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

export const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class ModelRailwayCard extends HTMLElement {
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

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `mr${++uidSeq}`;
    this._content = null;
    this._hassSig = null;
    this._overrides = {};
    this.open = false;
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._content = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = [...(this._config.blocks || []) ,...(this._config.turnouts || [])].map((x) => x.entity_id).filter(Boolean);
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode), ...ids.map((id) => hass?.states?.[id])];
    if (this._hassSig && sig.length === this._hassSig.length && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    this._render();
  }

  disconnectedCallback() {
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${MR_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => {
        const zoom = ev.target.closest(".zoom");
        if (zoom) {
          ev.stopPropagation();
          this.open = !this.open;
          this._render();
          if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
          return;
        }
        const btn = ev.target.closest("button[data-turnout]");
        if (btn) {
          const id = btn.dataset.turnout;
          const next = btn.dataset.next;
          this._overrides[id] = next;
          this._hass?.callService?.("mqtt", "publish", { topic: btn.dataset.topic, payload: next });
          this._render();
        }
      });
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _t(key) {
    return mrWords(this._hass)[key] ?? STRINGS.en[key] ?? key;
  }

  _planBody(blocks, turnouts) {
    const segs = blocks
      .map((b, i) => {
        const x = 14 + i * 95;
        return `<line x1="${x}" y1="32" x2="${x + 78}" y2="32" stroke="${b.occupied ? "#d97706" : "#0f766e"}" stroke-width="6" stroke-linecap="round"/>
          <text x="${x + 39}" y="52" text-anchor="middle" font-size="10" fill="currentColor">${esc(b.id)}</text>`;
      })
      .join("");
    const planTile = `<div class="tile"><svg class="schematic" viewBox="0 0 320 64">${segs || `<line x1="16" y1="32" x2="304" y2="32" stroke="#0f766e" stroke-width="5" stroke-linecap="round"/>`}</svg></div>`;
    const tList = turnouts
      .map((t) => {
        const next = t.thrown ? "CLOSED" : "THROWN";
        const label = t.thrown ? this._t("thrown") : this._t("closed");
        return `<div class="tile tone-${t.tone}">
          <div class="kv"><strong>${esc(t.name)}</strong><button type="button" data-turnout="${esc(t.id)}" data-topic="${esc(t.topic)}" data-next="${next}">${esc(label)}</button></div>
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
          <div class="kv"><strong>${esc(b.name)}</strong><span class="sbadge">${esc(b.occupied ? this._t("occupied") : this._t("clear"))}</span></div>
          ${b.train ? `<div class="kv" style="margin-top:3px"><span>${esc(b.train)}</span></div>` : ""}
        </div>`,
      )
      .join("")}</div>`;
  }

  _turnoutsBody(turnouts) {
    if (!turnouts.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="grid">${turnouts
      .map((t) => {
        const next = t.thrown ? "CLOSED" : "THROWN";
        return `<div class="tile tone-${t.tone}">
          <div class="kv"><strong>${esc(t.name)}</strong><span class="sbadge">${esc(t.thrown ? this._t("thrown") : this._t("closed"))}</span></div>
          <div class="kv" style="margin-top:6px"><button type="button" data-turnout="${esc(t.id)}" data-topic="${esc(t.topic)}" data-next="${next}">${esc(this._t("toggle"))}</button></div>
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
    const turnouts = resolveTurnouts(hass, cfg, this._overrides);
    const occ = blocks.filter((b) => b.occupied).length;
    const tone = occ > 0 ? "amber" : "ok";

    const title = cfg.title || this._t("card_title");
    const sub = `${occ}/${blocks.length} ${this._t("occupied_short")} · ${turnouts.length} ${this._t("turnouts_short")}`;
    const pillTxt = occ > 0 ? `${occ} ${this._t("occupied")}` : this._t("clear");

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}">
      ${cfg.illustration ? `${railwayScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(MR_ICONS.train)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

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

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), `${header}${body}`);
  }
}
