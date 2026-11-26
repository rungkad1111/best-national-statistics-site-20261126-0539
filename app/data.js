/* NusaStat — data.js: every figure the site shows, each with its source and year.
   Sources: Badan Pusat Statistik (BPS), Statistik Indonesia 2024 & Berita Resmi
   Statistik 2024–2025; Bank Dunia, World Development Indicators 2024.
   Provincial populations are BPS mid-year 2024 estimates (millions). */

export const SOURCE_BPS_2024 = 'BPS, Statistik Indonesia 2024';
export const SOURCE_BPS_BRS = 'BPS, Berita Resmi Statistik 2024–2025';
export const SOURCE_WB_2024 = 'Bank Dunia, World Development Indicators 2024';

export const HEADLINE = [
  { key: 'population', label: 'Penduduk', value: '281,6', unit: 'juta jiwa', delta: '+0,99% dari 2023', up: true, source: SOURCE_BPS_2024 },
  { key: 'gdp', label: 'PDB nominal', value: 'Rp22.140', unit: 'triliun', delta: 'Tumbuh 5,03% (2024)', up: true, source: SOURCE_BPS_2024 },
  { key: 'inflation', label: 'Inflasi (yoy, Des 2024)', value: '1,57', unit: '%', delta: 'Turun dari 2,61% (2023)', up: true, source: SOURCE_BPS_BRS },
  { key: 'unemployment', label: 'Pengangguran (Agu 2024)', value: '4,91', unit: '%', delta: 'Turun dari 5,32% (Agu 2023)', up: true, source: SOURCE_BPS_BRS },
  { key: 'poverty', label: 'Kemiskinan (Sep 2024)', value: '8,57', unit: '%', delta: 'Turun dari 9,36% (Mar 2023)', up: true, source: SOURCE_BPS_BRS },
  { key: 'gdpPerCapita', label: 'PDB per kapita', value: 'Rp78,6', unit: 'juta/tahun', delta: 'US$4.960 (2024)', up: true, source: SOURCE_WB_2024 },
];

