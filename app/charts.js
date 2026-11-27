// Small canvas chart helpers, written for this site. No library: every chart
// is drawn with the 2D canvas API, so the site loads no chart dependency.

export const INK = '#17324a';
export const MUTED = '#5d7186';
const GRID = '#dbe4ec';
export const TEAL = '#0e7c7b';
export const AMBER = '#d98e1f';
export const CORAL = '#c65b4e';
const SKY = '#4a90b8';
const PALETTE = [TEAL, AMBER, SKY, CORAL, '#6a8caf', '#8a6fb0', '#4d9e6d', '#b0784a'];

function setup(canvas) {
  // Pin the displayed height to the height attribute, so the canvas is not
  // stretched by its intrinsic aspect ratio when CSS sets width: 100%.
  const attrHeight = canvas.getAttribute('height');
  if (attrHeight) canvas.style.height = attrHeight + 'px';
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

function niceMax(max) {
  const power = Math.pow(10, Math.floor(Math.log10(max)));
  const norm = max / power;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return step * power;
}

function axes(ctx, width, height, pad, min, max, ticks, format) {
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  for (let i = 0; i <= ticks; i++) {
    const value = min + ((max - min) * i) / ticks;
    const y = pad.top + (height - pad.top - pad.bottom) * (1 - i / ticks);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(format(value), pad.left - 8, y);
  }
}

// Line chart. points: [{year, value}], format: value -> axis label.
// floor: optional axis floor (default 0); a higher floor zooms a series
// that varies in a narrow band, e.g. population.
export function drawLine(canvas, points, format, color = TEAL, floor = 0) {
  const { ctx, width, height } = setup(canvas);
  const pad = { top: 14, right: 16, bottom: 28, left: 58 };
  const values = points.map((p) => p.value);
  const max = niceMax(Math.max(...values) * 1.08);
  const min = Math.min(floor, Math.min(...values) * 0.92);
  axes(ctx, width, height, pad, min, max, 4, format);
  const x = (i) => pad.left + ((width - pad.left - pad.right) * i) / (points.length - 1);
  const y = (v) => pad.top + (height - pad.top - pad.bottom) * (1 - (v - min) / (max - min));
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.textBaseline = 'top';
  points.forEach((p, i) => {
    if (i === points.length - 1) {
      ctx.textAlign = 'right';
      ctx.fillText(String(p.year), width - pad.right, height - pad.bottom + 8);
    } else if (i % 2 === 0 && i <= points.length - 3) {
      // Skip the label just before the last one: at phone widths the two
      // would touch.
      ctx.textAlign = 'center';
      ctx.fillText(String(p.year), x(i), height - pad.bottom + 8);
    }
  });
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(x(i), y(p.value)) : ctx.lineTo(x(i), y(p.value))));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  });
  const last = points[points.length - 1];
  ctx.fillStyle = INK;
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillText(format(last.value), x(points.length - 1) - 34, y(last.value) - 8);
}

// Vertical bar chart. items: [{label, value}].
export function drawBars(canvas, items, format, color = TEAL) {
  const { ctx, width, height } = setup(canvas);
  const pad = { top: 14, right: 16, bottom: 28, left: 58 };
  const max = niceMax(Math.max(...items.map((d) => d.value)) * 1.1);
  axes(ctx, width, height, pad, 0, max, 4, format);
  const slot = (width - pad.left - pad.right) / items.length;
  const barWidth = Math.min(46, slot * 0.62);
  ctx.font = '11px system-ui, sans-serif';
  items.forEach((d, i) => {
    const cx = pad.left + slot * i + slot / 2;
    const barHeight = (height - pad.top - pad.bottom) * (d.value / max);
    const top = height - pad.bottom - barHeight;
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(cx - barWidth / 2, top, barWidth, barHeight);
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(format(d.value), cx, top - 4);
    ctx.fillStyle = MUTED;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    const label = d.label.length > 12 ? d.label.slice(0, 11) + '…' : d.label;
    ctx.fillText(label, cx, height - pad.bottom + 8);
  });
}

// Horizontal bar chart, good for ranked lists. items: [{label, value}].
export function drawHBars(canvas, items, format) {
  const { ctx, width, height } = setup(canvas);
  const pad = { top: 8, right: 64, bottom: 8, left: 118 };
  const max = Math.max(...items.map((d) => d.value)) * 1.08;
  const row = (height - pad.top - pad.bottom) / items.length;
  ctx.font = '12px system-ui, sans-serif';
  items.forEach((d, i) => {
    const y = pad.top + row * i + row / 2;
    const barWidth = (width - pad.left - pad.right) * (d.value / max);
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.label, pad.left - 8, y);
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(pad.left, y - 9, barWidth, 18);
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(format(d.value), pad.left + barWidth + 6, y);
    ctx.font = '12px system-ui, sans-serif';
  });
}

// Donut chart with a legend. On a wide canvas the legend sits beside the
// donut; on a narrow one it goes underneath so nothing is clipped.
export function drawDonut(canvas, items) {
  const { ctx, width, height } = setup(canvas);
  const total = items.reduce((s, d) => s + d.value, 0);
  const narrow = width < 560;
  const cx = narrow ? width / 2 : Math.min(width * 0.32, 130);
  const cy = narrow ? 62 : height / 2;
  const radius = narrow ? 52 : Math.min(cx - 14, height / 2 - 14);
  let angle = -Math.PI / 2;
  items.forEach((d, i) => {
    const sweep = (d.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('100%', cx, cy - 2);
  ctx.fillStyle = MUTED;
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText('of population', cx, cy + 16);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  if (narrow) {
    const lx = Math.max(8, width / 2 - 105);
    items.forEach((d, i) => {
      const y = cy + radius + 22 + i * 18;
      ctx.fillStyle = PALETTE[i % PALETTE.length];
      ctx.fillRect(lx, y - 6, 12, 12);
      ctx.fillStyle = INK;
      ctx.fillText(`${d.label} — ${d.value.toFixed(1)}%`, lx + 18, y);
    });
  } else {
    const lx = cx + radius + 22;
    items.forEach((d, i) => {
      const y = 22 + i * 26;
      ctx.fillStyle = PALETTE[i % PALETTE.length];
      ctx.fillRect(lx, y - 6, 12, 12);
      ctx.fillStyle = INK;
      ctx.fillText(`${d.label} — ${d.value.toFixed(1)}%`, lx + 18, y);
    });
  }
}
