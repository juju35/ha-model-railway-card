// Small drawing kit of the header's scene: shapes, trees, clouds, grounds, and the night.
let seed = 1;
export const srand = (value) => {
  seed = value;
};
// A colour by night: the sky, the wall and the distance (`back`) go deep blue, the objects are only dimmed.
const nightColour = (hex, back) => {
  const rgb = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  const light = (rgb[0] + rgb[1] + rgb[2]) / 3;
  const sky = rgb[2] - rgb[0] > 22 && light > 172;
  const [keep, to, mix] = back || sky ? [0.3, [22, 36, 70], 0.42] : [light > 205 ? 0.62 : 0.7, [26, 36, 62], 0.13];
  return `#${rgb.map((v, i) => Math.round(v * keep * (1 - mix) + to[i] * mix).toString(16).padStart(2, "0")).join("")}`;
};
const tone = (svg, night, back) => (night ? svg.replace(/#[0-9a-f]{6}\b/gi, (hex) => nightColour(hex, back)) : svg);
const rnd = (a = 0, b = 1) => {
  seed = (seed * 16807) % 2147483647;
  return a + (b - a) * (seed / 2147483647);
};
export const shape = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const line = (d, stroke, w = 1, extra = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const rect = (x, y, w, h, fill, rx = 0, extra = "") => `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" fill="${fill}"${rx ? ` rx="${rx}"` : ""} ${extra}/>`;
export const disc = (x, y, r, fill, extra = "") => `<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="${fill}" ${extra}/>`;
const oval = (x, y, rx, ry, fill, extra = "") => `<ellipse cx="${round(x)}" cy="${round(y)}" rx="${round(rx)}" ry="${round(ry)}" fill="${fill}" ${extra}/>`;
export const place = (x, y, body, s = 1, rot = 0) => `<g transform="translate(${round(x)} ${round(y)})${s !== 1 ? ` scale(${s})` : ""}${rot ? ` rotate(${rot})` : ""}">${body}</g>`;
export const round = (v) => +v.toFixed(1);
const shadow = (x, y, rx, o = 0.22) => oval(x, y, rx, 1.7, "#1b2430", `opacity="${o}"`);
export const times = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join("");
const blob = (x, y, r, c, k = 9) => {
  const p = Array.from({ length: k }, (_, i) => { const a = (i / k) * 6.283; const q = r * rnd(0.86, 1.08); return [x +
    Math.cos(a) * q, y + Math.sin(a) * q * 0.84]; });
  return shape(`M${p.map((a, i) => { const b = p[(i + 1) % k]; const m = [(a[0] + b[0]) / 2 + (a[0] + b[0] - 2 * x) * 0.16, (a[1] + b[1]) / 2 + (a[1] + b[1] - 2 * y) * 0.16]; return `${i ? "" : `${round(a[0])} ${round(a[1])}`}Q${round(m[0])} ${round(m[1])} ${round(b[0])} ${round(b[1])}`; }).join("")}Z`, c);
};
const leaves = (x, y, r, [d, m, l, hl]) =>
  blob(x, y + r * 0.1, r, d, 11) + blob(x - r * 0.38, y + r * 0.1, r * 0.6, m) + blob(x + r * 0.36, y - r * 0.05, r * 0.58, m) +
    blob(x - r * 0.12, y - r * 0.38, r * 0.56, l) +
  times(Math.round(r * 1.3), () => { const a = rnd(0, 6.28), q = rnd(0, 0.84) * r; const X = x + Math.cos(a) * q, Y = y +
    Math.sin(a) * q * 0.8; return shape(`M${round(X)} ${round(Y)}q1.1-1.3 2.2 0q-1.1 1.1-2.2 0`, Y < y ? hl : m); });
const GREEN = ["#3c6b35", "#4f8741", "#6da352", "#93c26c"];
export const AUTUMN = ["#9a5a22", "#c27a2c", "#dc9a3c", "#f0bd62"];
export const tree = (x, base, h, pal = GREEN) => {
  const r = h * 0.33, top = base - h + r, w = h * 0.055;
  return shadow(x, base, r * 0.8) + shape(`M${round(x - w * 1.5)} ${base}Q${round(x - w * 0.6)} ${round(base - h * 0.15)} ${round(x - w * 0.7)} ${round(top)}H${round(x + w * 0.7)}Q${round(x + w * 0.5)} ${round(base - h * 0.15)} ${round(x + w * 1.6)} ${base}Z`, "#7a5638") +
    line(`M${x} ${round(base - h * 0.3)}L${round(x - r * 0.6)} ${round(top + r * 0.2)}M${x} ${round(base - h * 0.34)}L${round(x + r * 0.6)} ${round(top + r * 0.05)}`, "#7a5638", w * 0.7) +
      line(`M${round(x - w * 0.3)} ${round(base - 2)}V${round(top + r)}`, "#9b7450", w * 0.35) +
    leaves(x - r * 0.55, top + r * 0.25, r * 0.66, pal) + leaves(x + r * 0.58, top + r * 0.16, r * 0.66, pal) +
      leaves(x, top - r * 0.12, r * 0.85, pal);
};
export const fir = (x, base, h, [d, m, l] = ["#2f5a41", "#3f7452", "#5d9468"]) => {
  const k = Math.max(4, Math.round(h / 8)), w = h * 0.27;
  return rect(x - h * 0.03, base - h * 0.12, h * 0.06, h * 0.12, "#6b4a30") + times(k, (j) => {
    const i = k - 1 - j, t = i / k, y = base - h + h * 0.9 * ((i + 1) / k), hw = w * (0.28 + 0.72 * ((i + 1) / k)), y0 = base - h +
      h * 0.9 * t - (i ? h * 0.03 : 0);
    const s = 5, zig = Array.from({ length: s }, (_, q) => `L${round(x + hw - (2 * hw * (q + 0.5)) / s)} ${round(y - h * 0.035)}L${round(x + hw - (2 * hw * (q + 1)) / s)} ${round(y + (q === s - 1 ? -1 : 0.8))}`).join("");
    return shape(`M${x} ${round(y0)}L${round(x + hw)} ${round(y - 1)}${zig}Z`, j % 2 ? m : d) + shape(`M${x} ${round(y0)}L${round(x - hw * 0.86)} ${round(y - 1.4)}L${round(x - hw * 0.4)} ${round(y - h * 0.05)}Z`, l, 'opacity=".55"');
  });
};
export const parquet = (a = "#b98a58", b = "#a87948", l = "#7f5831") => rect(0, 82, 520, 8, a) + times(27, (i) => rect(i * 20 - 10 +
  0, 82, 10, 4, b) + rect(i * 20, 86, 10, 4, b)) + line(times(53, (i) => `M${i * 10} ${i % 2 ? 82 : 86}v4`) + "M0 86H520", l, 0.5) +
  rect(0, 82, 520, 1, "#e0b985");
const lg = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const stars = () => { srand(5); return times(26, () => disc(rnd(180, 515), rnd(3, 34), rnd(0.35, 0.9), "#f4efd0")); };

// The scene is never enlarged: on a card wider than 520 px, its background goes on to the left, mirrored, and so does
// its ground, repeated.
const onwards = (part, moves) => moves.map((move) => `<use href="#@${part}" transform="${move}"/>`).join("");
const MIRRORED = ["scale(-1 1)", "translate(-1040)", "translate(-1040) scale(-1 1)"];
const REPEATED = ["translate(-520)", "translate(-1040)", "translate(-1560)"];

// The scene, drawn once per state and per lighting: « @ » stands for the id of the card, so that several share a page.
const drawn = new Map();
export function sceneSvg(draw, { night, uid, ...state }) {
  const key = JSON.stringify([night, state]);
  if (!drawn.has(key)) {
    if (drawn.size > 40) drawn.clear();
    const { sky, back, front, ground, glow = "", indoors } = draw({ night, ...state });
    drawn.set(
      key,
      `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
    ${tone(`<defs>${lg("@sky", ...sky)}</defs>`, night, true)}<g id="@wall">${tone('<rect width="520" height="90" fill="url(#@sky)"/>', night, true)}${night && !indoors ? stars() : ""}${tone(back, night, true)}</g>
    ${onwards("wall", MIRRORED)}${tone(front, night)}<g id="@ground">${tone(ground, night)}</g>${onwards("ground", REPEATED)}${glow}
  </svg>`,
    );
  }
  return drawn.get(key).replaceAll("@", uid);
}