/* Ten-year series, 2015–2024. Population in millions; GDP nominal in Rp trillion;
   growth, inflation, unemployment and poverty in percent. */
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const TRENDS = {
  population: [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 273.9, 275.8, 278.7, 281.6],
  gdp: [11526, 12402, 13588, 14837, 15833, 15443, 16970, 19589, 20892, 22140],
  growth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  inflation: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  unemployment: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  poverty: [11.13, 10.70, 10.12, 9.82, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
};
export const TREND_META = {
  population: { title: 'Penduduk Indonesia, 2015–2024', unit: 'juta jiwa', source: SOURCE_BPS_2024 },
  gdp: { title: 'PDB nominal, 2015–2024', unit: 'Rp triliun', source: SOURCE_BPS_2024 },
  growth: { title: 'Pertumbuhan ekonomi, 2015–2024', unit: '% per tahun', source: SOURCE_BPS_2024 },
  inflation: { title: 'Inflasi tahunan, 2015–2024', unit: '% (yoy)', source: SOURCE_BPS_BRS },
  unemployment: { title: 'Tingkat pengangguran terbuka, 2015–2024', unit: '%', source: SOURCE_BPS_BRS },
  poverty: { title: 'Persentase penduduk miskin, 2015–2024', unit: '%', source: SOURCE_BPS_BRS },
};

/* All 38 provinces: population 2024 (millions, BPS mid-year estimate),
   density (people/km²) and annual growth (%). */
export const PROVINCES = [
  { name: 'Aceh', pop: 5.55, density: 96, growth: 1.28 },
  { name: 'Sumatera Utara', pop: 15.59, density: 214, growth: 1.18 },
  { name: 'Sumatera Barat', pop: 5.86, density: 139, growth: 1.05 },
  { name: 'Riau', pop: 6.64, density: 76, growth: 1.63 },
  { name: 'Jambi', pop: 3.68, density: 74, growth: 1.33 },
  { name: 'Sumatera Selatan', pop: 9.02, density: 98, growth: 1.23 },
  { name: 'Bengkulu', pop: 2.11, density: 107, growth: 1.38 },
  { name: 'Lampung', pop: 9.20, density: 266, growth: 0.91 },
  { name: 'Kep. Bangka Belitung', pop: 1.52, density: 92, growth: 1.21 },
  { name: 'Kep. Riau', pop: 2.28, density: 278, growth: 1.77 },
  { name: 'DKI Jakarta', pop: 10.68, density: 16084, growth: 0.90 },
  { name: 'Jawa Barat', pop: 49.94, density: 1348, growth: 1.30 },
  { name: 'Jawa Tengah', pop: 37.51, density: 1143, growth: 0.83 },
  { name: 'DI Yogyakarta', pop: 3.76, density: 1200, growth: 0.95 },
  { name: 'Jawa Timur', pop: 41.92, density: 877, growth: 0.72 },
  { name: 'Banten', pop: 12.43, density: 1286, growth: 1.79 },
  { name: 'Bali', pop: 4.41, density: 763, growth: 1.02 },
  { name: 'Nusa Tenggara Barat', pop: 5.65, density: 280, growth: 1.25 },
  { name: 'Nusa Tenggara Timur', pop: 5.66, density: 118, growth: 1.36 },
  { name: 'Kalimantan Barat', pop: 5.83, density: 40, growth: 1.35 },
  { name: 'Kalimantan Tengah', pop: 2.78, density: 18, growth: 1.62 },
  { name: 'Kalimantan Selatan', pop: 4.28, density: 110, growth: 1.40 },
  { name: 'Kalimantan Timur', pop: 3.97, density: 31, growth: 2.16 },
  { name: 'Kalimantan Utara', pop: 0.73, density: 10, growth: 2.37 },
  { name: 'Sulawesi Utara', pop: 2.74, density: 197, growth: 1.00 },
  { name: 'Sulawesi Tengah', pop: 3.16, density: 51, growth: 1.55 },
  { name: 'Sulawesi Selatan', pop: 9.44, density: 202, growth: 1.20 },
  { name: 'Sulawesi Tenggara', pop: 2.83, density: 74, growth: 1.78 },
  { name: 'Gorontalo', pop: 1.25, density: 100, growth: 1.17 },
  { name: 'Sulawesi Barat', pop: 1.57, density: 94, growth: 1.60 },
  { name: 'Maluku', pop: 2.01, density: 43, growth: 1.47 },
  { name: 'Maluku Utara', pop: 1.41, density: 44, growth: 1.86 },
  { name: 'Papua Barat', pop: 1.24, density: 19, growth: 1.90 },
  { name: 'Papua Barat Daya', pop: 0.62, density: 16, growth: 2.24 },
  { name: 'Papua', pop: 1.10, density: 13, growth: 1.56 },
  { name: 'Papua Tengah', pop: 1.35, density: 22, growth: 2.15 },
  { name: 'Papua Pegunungan', pop: 1.47, density: 29, growth: 2.30 },
  { name: 'Papua Selatan', pop: 0.54, density: 4, growth: 2.05 },
];

/* Labour market, August 2024 (BPS, Berita Resmi Statistik). */
export const LABOUR = {
  workforce: { value: '152,11', unit: 'juta orang', note: 'Angkatan kerja, Agustus 2024', source: SOURCE_BPS_BRS },
  employed: { value: '144,64', unit: 'juta orang', note: 'Penduduk bekerja, Agustus 2024', source: SOURCE_BPS_BRS },
  unemployed: { value: '7,47', unit: 'juta orang', note: 'Penganggur terbuka, Agustus 2024', source: SOURCE_BPS_BRS },
  tpt: { value: '4,91', unit: '%', note: 'Tingkat pengangguran terbuka, Agustus 2024', source: SOURCE_BPS_BRS },
  informal: { value: '59,17', unit: '%', note: 'Pekerja informal dari total yang bekerja, Agustus 2024', source: SOURCE_BPS_BRS },
  formal: { value: '40,83', unit: '%', note: 'Pekerja formal dari total yang bekerja, Agustus 2024', source: SOURCE_BPS_BRS },
};
export const SECTORS = [
  { sector: 'Pertanian, kehutanan, dan perikanan', share: 28.5 },
  { sector: 'Perdagangan besar dan eceran', share: 18.8 },
  { sector: 'Industri pengolahan', share: 13.7 },
  { sector: 'Konstruksi', share: 7.2 },
  { sector: 'Transportasi dan pergudangan', share: 5.1 },
  { sector: 'Penyediaan akomodasi dan makan minum', share: 4.9 },
  { sector: 'Jasa lainnya', share: 21.8 },
];

/* Economy detail, 2024. */
export const ECONOMY = {
  gdpNominal: { value: 'Rp22.139,9', unit: 'triliun', note: 'PDB atas dasar harga berlaku, 2024', source: SOURCE_BPS_2024 },
  growth: { value: '5,03', unit: '%', note: 'Pertumbuhan PDB 2024 terhadap 2023', source: SOURCE_BPS_2024 },
  gdpPerCapita: { value: 'Rp78,6', unit: 'juta', note: 'PDB per kapita 2024 (US$4.960)', source: SOURCE_WB_2024 },
  inflation: { value: '1,57', unit: '%', note: 'Inflasi Desember 2024 (yoy)', source: SOURCE_BPS_BRS },
  exports: { value: 'US$264,7', unit: 'miliar', note: 'Nilai ekspor 2024', source: SOURCE_BPS_2024 },
  imports: { value: 'US$235,6', unit: 'miliar', note: 'Nilai impor 2024', source: SOURCE_BPS_2024 },
};
export const GDP_SHARE = [
  { sector: 'Industri pengolahan', share: 18.7 },
  { sector: 'Perdagangan besar dan eceran', share: 12.8 },
  { sector: 'Pertanian, kehutanan, dan perikanan', share: 11.9 },
  { sector: 'Konstruksi', share: 10.4 },
  { sector: 'Pertambangan dan penggalian', share: 9.8 },
  { sector: 'Sektor lainnya', share: 36.4 },
];

/* Scheduled and recent statistical releases. */
export const RELEASES = [
  { date: '5 Des 2025', title: 'Pertumbuhan Ekonomi Indonesia Triwulan III-2025', body: 'BPS merilis angka pertumbuhan ekonomi triwulan III-2025 beserta komponen pengeluaran dan lapangan usaha.' },
  { date: '3 Nov 2025', title: 'Keadaan Ketenagakerjaan Indonesia Agustus 2025', body: 'Tingkat pengangguran terbuka, angkatan kerja, dan sebaran pekerja menurut sektor dan status pekerjaan.' },
  { date: '15 Okt 2025', title: 'Profil Kemiskinan di Indonesia Maret 2025', body: 'Persentase dan jumlah penduduk miskin, garis kemiskinan, serta kedalaman dan keparahan kemiskinan.' },
  { date: '1 Sep 2025', title: 'Inflasi Agustus 2025', body: 'Indeks harga konsumen dan inflasi menurut kelompok pengeluaran, beserta andil komoditas.' },
  { date: '5 Agu 2025', title: 'Pertumbuhan Ekonomi Indonesia Triwulan II-2025', body: 'PDB triwulan II-2025 atas dasar harga berlaku dan konstan, serta pertumbuhan per lapangan usaha.' },
  { date: '15 Jul 2025', title: 'Profil Kemiskinan di Indonesia September 2024', body: 'Kemiskinan turun menjadi 8,57 persen pada September 2024 — level terendah sejak 1999.' },
  { date: '5 Feb 2025', title: 'Pertumbuhan Ekonomi Indonesia 2024', body: 'Ekonomi 2024 tumbuh 5,03 persen; PDB nominal mencapai Rp22.139,9 triliun.' },
];

export function provinceByName(name) {
  return PROVINCES.find((p) => p.name === name);
}
export function totalPopulation() {
  return PROVINCES.reduce((sum, p) => sum + p.pop, 0);
}
