/* NusaStat — router.js: hash routing. Every page is reached by a visible nav link. */
import { renderDashboard, renderPopulation, renderEconomy, renderLabour, renderProvinces, renderCompare, renderReleases, renderAbout } from './views.js';
import { PROVINCES } from './data.js';
import { lineChart } from './charts.js';
import { TRENDS, TREND_META, YEARS } from './data.js';

export const ROUTES = [
  { path: '/', title: 'Beranda' },
  { path: '/population', title: 'Penduduk' },
  { path: '/economy', title: 'Ekonomi' },
  { path: '/labour', title: 'Tenaga Kerja' },
  { path: '/provinces', title: 'Provinsi' },
  { path: '/compare', title: 'Bandingkan' },
  { path: '/releases', title: 'Rilis' },
  { path: '/about', title: 'Tentang' },
];

function fmt(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function currentPath() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return ROUTES.some((r) => r.path === path) ? path : '/';
}

function query() {
  const hash = window.location.hash || '';
  const q = hash.split('?')[1] || '';
  return new URLSearchParams(q);
}

/* Wire the year slider on trend panels: re-render the chart + readout in place. */
function bindYearSlider(trendKey) {
  const slider = document.getElementById('year-slider');
  if (!slider) return;
  slider.addEventListener('input', () => {
    const year = Number(slider.value);
    const idx = YEARS.indexOf(year);
    const readout = document.getElementById('year-readout');
    if (readout) readout.innerHTML = `${year} <small>— ${fmt(TRENDS[trendKey][idx])} ${TREND_META[trendKey].unit}</small>`;
    const wrap = slider.closest('.panel').querySelector('.chart-wrap');
    if (wrap) wrap.innerHTML = lineChart(YEARS, TRENDS[trendKey], { highlight: year, label: TREND_META[trendKey].title });
  });
}

/* Wire the province table: live search + sortable columns. */
function bindProvinceTable() {
  const search = document.getElementById('province-search');
  const tbody = document.getElementById('province-tbody');
  const empty = document.getElementById('province-empty');
  if (!search || !tbody) return;
  let sortKey = 'pop';
  let sortDir = -1;
  let filter = '';
  function draw() {
    let list = PROVINCES.filter((p) => p.name.toLowerCase().includes(filter));
    list = [...list].sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (typeof va === 'string') return sortDir * va.localeCompare(vb, 'id');
      return sortDir * (va - vb);
    });
    tbody.innerHTML = list.map((p, i) => `
      <tr><td class="rank-col">${i + 1}</td><td>${p.name}</td><td>${fmt(p.pop, 2)}</td><td>${fmt(p.density, 0)}</td><td>${fmt(p.growth, 2)}</td></tr>`).join('');
    if (empty) empty.hidden = list.length !== 0;
  }
  search.addEventListener('input', () => { filter = search.value.trim().toLowerCase(); draw(); });
  document.querySelectorAll('#province-table th button[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
      draw();
    });
  });
}

/* Wire the compare selects: re-render the page with the new pair. */
function bindCompare() {
  const a = document.getElementById('compare-a');
  const b = document.getElementById('compare-b');
  if (!a || !b) return;
  const go = () => {
    window.location.hash = `#/compare?a=${encodeURIComponent(a.value)}&b=${encodeURIComponent(b.value)}`;
  };
  a.addEventListener('change', go);
  b.addEventListener('change', go);
}

export function render() {
  const app = document.getElementById('app');
  const path = currentPath();
  const q = query();
  let html = '';
  if (path === '/') html = renderDashboard();
  else if (path === '/population') html = renderPopulation(2024);
  else if (path === '/economy') html = renderEconomy(2024);
  else if (path === '/labour') html = renderLabour();
  else if (path === '/provinces') html = renderProvinces();
  else if (path === '/compare') html = renderCompare(q.get('a') || 'Jawa Barat', q.get('b') || 'Jawa Timur');
  else if (path === '/releases') html = renderReleases();
  else if (path === '/about') html = renderAbout();
  app.innerHTML = html;
  document.querySelectorAll('#main-nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-route') === path);
  });
  const title = ROUTES.find((r) => r.path === path).title;
  document.title = path === '/' ? 'NusaStat — Portal Statistik Indonesia' : `NusaStat — ${title}`;
  if (path === '/population') bindYearSlider('population');
  if (path === '/economy') bindYearSlider('gdp');
  if (path === '/labour') bindYearSlider('unemployment');
  if (path === '/provinces') bindProvinceTable();
  if (path === '/compare') bindCompare();
  window.scrollTo(0, 0);
}

export function startRouter() {
  window.addEventListener('hashchange', render);
  render();
}
