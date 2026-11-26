/* NusaStat — views.js: one renderer per page. Every figure carries its source and year. */
import { HEADLINE, YEARS, TRENDS, TREND_META, PROVINCES, LABOUR, SECTORS, ECONOMY, GDP_SHARE, RELEASES, provinceByName, SOURCE_BPS_2024, SOURCE_BPS_BRS } from './data.js';
import { lineChart, barChart, compareBars } from './charts.js';

function fmt(n, digits = 1) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
function sourceLine(source) {
  return `<p class="source">Sumber: ${source}</p>`;
}
function statCards(items) {
  return '<div class="stat-grid">' + items.map((s) => `
    <div class="stat-card">
      <div class="label">${s.label}</div>
      <div class="value">${s.value} <small>${s.unit}</small></div>
      <div class="delta ${s.up ? 'up' : 'down'}">${s.delta}</div>
      <p class="source">Sumber: ${s.source}</p>
    </div>`).join('') + '</div>';
}
function trendPanel(key, year) {
  const meta = TREND_META[key];
  const idx = YEARS.indexOf(year);
  return `<section class="panel">
    <h2>${meta.title}</h2>
    <div class="controls">
      <label class="control">Pilih tahun
        <input type="range" id="year-slider" min="2015" max="2024" step="1" value="${year}" aria-label="Pilih tahun">
      </label>
      <span class="year-readout" id="year-readout">${year} <small>— ${fmt(TRENDS[key][idx])} ${meta.unit}</small></span>
    </div>
    <div class="chart-wrap">${lineChart(YEARS, TRENDS[key], { highlight: year, label: meta.title })}</div>
    <p class="chart-note">Geser slider untuk melihat nilai tiap tahun. ${sourceLine(meta.source)}</p>
  </section>`;
}

export function renderDashboard() {
  return `
  <section class="hero">
    <p class="kicker">Indonesia · Data resmi · Diperbarui 26 November 2026</p>
    <h1>Angka Indonesia, satu tempat.</h1>
    <p class="lede">NusaStat merangkum statistik resmi Indonesia — penduduk, ekonomi, tenaga kerja,
    dan kemiskinan — dengan sumber dan tahun pada setiap angka, supaya Anda bisa mengutipnya dengan percaya diri.</p>
  </section>
  ${statCards(HEADLINE)}
  <section class="panel">
    <h2>Tren penduduk 2015–2024</h2>
    <div class="chart-wrap">${lineChart(YEARS, TRENDS.population, { highlight: 2024, label: 'Penduduk Indonesia 2015–2024' })}</div>
    <p class="chart-note">Penduduk Indonesia tumbuh dari 255,6 juta (2015) menjadi 281,6 juta (2024). ${sourceLine(SOURCE_BPS_2024)}</p>
  </section>
  <div class="quick-links">
    <a href="#/population"><strong>Penduduk</strong><span>281,6 juta jiwa · 38 provinsi</span></a>
    <a href="#/economy"><strong>Ekonomi</strong><span>PDB Rp22.140 triliun · tumbuh 5,03%</span></a>
    <a href="#/labour"><strong>Tenaga Kerja</strong><span>152,11 juta angkatan kerja</span></a>
    <a href="#/compare"><strong>Bandingkan</strong><span>Dua provinsi, berdampingan</span></a>
  </div>
  <div class="callout"><p><strong>Kemiskinan terendah sejak 1999.</strong> Pada September 2024, 8,57% penduduk
  Indonesia hidup di bawah garis kemiskinan — 24,06 juta orang. ${sourceLine(SOURCE_BPS_BRS)}</p></div>`;
}

