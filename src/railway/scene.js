// The illustrated header (90 px, by day and by night) and the icons.
import { AUTUMN, disc, fir, line, parquet, place, rect, round, sceneSvg, shape, srand, times, tree } from "./scene-kit.js";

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

// The layout on its table, in the hobby room. `occupied`: the train is on the line; `thrown`: one lever for each of the
// first three turnouts, leaning to the right once thrown, upright when its position is not known.
const drawRailway = ({ night, occupied, thrown }) => {
  srand(41);
  const bricks = (x, y, w, h, l) => { let d = ""; for (let r = 0; r * 4 < h; r++) { d += `M${x} ${y + r * 4}H${x + w}`; for (let i = r % 2 ? 4 : 0; i < w; i += 8) d += `M${x + i} ${y + r * 4}v4`; } return line(d, l, 0.45); };
  const coach = (c, d) => rect(-28, -25, 56, 18, c, 2) + rect(-28, -25, 56, 8.6, "#f1e6c8", 2) + shape("M-30-25Q0-31 30-25V-24H-30Z", "#4c535b") +
    times(6, (i) => rect(-25 + i * 8.6, -23, 6.4, 6.4, "#bfe0ea", 0.8) + line(`M${-24 + i * 8.6}-17.6l3-4.4`, "#ffffff", 0.6)) +
    line("M-28-13H28", d, 0.8) + rect(-29, -7.4, 58, 2.4, "#2b2f36") + [-20, -13, 13, 20].map((x) => disc(x, -3, 3, "#2b2f36") +
    disc(x, -3, 1.4, "#8a929a")).join("") + line("M28-6h4M-28-6h-4", "#2b2f36", 1.4);
  const wallB = rect(0, 0, 520, 90, "#dfe5dc") + line(times(44, (i) => `M${i * 12} 0V60`), "#d0d9cf", 1.6) + rect(0, 60, 520, 22, "#b9c4b8") +
    line(`M0 60H520${times(22, (i) => `M${i * 24 + 4} 64h16v14h-16z`)}`, "#9fac9f", 0.7);
  const shelf = rect(384, 20, 128, 3, "#9a7048") + rect(384, 22.4, 128, 1, "#6f4d2e") + line("M394 23.4v5l5-5M498 23.4v5l5-5", "#6f4d2e", 1) +
    place(408, 20, coach("#2f6b9a", "#f0d48a"), 0.55) + place(444, 20, coach("#2f6b9a", "#f0d48a"), 0.55) + rect(466, 8, 15, 12, "#c0392b", 1) +
    rect(467.6, 10, 11.8, 5, "#f4ead0") + rect(483, 5, 13, 15, "#3a7a8c", 1) + rect(484.6, 8, 9.8, 5, "#f4ead0") +
    rect(498, 9, 11, 11, "#d8a23c", 1);
  const emu = rect(-48, -22, 96, 16, "#e9edf0", 4) + shape("M36-22Q50-21 54-8Q54-6 50-6H36Z", "#e9edf0") + shape("M41-20Q48-19 50.6-12H41Z", "#2c3a46") +
    rect(-48, -12, 99, 3, "#d9482f") + rect(-46, -19.4, 82, 6, "#2c3a46", 2) + line(times(8, (i) => `M${-36 + i * 10}-19.4v6`), "#e9edf0", 1.6) +
    line("M-48-21.4H38", "#ffffff", 0.8) + rect(-46, -6, 96, 2, "#39424b") + [-38, -30, 28, 36].map((x) => disc(x, -2.4, 2.4, "#2b2f36") +
    disc(x, -2.4, 1, "#98a1a8")).join("") + line("M-6-22L-2-28L-10-32H6", "#4c535b", 1) ;
  const station = rect(0, -27, 52, 27, "#e9d3ae") + bricks(0, -27, 52, 27, "#d3b98d") + shape("M-5-27L4-38H48L57-27Z", "#a5523a") +
    line("M-1-30.4H53M2-34H50", "#7c3a26", 0.5) + line(times(11, (i) => `M${4 + i * 4.6}-38L${1 + i * 5}-27`), "#8a4530", 0.4) +
    rect(21, -42, 11, 15, "#e9d3ae") + shape("M19-42L26.5-48L34-42Z", "#a5523a") + disc(26.5, -36.6, 3.6, "#ffffff") +
    line("M26.5-36.6V-39M26.5-36.6H28.4", "#39424b", 0.7) + [4, 13, 35, 44].map((x) => rect(x, -20, 5, 8, "#7fa8bb") +
    line(`M${x + 2.5}-20v8M${x}-16h5`, "#f6efe0", 0.7) + rect(x - 0.8, -12, 6.6, 1, "#b79b70")).join("") + rect(22, -15, 9, 15, "#5f7f5a") +
    line("M26.5-15V0", "#45603f", 0.7) + shape("M-6-10L-2-13H54L58-10V-8.6H-6Z", "#5f7f5a", 'opacity="0"');
  const lever = (x, over) => {
    const to = x + (over == null ? 0 : over ? 2.4 : -2.4);
    return rect(x - 2, 71.4, 4, 7, "#232c33", 1) + line(`M${x} 75L${to} 70.4`, "#d5dbe0", 1.2) + disc(to, 70.2, 1.4, over == null ? "#8a939c" : over ? "#f0a53c" : "#35b06a");
  };
  const levers = thrown.map((over, i) => lever(340 + i * 12, over)).join("");
  const windows = [4, 13, 35, 44].map((x) => rect(292 + x * 0.86, 36.8, 4.3, 6.9, "#ffd98a") + line(`M${round(292 + (x + 2.5) * 0.86)} 36.8v6.9`, "#8a6a3a", 0.5)).join("");
  const train = times(8, (i) => rect(428 + (-45 + i * 10) * 0.9, 42.5, 7.2, 4.8, "#ffe2a0", 0.8)) + disc(476, 51, 1.5, "#fff3c4");
  return {
    sky: ["#dfe5dc", "#dfe5dc"],
    back: wallB,
    front: shelf + shape("M228 62L250 46H520V62Z", "#8fbf74") + shape("M228 62L250 46H270L252 62Z", "#a6d08a", 'opacity=".6"') +
      shape("M470 46Q488 30 506 34T520 36V46Z", "#9aa58c") + shape("M484 46Q484 38 491 38T498 46Z", "#2b2f2a") +
      line("M482.6 46Q482.6 36.6 491 36.6T499.4 46", "#c3c8b6", 1.8, 'stroke-dasharray="2.4 .7"') + `<g class="wide">${tree(262, 54, 21) + tree(276, 52, 16, AUTUMN) + place(292, 54, station, 0.86)}</g>` +
      fir(352, 51, 18) + fir(360, 52, 14) + rect(284, 53.6, 66, 2.4, "#c9ccc9") + line("M236 59.4H520M388 59.4Q410 58.6 430 52.6T520 50", "#7a5638", 3.4, 'stroke-dasharray="1.6 2"') +
      line("M236 58.4H520M236 60.6H520M388 58.6Q410 57.8 430 51.8T520 49.2M394 60.4Q414 59 433 53.8T520 51.2", "#6d757d", 0.8) +
      (occupied ? `<g class="train">${place(428, 59.6, emu, 0.9)}</g>` : "") + rect(226, 62, 294, 5, "#b98a58") + line("M240 64h40M310 65h60M400 64h50", "#96693c", 0.5) +
      rect(226, 66.4, 294, 1.2, "#7f5831") + shape("M244 67.6H252L250 82H245ZM500 67.6H508L507 82H502Z", "#a87948") +
      rect(330, 68, 64, 13, "#39464f", 2) + rect(330, 68, 64, 2, "#5d6d78", 1) + levers + disc(383, 75, 4.2, "#d5dbe0") +
      line("M383 75L385.4 72", "#39424b", 1),
    ground: parquet(),
    glow: night ? `<g class="wide">${windows}</g>${occupied ? `<g class="train">${train}</g>` : ""}` : "",
    indoors: true,
  };
};

export const railwayScene = (state) => sceneSvg(drawRailway, state);
