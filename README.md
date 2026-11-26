# NusaStat — Portal Statistik Indonesia

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/rungkad1111/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/rungkad1111/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**NusaStat** adalah portal statistik Indonesia yang orisinal dan berjalan offline di
browser desktop maupun HP dari file-nya sendiri — tanpa network, tanpa build step,
tanpa aset eksternal. Semua angka dikutip dari publikasi resmi dan selalu disertai
sumber beserta tahunnya, supaya bisa dikutip dengan percaya diri.

## Yang ditampilkan

- **Beranda** — enam kartu angka utama 2024 (penduduk 281,6 juta; PDB Rp22.140 triliun;
  inflasi 1,57%; pengangguran 4,91%; kemiskinan 8,57%; PDB per kapita Rp78,6 juta)
  plus grafik tren penduduk 2015–2024.
- **Penduduk** — tren 10 tahun dengan slider tahun, dan lima provinsi terpadat.
- **Ekonomi** — PDB, pertumbuhan, inflasi, pangsa PDB per lapangan usaha, dan neraca
  perdagangan 2024 (surplus US$29,1 miliar).
- **Tenaga Kerja** — angkatan kerja, pengangguran, pekerja formal/informal, dan
  sebaran pekerja per sektor (Agustus 2024).
- **Provinsi** — tabel lengkap 38 provinsi (penduduk, kepadatan, pertumbuhan) yang
  bisa diurutkan per kolom dan disaring lewat pencarian.
- **Bandingkan** — pilih dua provinsi dan lihat penduduk, kepadatan, serta
  pertumbuhannya berdampingan, lengkap dengan diagram batang.
- **Rilis** — jadwal dan arsip rilis statistik. **Tentang** — sumber data dan cara
  mengutip.

## Sumber data

- Badan Pusat Statistik (BPS) — *Statistik Indonesia 2024*, *Berita Resmi
  Statistik 2024–2025*
- Bank Dunia — *World Development Indicators 2024*

Angka provinsi adalah estimasi pertengahan tahun BPS 2024. NusaStat bukan situs
resmi BPS dan tidak berafiliasi dengan BPS maupun Bank Dunia.

## Menjalankan

```sh
node serve.ts   # lalu buka http://localhost:8080
```

Situs ini statis: `app/index.html` + ES module dan CSS lokal, tanpa dependensi.
Grafik digambar sebagai SVG oleh `app/charts.js` (tanpa library).

## Struktur

- `app/index.html` — kerangka halaman dan navigasi
- `app/style.css` — seluruh tampilan (termasuk layout HP)
- `app/data.js` — semua angka beserta sumber dan tahunnya
- `app/charts.js` — grafik SVG (garis dan batang), tanpa library
- `app/views.js` — satu renderer per halaman
- `app/router.js` — routing hash (`#/`, `#/population`, `#/economy`, `#/labour`,
  `#/provinces`, `#/compare`, `#/releases`, `#/about`)
- `app/main.js` — boot
- `main.ts` — program penyerahan (menyalin `app/` + `screenshots/` dan menulis
  `dossier.json` lewat `vendor/makefun-frontend.ts`)