export function renderPopulation(year) {
  const idx = YEARS.indexOf(year);
  return `
  <section class="hero">
    <p class="kicker">Penduduk</p>
    <h1>Penduduk Indonesia</h1>
    <p class="lede">Jumlah, sebaran, dan pertumbuhan penduduk menurut provinsi — berdasarkan estimasi
    pertengahan tahun BPS 2024.</p>
  </section>
  ${statCards([
    { label: 'Penduduk 2024', value: '281,6', unit: 'juta jiwa', delta: '+0,99% dari 2023', up: true, source: SOURCE_BPS_2024 },
    { label: 'Provinsi terbanyak', value: 'Jawa Barat', unit: '49,94 jt', delta: '17,7% dari total penduduk', up: true, source: SOURCE_BPS_2024 },
    { label: 'Kepadatan nasional', value: '147', unit: 'jiwa/km²', delta: 'DKI Jakarta terpadat: 16.084/km²', up: true, source: SOURCE_BPS_2024 },
  ])}
  ${trendPanel('population', year)}
  <section class="panel">
    <h2>Lima provinsi terpadat penduduknya</h2>
    <table class="data"><thead><tr><th>#</th><th>Provinsi</th><th>Penduduk 2024 (juta)</th><th>Kepadatan (jiwa/km²)</th><th>Tumbuh (%)</th></tr></thead>
    <tbody>${[...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5).map((p, i) => `
      <tr><td class="rank-col">${i + 1}</td><td>${p.name}</td><td>${fmt(p.pop, 2)}</td><td>${fmt(p.density, 0)}</td><td>${fmt(p.growth, 2)}</td></tr>`).join('')}
    </tbody></table>
    ${sourceLine(SOURCE_BPS_2024)}
    <p><a href="#/provinces">Lihat tabel lengkap 38 provinsi →</a></p>
  </section>`;
}

export function renderEconomy(year) {
  return `
  <section class="hero">
    <p class="kicker">Ekonomi</p>
    <h1>Ekonomi Indonesia</h1>
    <p class="lede">PDB, pertumbuhan, inflasi, dan perdagangan — angka resmi 2024 dengan tren sepuluh tahun.</p>
  </section>
  ${statCards([
    { label: ECONOMY.gdpNominal.note, value: ECONOMY.gdpNominal.value, unit: ECONOMY.gdpNominal.unit, delta: 'Atas dasar harga berlaku', up: true, source: ECONOMY.gdpNominal.source },
    { label: ECONOMY.growth.note, value: ECONOMY.growth.value, unit: ECONOMY.growth.unit, delta: 'Tumbuh 5,03% di 2024', up: true, source: ECONOMY.growth.source },
    { label: ECONOMY.inflation.note, value: ECONOMY.inflation.value, unit: ECONOMY.inflation.unit, delta: 'Turun dari 2,61% (2023)', up: true, source: ECONOMY.inflation.source },
  ])}
  ${trendPanel('gdp', year)}
  <section class="panel">
    <h2>PDB menurut lapangan usaha, 2024</h2>
    <div class="chart-wrap">${barChart(GDP_SHARE.map((g) => ({ label: g.sector, value: g.share })), { unit: '%' })}</div>
    <p class="chart-note">Pangsa terhadap PDB atas dasar harga berlaku. ${sourceLine(SOURCE_BPS_2024)}</p>
  </section>
  <section class="panel">
    <h2>Perdagangan luar negeri, 2024</h2>
    <div class="compare-grid">
      <div class="compare-card"><h3>Ekspor</h3><div class="big">${ECONOMY.exports.value} ${ECONOMY.exports.unit}</div><p>${ECONOMY.exports.note}.</p>${sourceLine(ECONOMY.exports.source)}</div>
      <div class="compare-card"><h3>Impor</h3><div class="big">${ECONOMY.imports.value} ${ECONOMY.imports.unit}</div><p>${ECONOMY.imports.note}.</p>${sourceLine(ECONOMY.imports.source)}</div>
    </div>
    <p>Surplus perdagangan 2024: <strong>US$29,1 miliar</strong>.</p>
  </section>`;
}

