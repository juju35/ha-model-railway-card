// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const MR_ICONS = {
  train: "M12 2c-4 0-8 .5-8 4v9.5A3.5 3.5 0 0 0 7.5 19L6 20.5v.5h2l2-2h4l2 2h2v-.5L16.5 19a3.5 3.5 0 0 0 3.5-3.5V6c0-3.5-4-4-8-4zm-4.5 14a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM18 10H6V6h12v4z",
  expand: "M10 4H4v6h2V6h4V4zm10 6V4h-6v2h4v4h2zm-6 10h6v-6h-2v4h-4v2zM4 14v6h6v-2H6v-4H4z",
  collapse: "M8 4v4H4v2h6V4H8zm8 0v6h6V8h-4V4h-2zm-6 10H4v2h4v4h2v-6zm8 0v6h2v-4h4v-2h-6z",
};

export const svgPath = (d, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const icon = open ? MR_ICONS.collapse : MR_ICONS.expand;
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(icon, 15)}</button>`;
}

export function railwayScene({ layout, night, uid }) {
  const skyTop = night ? "#0f172a" : "#ccfbf1";
  const skyBot = night ? "#1e293b" : "#e2e8f0";
  const ground = night ? "#0f172a" : "#475569";

  let motif = "";
  if (layout === "blocks") {
    motif = `
      <rect x="280" y="64" width="210" height="4" fill="#64748b"/>
      <rect x="310" y="54" width="44" height="10" rx="3" fill="#d97706"/>
      <rect x="400" y="54" width="52" height="10" rx="3" fill="#0f766e"/>`;
  } else if (layout === "turnouts") {
    motif = `
      <path d="M270 64 H490 M340 64 L410 40 H490" stroke="#0f766e" stroke-width="3" fill="none"/>
      <circle cx="340" cy="64" r="5" fill="#d97706"/>`;
  } else {
    motif = `
      <rect x="420" y="20" width="6" height="54" fill="#334155"/>
      <rect x="410" y="22" width="26" height="18" rx="4" fill="#1e293b"/>
      <circle cx="423" cy="28" r="3" fill="#dc2626"/>
      <circle cx="423" cy="35" r="3" fill="#22c55e"/>
      <path d="M260 66 H490" stroke="#0f766e" stroke-width="3"/>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <rect y="74" width="520" height="16" fill="${ground}" opacity="0.5"/>
    ${motif}
  </svg>`;
}
