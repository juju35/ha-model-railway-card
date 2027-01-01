// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const MR_ICONS = {
  train: "M12,2C8,2 4,2.5 4,6V15.5A3.5,3.5 0 0,0 7.5,19L6,20.5V21H8.23L10.23,19H14L16,21H18V20.5L16.5,19A3.5,3.5 0 0,0 20,15.5V6C20,2.5 16.42,2 12,2M7.5,17A1.5,1.5 0 0,1 6,15.5A1.5,1.5 0 0,1 7.5,14A1.5,1.5 0 0,1 9,15.5A1.5,1.5 0 0,1 7.5,17M11,10H6V6H11V10M13,10V6H18V10H13M16.5,17A1.5,1.5 0 0,1 15,15.5A1.5,1.5 0 0,1 16.5,14A1.5,1.5 0 0,1 18,15.5A1.5,1.5 0 0,1 16.5,17Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

export const svgPath = (d, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? MR_ICONS.collapse : MR_ICONS.expand)}</button>`;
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

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <g transform="translate(0,8)">${motif}</g>
    <rect y="82" width="520" height="8" fill="${ground}"/>
    <path d="M0 85.5 H520 M40 82 V85.5 M130 82 V85.5 M220 82 V85.5 M310 82 V85.5 M400 82 V85.5 M490 82 V85.5 M85 85.5 V90 M175 85.5 V90 M265 85.5 V90 M355 85.5 V90 M445 85.5 V90" stroke="rgba(0,0,0,0.18)" stroke-width=".7" fill="none"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.22)"/>
  </svg>`;
}