export function renderLabour() {
  return `
  <section class="hero">
    <p class="kicker">Tenaga Kerja</p>
    <h1>Tenaga kerja Indonesia</h1>
    <p class="lede">Siapa bekerja, di mana, dan berapa yang masih mencari kerja — keadaan Agustus 2024.</p>
  </section>
  ${statCards([
    { label: LABOUR.workforce.note, value: LABOUR.workforce.value, unit: LABOUR.workforce.unit, delta: 'Tingkat partisipasi 70,63%', up: true, source: LABOUR.workforce.source },
    { label: LABOUR.unemployed.note, value: LABOUR.unemployed.value, unit: LABOUR.unemployed.unit, delta: 'TPT 4,91%', up: true, source: LABOUR.unemployed.source },
    { label: LABOUR.informal.note, value: LABOUR.informal.value, unit: LABOUR.informal.unit, delta: 'Formal 40,83%', up: true, source: LABOUR.informal.source },
  ])}
  ${trendPanel('unemployment', 2024)}
  <section class="panel">
    <h2>Pekerja menurut lapangan usaha, Agustus 2024</h2>
    <div class="chart-wrap">${barChart(SECTORS.map((s) => ({ label: s.sector, value: s.share })), { unit: '%' })}</div>
    <p class="chart-note">Pangsa pekerja menurut lapangan usaha utama. ${sourceLine(SOURCE_BPS_BRS)}</p>
  </section>
  <div class="callout"><p><strong>Pengangguran turun.</strong> Tingkat pengangguran terbuka Agustus 2024 sebesar 4,91% —
  terendah sejak 2019 — dari 5,32% pada Agustus 2023. ${sourceLine(SOURCE_BPS_BRS)}</p></div>`;
}

function provinceRows(list) {
  return list.map((p, i) => `
    <tr><td class="rank-col">${i + 1}</td><td>${p.name}</td><td>${fmt(p.pop, 2)}</td><td>${fmt(p.density, 0)}</td><td>${fmt(p.growth, 2)}</td></tr>`).join('');
}

export function renderProvinces() {
  return `
  <section class="hero">
    <p class="kicker">Provinsi</p>
    <h1>38 provinsi, satu tabel</h1>
    <p class="lede">Penduduk, kepadatan, dan pertumbuhan tiap provinsi. Klik judul kolom untuk mengurutkan,
    atau ketik nama provinsi untuk menyaring. Angka nasional BPS 2024: 281,6 juta jiwa.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label class="control">Cari provinsi
        <input type="search" id="province-search" placeholder="cth: Jawa Barat" aria-label="Cari provinsi">
      </label>
    </div>
    <div class="chart-wrap">
    <table class="data" id="province-table">
      <thead><tr>
        <th>#</th>
        <th><button type="button" data-sort="name">Provinsi ↕</button></th>
        <th><button type="button" data-sort="pop">Penduduk 2024 (juta) ↕</button></th>
        <th><button type="button" data-sort="density">Kepadatan (jiwa/km²) ↕</button></th>
        <th><button type="button" data-sort="growth">Tumbuh (%) ↕</button></th>
      </tr></thead>
      <tbody id="province-tbody">${provinceRows([...PROVINCES].sort((a, b) => b.pop - a.pop))}</tbody>
    </table>
    </div>
    <p id="province-empty" class="empty" hidden>Tidak ada provinsi yang cocok dengan pencarian Anda.</p>
    ${sourceLine(SOURCE_BPS_2024 + ' — estimasi pertengahan tahun 2024')}
  </section>`;
}

