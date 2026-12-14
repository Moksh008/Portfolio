// Canvas-drawn textures for the 3D workspace: everything is generated at runtime,
// so the room needs no downloaded 3D models or baked images.
import * as THREE from "three";

const toTexture = (canvas) => {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};

const roundRect = (g, x, y, w, h, r) => {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
};

const wrap = (g, text, maxWidth) => {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
};

// Neon sign: glowing tube lettering
export function neonTexture(text, color = "#ff5fa2") {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 256;
  const g = c.getContext("2d");
  g.font = "600 118px 'Funnel Display', 'Segoe UI', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const [blur, alpha] of [[60, 0.9], [30, 1], [12, 1]]) {
    g.shadowColor = color;
    g.shadowBlur = blur;
    g.globalAlpha = alpha;
    g.strokeStyle = color;
    g.lineWidth = 10;
    g.strokeText(text, 512, 132);
  }
  g.shadowBlur = 0;
  g.globalAlpha = 1;
  g.strokeStyle = "#fff4fa";
  g.lineWidth = 4;
  g.strokeText(text, 512, 132);
  return toTexture(c);
}

// Whiteboard: hand-drawn style pipeline diagram for a project
const MARKERS = ["#1f4fd1", "#c4302b", "#1d8a4c", "#7a3fc7", "#d9771e"];
export function whiteboardTexture(title, steps) {
  const W = 1536, H = 930;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#f3f2ec";
  g.fillRect(0, 0, W, H);
  // faint smudges
  g.fillStyle = "rgba(120,130,160,0.05)";
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.ellipse(200 + i * 230, 760 - (i % 2) * 380, 160, 40, 0.2, 0, Math.PI * 2);
    g.fill();
  }
  const hand = "'Segoe Print', 'Comic Sans MS', 'Bradley Hand', cursive";
  g.fillStyle = "#1b2a4a";
  g.font = `bold 64px ${hand}`;
  g.fillText(title, 70, 110);
  g.strokeStyle = "#1b2a4a";
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(70, 135);
  g.quadraticCurveTo(W / 3, 150, Math.min(W - 80, 70 + g.measureText(title).width), 128);
  g.stroke();

  // boxes in a snake: up to 3 per row
  const perRow = 3;
  const bw = 400, bh = 210, gapX = 90, gapY = 120;
  const x0 = (W - (perRow * bw + (perRow - 1) * gapX)) / 2;
  const pos = steps.map((_, i) => {
    const row = Math.floor(i / perRow);
    let col = i % perRow;
    if (row % 2 === 1) col = perRow - 1 - col;
    return { x: x0 + col * (bw + gapX), y: 220 + row * (bh + gapY) };
  });
  steps.forEach(([label, detail], i) => {
    const { x, y } = pos[i];
    const m = MARKERS[i % MARKERS.length];
    g.strokeStyle = m;
    g.lineWidth = 6;
    roundRect(g, x + (i % 2 ? 3 : -2), y + (i % 3) - 1, bw, bh, 26);
    g.stroke();
    g.fillStyle = m;
    g.font = `bold 40px ${hand}`;
    const lines = wrap(g, label, bw - 40).slice(0, 2);
    lines.forEach((l, k) => g.fillText(l, x + 22, y + 62 + k * 46));
    g.fillStyle = "#3d4660";
    g.font = `28px ${hand}`;
    wrap(g, detail || "", bw - 40)
      .slice(0, 2)
      .forEach((l, k) => g.fillText(l, x + 22, y + 72 + lines.length * 46 + k * 34));
    // arrow to next
    if (i < steps.length - 1) {
      const a = pos[i], b = pos[i + 1];
      g.strokeStyle = "#1b2a4a";
      g.lineWidth = 5;
      let sx, sy, ex, ey;
      if (a.y === b.y) {
        const dir = b.x > a.x ? 1 : -1;
        sx = dir > 0 ? a.x + bw + 8 : a.x - 8;
        ex = dir > 0 ? b.x - 10 : b.x + bw + 10;
        sy = ey = a.y + bh / 2;
      } else {
        sx = ex = a.x + bw / 2;
        sy = a.y + bh + 8;
        ey = b.y - 10;
      }
      g.beginPath();
      g.moveTo(sx, sy);
      g.quadraticCurveTo((sx + ex) / 2 + 6, (sy + ey) / 2 - 8, ex, ey);
      g.stroke();
      const ang = Math.atan2(ey - sy, ex - sx);
      g.beginPath();
      g.moveTo(ex, ey);
      g.lineTo(ex - 22 * Math.cos(ang - 0.45), ey - 22 * Math.sin(ang - 0.45));
      g.moveTo(ex, ey);
      g.lineTo(ex - 22 * Math.cos(ang + 0.45), ey - 22 * Math.sin(ang + 0.45));
      g.stroke();
    }
  });
  return toTexture(c);
}

// Book spine with vertical title
export function spineTexture(title, color) {
  const c = document.createElement("canvas");
  c.width = 96;
  c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = color;
  g.fillRect(0, 0, 96, 512);
  g.fillStyle = "rgba(255,255,255,0.18)";
  g.fillRect(0, 28, 96, 6);
  g.fillRect(0, 478, 96, 6);
  g.save();
  g.translate(48, 256);
  g.rotate(-Math.PI / 2);
  g.fillStyle = "#f6f1e7";
  g.font = "600 34px 'Funnel Display', 'Segoe UI', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const t = title.length > 24 ? `${title.slice(0, 23)}…` : title;
  g.fillText(t, 0, 2);
  g.restore();
  return toTexture(c);
}

// Small engraved plate for a trophy
export function plateTexture(text) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const g = c.getContext("2d");
  g.fillStyle = "#c9a24a";
  g.fillRect(0, 0, 256, 64);
  g.fillStyle = "#3a2a08";
  g.font = "bold 26px 'Segoe UI', sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text.slice(0, 16), 128, 34);
  return toTexture(c);
}
