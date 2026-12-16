// Hand-drawn vector props. Every prop is painted by the same code on both
// panels; the twin only changes the named differences, never the painter.

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}
function poly(ctx, pts, fill) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function line(ctx, x1, y1, x2, y2, stroke, w) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
}

const PAINTERS = {
  star(ctx, s, c) { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? s * 0.45 : s; const a = -Math.PI / 2 + i * Math.PI / 5; p.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(ctx, p, c); },
  moon(ctx, s, c) { ctx.beginPath(); ctx.arc(0, 0, s * 0.9, Math.PI * 0.35, Math.PI * 1.65); ctx.quadraticCurveTo(s * 0.75, 0, Math.cos(Math.PI * 0.35) * s * 0.9, Math.sin(Math.PI * 0.35) * s * 0.9); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); },
  sun(ctx, s, c) { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(ctx, Math.cos(a) * s * 0.75, Math.sin(a) * s * 0.75, Math.cos(a) * s * 1.1, Math.sin(a) * s * 1.1, c, s * 0.22); } circle(ctx, 0, 0, s * 0.65, c); },
  candle(ctx, s, c) { rect(ctx, -s * 0.32, -s * 0.1, s * 0.64, s * 1.0, '#fff7e0'); poly(ctx, [[0, -s * 1.05], [s * 0.3, -s * 0.35], [-s * 0.3, -s * 0.35]], c); circle(ctx, 0, -s * 0.55, s * 0.16, '#fff3c4'); },
  key(ctx, s, c) { circle(ctx, -s * 0.45, 0, s * 0.42, c); circle(ctx, -s * 0.45, 0, s * 0.2, '#00000033'); line(ctx, -s * 0.1, 0, s * 0.95, 0, c, s * 0.24); line(ctx, s * 0.6, 0, s * 0.6, s * 0.45, c, s * 0.22); line(ctx, s * 0.95, 0, s * 0.95, s * 0.55, c, s * 0.22); },
  vase(ctx, s, c) { poly(ctx, [[-s * 0.3, -s], [s * 0.3, -s], [s * 0.65, s * 0.2], [s * 0.4, s], [-s * 0.4, s], [-s * 0.65, s * 0.2]], c); rect(ctx, -s * 0.42, -s * 1.05, s * 0.84, s * 0.18, c); },
  frame(ctx, s, c) { rect(ctx, -s * 0.85, -s, s * 1.7, s * 2, c); rect(ctx, -s * 0.6, -s * 0.75, s * 1.2, s * 1.5, '#fdf6e3'); circle(ctx, 0, -s * 0.25, s * 0.32, c); poly(ctx, [[-s * 0.6, s * 0.75], [0, s * 0.05], [s * 0.6, s * 0.75]], c); },
  mirror(ctx, s, c) { circle(ctx, 0, -s * 0.25, s * 0.8, c); circle(ctx, 0, -s * 0.25, s * 0.62, '#e0f2fe'); line(ctx, -s * 0.3, -s * 0.6, s * 0.15, -s * 0.05, '#ffffff', s * 0.14); rect(ctx, -s * 0.12, s * 0.5, s * 0.24, s * 0.55, c); },
  crown(ctx, s, c) { poly(ctx, [[-s, s * 0.7], [-s, -s * 0.5], [-s * 0.4, s * 0.05], [0, -s * 0.85], [s * 0.4, s * 0.05], [s, -s * 0.5], [s, s * 0.7]], c); circle(ctx, 0, s * 0.35, s * 0.18, '#e63b4e'); },
  loaf(ctx, s, c) { ctx.beginPath(); ctx.ellipse(0, s * 0.25, s, s * 0.62, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); line(ctx, -s * 0.45, -s * 0.15, -s * 0.2, s * 0.2, '#00000033', s * 0.14); line(ctx, 0, -s * 0.25, s * 0.25, s * 0.1, '#00000033', s * 0.14); },
  cup(ctx, s, c) { poly(ctx, [[-s * 0.7, -s * 0.5], [s * 0.7, -s * 0.5], [s * 0.5, s * 0.7], [-s * 0.5, s * 0.7]], c); ctx.beginPath(); ctx.arc(s * 0.85, 0, s * 0.38, -1.2, 1.2); ctx.strokeStyle = c; ctx.lineWidth = s * 0.2; ctx.stroke(); rect(ctx, -s * 0.8, s * 0.85, s * 1.6, s * 0.14, c); },
  bell(ctx, s, c) { poly(ctx, [[0, -s], [s * 0.75, s * 0.55], [-s * 0.75, s * 0.55]], c); rect(ctx, -s * 0.85, s * 0.55, s * 1.7, s * 0.22, c); circle(ctx, 0, s * 0.95, s * 0.22, c); circle(ctx, 0, -s * 1.05, s * 0.18, c); },
  flower(ctx, s, c) { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; circle(ctx, Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55 - s * 0.25, s * 0.42, c); } circle(ctx, 0, -s * 0.25, s * 0.34, '#f2b01e'); line(ctx, 0, s * 0.1, 0, s, '#2f9e6e', s * 0.18); },
  boat(ctx, s, c) { poly(ctx, [[-s, s * 0.35], [s, s * 0.35], [s * 0.65, s * 0.9], [-s * 0.65, s * 0.9]], c); line(ctx, 0, s * 0.35, 0, -s, '#5b3a1a', s * 0.14); poly(ctx, [[0, -s], [0, s * 0.25], [s * 0.75, s * 0.25]], '#fff7e0'); poly(ctx, [[0, -s * 0.8], [0, s * 0.25], [-s * 0.6, s * 0.25]], c); },
  fish(ctx, s, c) { ctx.beginPath(); ctx.ellipse(-s * 0.1, 0, s * 0.85, s * 0.5, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); poly(ctx, [[s * 0.6, 0], [s * 1.15, -s * 0.55], [s * 1.15, s * 0.55]], c); circle(ctx, -s * 0.55, -s * 0.12, s * 0.13, '#101018'); },
  clock(ctx, s, c) { circle(ctx, 0, 0, s, c); circle(ctx, 0, 0, s * 0.82, '#fff7e0'); line(ctx, 0, 0, 0, -s * 0.6, '#333', s * 0.13); line(ctx, 0, 0, s * 0.45, s * 0.25, '#333', s * 0.13); },
  gear(ctx, s, c) { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rect(ctx, Math.cos(a) * s * 0.8 - s * 0.16, Math.sin(a) * s * 0.8 - s * 0.16, s * 0.32, s * 0.32, c); } circle(ctx, 0, 0, s * 0.72, c); circle(ctx, 0, 0, s * 0.3, '#00000033'); },
  leaf(ctx, s, c) { ctx.beginPath(); ctx.ellipse(0, 0, s * 0.55, s, 0.6, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); line(ctx, -s * 0.5, s * 0.8, s * 0.5, -s * 0.8, '#00000033', s * 0.12); },
  mushroom(ctx, s, c) { ctx.beginPath(); ctx.arc(0, -s * 0.1, s * 0.95, Math.PI, 0); ctx.fillStyle = c; ctx.fill(); circle(ctx, -s * 0.4, -s * 0.55, s * 0.18, '#fff'); circle(ctx, s * 0.35, -s * 0.7, s * 0.14, '#fff'); rect(ctx, -s * 0.3, -s * 0.1, s * 0.6, s * 0.95, '#fff7e0'); },
  butterfly(ctx, s, c) { ctx.beginPath(); ctx.ellipse(-s * 0.55, -s * 0.3, s * 0.55, s * 0.4, -0.6, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); ctx.beginPath(); ctx.ellipse(s * 0.55, -s * 0.3, s * 0.55, s * 0.4, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(-s * 0.45, s * 0.45, s * 0.42, s * 0.32, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(s * 0.45, s * 0.45, s * 0.42, s * 0.32, -0.6, 0, Math.PI * 2); ctx.fill(); rect(ctx, -s * 0.09, -s * 0.7, s * 0.18, s * 1.5, '#333'); },
  telescope(ctx, s, c) { ctx.save(); ctx.rotate(-0.6); rect(ctx, -s, -s * 0.28, s * 2, s * 0.56, c); rect(ctx, s * 0.75, -s * 0.38, s * 0.3, s * 0.76, '#f2b01e'); ctx.restore(); line(ctx, 0, s * 0.1, -s * 0.6, s, '#5b3a1a', s * 0.14); line(ctx, 0, s * 0.1, s * 0.6, s, '#5b3a1a', s * 0.14); },
  planet(ctx, s, c) { circle(ctx, 0, 0, s * 0.7, c); ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 1.15, s * 0.3, -0.25, 0, Math.PI * 2); ctx.strokeStyle = '#f2b01e'; ctx.lineWidth = s * 0.18; ctx.stroke(); },
  jar(ctx, s, c) { rect(ctx, -s * 0.55, -s * 0.6, s * 1.1, s * 1.5, c); rect(ctx, -s * 0.65, -s * 0.95, s * 1.3, s * 0.35, '#5b3a1a'); circle(ctx, 0, s * 0.15, s * 0.3, '#ffffff55'); },
  fruit(ctx, s, c) { circle(ctx, 0, s * 0.25, s * 0.75, c); line(ctx, 0, -s * 0.45, s * 0.15, -s * 0.85, '#5b3a1a', s * 0.14); ctx.beginPath(); ctx.ellipse(s * 0.45, -s * 0.7, s * 0.4, s * 0.2, 0.5, 0, Math.PI * 2); ctx.fillStyle = '#2f9e6e'; ctx.fill(); },
  lamp(ctx, s, c) { poly(ctx, [[-s * 0.7, -s * 0.2], [s * 0.7, -s * 0.2], [s * 0.35, -s], [-s * 0.35, -s]], c); circle(ctx, 0, s * 0.15, s * 0.4, '#ffe9a8'); rect(ctx, -s * 0.08, s * 0.45, s * 0.16, s * 0.5, '#333'); },
  basket(ctx, s, c) { poly(ctx, [[-s, -s * 0.3], [s, -s * 0.3], [s * 0.7, s * 0.9], [-s * 0.7, s * 0.9]], c); ctx.beginPath(); ctx.arc(0, -s * 0.3, s * 0.8, Math.PI, 0); ctx.strokeStyle = c; ctx.lineWidth = s * 0.16; ctx.stroke(); circle(ctx, -s * 0.4, -s * 0.45, s * 0.3, '#e63b4e'); circle(ctx, s * 0.35, -s * 0.5, s * 0.3, '#f2b01e'); },
  tree(ctx, s, c) { poly(ctx, [[0, -s * 1.15], [s * 0.75, s * 0.1], [-s * 0.75, s * 0.1]], c); poly(ctx, [[0, -s * 0.6], [s * 0.9, s * 0.65], [-s * 0.9, s * 0.65]], c); rect(ctx, -s * 0.14, s * 0.65, s * 0.28, s * 0.45, '#5b3a1a'); },
  tent(ctx, s, c) { poly(ctx, [[0, -s], [s * 1.1, s * 0.9], [-s * 1.1, s * 0.9]], c); poly(ctx, [[0, -s * 0.25], [s * 0.45, s * 0.9], [-s * 0.45, s * 0.9]], '#00000044'); },
  camel(ctx, s, c) { ctx.beginPath(); ctx.ellipse(0, 0, s * 0.95, s * 0.5, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); circle(ctx, -s * 0.25, -s * 0.5, s * 0.38, c); circle(ctx, s * 0.35, -s * 0.5, s * 0.34, c); line(ctx, s * 0.8, -s * 0.2, s * 1.05, -s * 0.85, c, s * 0.3); circle(ctx, s * 1.1, -s * 0.9, s * 0.24, c); line(ctx, -s * 0.6, s * 0.4, -s * 0.6, s, c, s * 0.2); line(ctx, s * 0.6, s * 0.4, s * 0.6, s, c, s * 0.2); },
  shell(ctx, s, c) { ctx.beginPath(); ctx.arc(0, s * 0.4, s * 0.9, Math.PI, 0); ctx.fillStyle = c; ctx.fill(); for (let i = -2; i <= 2; i++) line(ctx, 0, s * 0.4, i * s * 0.4, -s * 0.45, '#00000033', s * 0.1); },
  anchor(ctx, s, c) { circle(ctx, 0, -s * 0.8, s * 0.25, c); line(ctx, 0, -s * 0.55, 0, s * 0.8, c, s * 0.2); line(ctx, -s * 0.6, -s * 0.3, s * 0.6, -s * 0.3, c, s * 0.18); ctx.beginPath(); ctx.arc(0, s * 0.1, s * 0.75, 0.3, Math.PI - 0.3); ctx.strokeStyle = c; ctx.lineWidth = s * 0.2; ctx.stroke(); },
  book(ctx, s, c) { rect(ctx, -s * 0.65, -s * 0.9, s * 1.3, s * 1.8, c); rect(ctx, -s * 0.5, -s * 0.75, s * 1.0, s * 1.5, '#fff7e0'); line(ctx, -s * 0.35, -s * 0.4, s * 0.35, -s * 0.4, '#999', s * 0.09); line(ctx, -s * 0.35, 0, s * 0.35, 0, '#999', s * 0.09); line(ctx, -s * 0.35, s * 0.4, s * 0.2, s * 0.4, '#999', s * 0.09); },
  globe(ctx, s, c) { circle(ctx, 0, -s * 0.2, s * 0.8, c); circle(ctx, -s * 0.3, -s * 0.45, s * 0.3, '#2f9e6e'); circle(ctx, s * 0.35, s * 0.05, s * 0.26, '#2f9e6e'); line(ctx, 0, s * 0.6, 0, s * 0.9, '#5b3a1a', s * 0.16); rect(ctx, -s * 0.55, s * 0.9, s * 1.1, s * 0.16, '#5b3a1a'); },
  tram(ctx, s, c) { rect(ctx, -s, -s * 0.75, s * 2, s * 1.35, c); rect(ctx, -s * 0.85, -s * 0.6, s * 0.5, s * 0.55, '#e0f2fe'); rect(ctx, -s * 0.2, -s * 0.6, s * 0.5, s * 0.55, '#e0f2fe'); rect(ctx, s * 0.45, -s * 0.6, s * 0.4, s * 0.55, '#e0f2fe'); circle(ctx, -s * 0.6, s * 0.75, s * 0.24, '#333'); circle(ctx, s * 0.6, s * 0.75, s * 0.24, '#333'); },
  umbrella(ctx, s, c) { ctx.beginPath(); ctx.arc(0, 0, s, Math.PI, 0); ctx.fillStyle = c; ctx.fill(); line(ctx, 0, 0, 0, s * 0.85, '#333', s * 0.14); ctx.beginPath(); ctx.arc(s * 0.22, s * 0.85, s * 0.22, 0, Math.PI); ctx.strokeStyle = '#333'; ctx.lineWidth = s * 0.14; ctx.stroke(); },
  bee(ctx, s, c) { ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.75, s * 0.55, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); rect(ctx, -s * 0.35, -s * 0.35, s * 0.22, s * 1.0, '#333'); rect(ctx, s * 0.15, -s * 0.38, s * 0.22, s * 1.05, '#333'); ctx.beginPath(); ctx.ellipse(-s * 0.15, -s * 0.6, s * 0.5, s * 0.28, -0.5, 0, Math.PI * 2); ctx.fillStyle = '#e0f2fecc'; ctx.fill(); },
  barrel(ctx, s, c) { ctx.beginPath(); ctx.ellipse(0, 0, s * 0.7, s, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); rect(ctx, -s * 0.72, -s * 0.55, s * 1.44, s * 0.18, '#333'); rect(ctx, -s * 0.72, s * 0.4, s * 1.44, s * 0.18, '#333'); },
  rocket(ctx, s, c) { ctx.beginPath(); ctx.ellipse(0, -s * 0.2, s * 0.5, s * 0.95, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); circle(ctx, 0, -s * 0.45, s * 0.24, '#e0f2fe'); poly(ctx, [[-s * 0.45, s * 0.3], [-s * 0.95, s * 0.95], [-s * 0.3, s * 0.8]], '#e63b4e'); poly(ctx, [[s * 0.45, s * 0.3], [s * 0.95, s * 0.95], [s * 0.3, s * 0.8]], '#e63b4e'); poly(ctx, [[0, s * 1.25], [s * 0.28, s * 0.75], [-s * 0.28, s * 0.75]], '#f2b01e'); },
  ball(ctx, s, c) { circle(ctx, 0, 0, s * 0.85, c); ctx.beginPath(); ctx.arc(0, 0, s * 0.85, 0.4, 2.2); ctx.strokeStyle = '#ffffff88'; ctx.lineWidth = s * 0.2; ctx.stroke(); },
  kite(ctx, s, c) { poly(ctx, [[0, -s], [s * 0.7, 0], [0, s * 0.9], [-s * 0.7, 0]], c); poly(ctx, [[0, -s], [s * 0.7, 0], [0, 0]], '#ffffff55'); line(ctx, 0, s * 0.9, s * 0.3, s * 1.4, '#333', s * 0.08); },
  drum(ctx, s, c) { rect(ctx, -s * 0.8, -s * 0.55, s * 1.6, s * 1.1, c); ctx.beginPath(); ctx.ellipse(0, -s * 0.55, s * 0.8, s * 0.25, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff7e0'; ctx.fill(); line(ctx, -s * 0.7, -s * 1.1, -s * 0.15, -s * 0.6, '#5b3a1a', s * 0.13); line(ctx, s * 0.7, -s * 1.1, s * 0.15, -s * 0.6, '#5b3a1a', s * 0.13); },
  cone(ctx, s, c) { poly(ctx, [[-s * 0.55, -s * 0.1], [s * 0.55, -s * 0.1], [0, s * 1.1]], '#d97706'); circle(ctx, 0, -s * 0.45, s * 0.62, c); circle(ctx, 0, -s * 1.0, s * 0.2, '#e63b4e'); },
  flask(ctx, s, c) { poly(ctx, [[-s * 0.22, -s], [s * 0.22, -s], [s * 0.22, -s * 0.3], [s * 0.75, s * 0.8], [-s * 0.75, s * 0.8], [-s * 0.22, -s * 0.3]], c); circle(ctx, -s * 0.2, s * 0.4, s * 0.16, '#ffffff88'); circle(ctx, s * 0.25, s * 0.15, s * 0.12, '#ffffff88'); },
  balloon(ctx, s, c) { ctx.beginPath(); ctx.ellipse(0, -s * 0.35, s * 0.7, s * 0.85, 0, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); poly(ctx, [[0, s * 0.6], [s * 0.16, s * 0.42], [-s * 0.16, s * 0.42]], c); line(ctx, 0, s * 0.6, s * 0.2, s * 1.2, '#333', s * 0.07); },
  lighthouse(ctx, s, c) { poly(ctx, [[-s * 0.45, s], [s * 0.45, s], [s * 0.3, -s * 0.55], [-s * 0.3, -s * 0.55]], '#fff7e0'); rect(ctx, -s * 0.4, -s * 0.05, s * 0.8, s * 0.4, c); rect(ctx, -s * 0.35, s * 0.55, s * 0.7, s * 0.4, c); rect(ctx, -s * 0.32, -s * 0.95, s * 0.64, s * 0.42, '#ffe9a8'); poly(ctx, [[0, -s * 1.3], [s * 0.45, -s * 0.95], [-s * 0.45, -s * 0.95]], c); },
};

export const PROP_NAMES = Object.keys(PAINTERS);

export function drawProp(ctx, type, x, y, size, color, flip) {
  const paint = PAINTERS[type] || PAINTERS.star;
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  // soft ground shadow so props sit in the painting, not on it
  ctx.beginPath(); ctx.ellipse(0, size * 1.02, size * 0.8, size * 0.18, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fill();
  paint(ctx, size, color);
  ctx.restore();
}