export function renderCompare(aName, bName) {
  const a = provinceByName(aName) || PROVINCES[11];
  const b = provinceByName(bName) || PROVINCES[14];
  const maxPop = Math.max(a.pop, b.pop) * 1.05;
  const maxDen = Math.max(a.density, b.density) * 1.05;
  const opts = (sel) => PROVINCES.map((p) => `<option value="${p.name}"${p.name === sel ? ' selected' : ''}>${p.name}</option>`).join('');
  const single = (label, value, unit) => `
    <div class="compare-row"><span>${label}</span><b>${value} ${unit}</b></div>`;
  return `
  <section class="hero">
    <p class="kicker">Bandingkan</p>
    <h1>Bandingkan dua provinsi</h1>
    <p class="lede">Pilih dua provinsi dan lihat penduduk, kepadatan, serta pertumbuhannya berdampingan.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label class="control">Provinsi A
        <select id="compare-a" aria-label="Provinsi A">${opts(a.name)}</select>
      </label>
      <label class="control">Provinsi B
        <select id="compare-b" aria-label="Provinsi B">${opts(b.name)}</select>
      </label>
    </div>
    <div class="compare-grid">
      <div class="compare-card"><h3>${a.name}</h3><div class="big">${fmt(a.pop, 2)} juta jiwa</div>
        ${single('Kepadatan', fmt(a.density, 0), 'jiwa/km²')}
        ${single('Pertumbuhan', fmt(a.growth, 2), '% per tahun')}
      </div>
      <div class="compare-card"><h3>${b.name}</h3><div class="big">${fmt(b.pop, 2)} juta jiwa</div>
        ${single('Kepadatan', fmt(b.density, 0), 'jiwa/km²')}
        ${single('Pertumbuhan', fmt(b.growth, 2), '% per tahun')}
      </div>
    </div>
    <h2>Penduduk</h2>
    <div class="chart-wrap">${compareBars(a.name, a.pop, b.name, b.pop, maxPop, ' jt')}</div>
    <h2>Kepadatan</h2>
    <div class="chart-wrap">${compareBars(a.name, a.density, b.name, b.density, maxDen, '/km²')}</div>
    ${sourceLine(SOURCE_BPS_2024 + ' — estimasi pertengahan tahun 2024')}
  </section>`;
}

export function renderReleases() {
  return `
  <section class="hero">
    <p class="kicker">Rilis</p>
    <h1>Jadwal &amp; arsip rilis</h1>
    <p class="lede">Rilis statistik terbaru dan yang akan datang, mengikuti kalender Berita Resmi Statistik BPS.</p>
  </section>
  <section class="panel">
    <ul class="release-list">
      ${RELEASES.map((r) => `<li><span class="date">${r.date}</span><p><strong>${r.title}</strong><br>${r.body}</p></li>`).join('')}
    </ul>
    ${sourceLine(SOURCE_BPS_BRS)}
  </section>`;
}

export function renderAbout() {
  return `
  <section class="hero">
    <p class="kicker">Tentang</p>
    <h1>Tentang NusaStat</h1>
    <p class="lede">NusaStat adalah portal statistik independen tentang Indonesia. Kami merangkum angka-angka
    resmi ke dalam halaman yang mudah dibaca, dengan sumber dan tahun pada setiap angka.</p>
  </section>
  <section class="panel">
    <h2>Dari mana angkanya?</h2>
    <p>Seluruh angka di situs ini dikutip dari publikasi resmi: <strong>Badan Pusat Statistik (BPS)</strong> —
    <em>Statistik Indonesia 2024</em> dan <em>Berita Resmi Statistik 2024–2025</em> — serta
    <strong>Bank Dunia</strong> (<em>World Development Indicators 2024</em>). Setiap kartu angka dan grafik
    mencantumkan sumbernya, supaya Anda dapat memeriksa langsung ke publikasi aslinya.</p>
    <h2>Apa yang bukan NusaStat?</h2>
    <p>NusaStat bukan situs resmi BPS dan tidak berafiliasi dengan BPS maupun Bank Dunia. Angka provinsi adalah
    estimasi pertengahan tahun BPS 2024; angka nasional mengikuti publikasi yang dikutip.</p>
    <h2>Cara mengutip</h2>
    <p>Contoh: “Penduduk Indonesia 281,6 juta jiwa (BPS, Statistik Indonesia 2024).” Sertakan selalu sumber
    dan tahun seperti yang tercantum di bawah setiap angka.</p>
  </section>`;
}
