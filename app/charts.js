/* NusaStat — charts.js: hand-rolled SVG charts, no library, no network. */

function fmt(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* A line chart with a highlighted year. Returns an SVG string. */
export function lineChart(years, values, opts) {
  const { width = 960, height = 340, highlight = null, color = '#0e7c6b', label = '' } = opts || {};
  const padL = 64, padR = 16, padT = 18, padB = 34;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min - (max - min) * 0.12;
  const hi = max + (max - min) * 0.12;
  const x = (i) => padL + (i * (width - padL - padR)) / (years.length - 1);
  const y = (v) => padT + ((hi - v) * (height - padT - padB)) / (hi - lo);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const gridVals = [0.25, 0.5, 0.75].map((f) => lo + (hi - lo) * f);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">`;
  gridVals.forEach((g) => {
    out += `<line x1="${padL}" y1="${y(g)}" x2="${width - padR}" y2="${y(g)}" stroke="#e7ebee" stroke-width="1"/>`;
    out += `<text x="${padL - 8}" y="${y(g) + 4}" text-anchor="end" font-size="12" fill="#5a6b7a">${fmt(g, 0)}</text>`;
  });
  out += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    const isHi = highlight !== null && years[i] === highlight;
    out += `<circle cx="${x(i)}" cy="${y(v)}" r="${isHi ? 7 : 4}" fill="${isHi ? '#e8a33d' : color}" stroke="#fff" stroke-width="2"/>`;
    if (isHi) {
      const nearRight = x(i) > width - 140;
      out += `<text x="${x(i)}" y="${y(v) - 14}" text-anchor="${nearRight ? 'end' : 'middle'}" font-size="13" font-weight="700" fill="#0f2a43">${fmt(v)} — ${years[i]}</text>`;
    }
    if (i % 2 === 0 || isHi) {
      out += `<text x="${x(i)}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#5a6b7a">${years[i]}</text>`;
    }
  });
  out += '</svg>';
  return out;
}

/* A horizontal bar chart for shares. rows: [{label, value}]. */
export function barChart(rows, opts) {
  const { width = 960, maxValue = 100, unit = '%', color = '#0e7c6b' } = opts || {};
  const rowH = 34, padL = 300, padR = 70;
  const height = rows.length * rowH + 12;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram batang" xmlns="http://www.w3.org/2000/svg">`;
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const w = Math.max(2, ((r.value / maxValue) * (width - padL - padR)));
    out += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="13" fill="#1c2733">${esc(r.label)}</text>`;
    out += `<rect x="${padL}" y="${y + 4}" width="${w.toFixed(1)}" height="18" rx="4" fill="${color}"/>`;
    out += `<text x="${padL + w + 8}" y="${y + 18}" font-size="13" font-weight="700" fill="#0f2a43">${fmt(r.value)}${unit}</text>`;
  });
  out += '</svg>';
  return out;
}

/* A small comparison bar for two provinces on one metric. */
export function compareBars(aLabel, aValue, bLabel, bValue, maxValue, unit) {
  const width = 640, height = 96;
  const padL = 150, padR = 80;
  const aw = Math.max(2, (aValue / maxValue) * (width - padL - padR));
  const bw = Math.max(2, (bValue / maxValue) * (width - padL - padR));
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Perbandingan ${esc(aLabel)} dan ${esc(bLabel)}" xmlns="http://www.w3.org/2000/svg">`
    + `<text x="${padL - 10}" y="30" text-anchor="end" font-size="13" fill="#1c2733">${esc(aLabel)}</text>`
    + `<rect x="${padL}" y="16" width="${aw.toFixed(1)}" height="18" rx="4" fill="#0e7c6b"/>`
    + `<text x="${padL + aw + 8}" y="30" font-size="13" font-weight="700" fill="#0f2a43">${fmt(aValue)}${unit}</text>`
    + `<text x="${padL - 10}" y="72" text-anchor="end" font-size="13" fill="#1c2733">${esc(bLabel)}</text>`
    + `<rect x="${padL}" y="58" width="${bw.toFixed(1)}" height="18" rx="4" fill="#e8a33d"/>`
    + `<text x="${padL + bw + 8}" y="72" font-size="13" font-weight="700" fill="#0f2a43">${fmt(bValue)}${unit}</text>`
    + '</svg>';
}
