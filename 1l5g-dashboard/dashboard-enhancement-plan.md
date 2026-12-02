# Dashboard 1L5G — Enhancement Plan

## Overview

Tambah 3 penambahbaikan kepada dashboard 1L5G POLIMAS sedia ada:

1. **Carian (Search) dalam Jadual** — kotak carian real-time untuk menapis rekod dalam jadual senarai graduan mengikut nama, program, majikan, atau status.
2. **Eksport CSV** — butang eksport yang memuat turun data jadual yang sedang dipaparkan (selepas filter/carian) sebagai fail CSV.
3. **Section Laporan Agregat Sesi 1 2025/26** — section baharu dalam sidebar yang memaparkan data daripada dokumen `laporan 1l5g sesi 1 2025-26.docx` dalam bentuk KPI, chart stacked bar, dan jadual ringkasan per program menggunakan 6 kategori 1L5G (A, B, C, D, E, F).

### Fail Terlibat

- [`index.html`](index.html) — struktur HTML, sidebar, sections
- [`data.js`](data.js) — data graduan dan fungsi pembantu
- [`style.css`](style.css) — gaya visual

### Data Sumber (Laporan Agregat)

Data dari `laporan 1l5g sesi 1 2025-26.docx` — Jadual 1 (Jadual 2 mengandungi data jabatan lain dengan format sama):

| Kod | Lulusan | A (Tak Ikut Bidang) | B (Ikut Bidang) | C (Tunggu) | D (Belum Kerja) | E (Usahawan) | F (Lanjut Belajar) | Jum Kerja | Respond |
|-----|---------|----|----|---|---|---|---|---|---|
| DKA | 29 | 8 | 11 | 0 | 5 | 0 | 5 | 24 | 29 |
| DPB | 5  | 4 | 1  | 0 | 0 | 0 | 0 | 5  | 5  |
| DSB | 15 | 4 | 8  | 0 | 3 | 0 | 0 | 12 | 15 |
| DUB | 11 | 5 | 6  | 0 | 0 | 0 | 0 | 11 | 11 |
| DEE | 21 | 6 | 10 | 0 | 4 | 0 | 1 | 17 | 21 |
| DEP | 4  | 2 | 2  | 0 | 0 | 0 | 0 | 4  | 4  |
| DET | 22 | 5 | 12 | 1 | 1 | 0 | 3 | 21 | 22 |

> NOTA: Baris 10-18 dalam Jadual 1 dan Jadual 2 masih belum dibaca sepenuhnya. Semasa implementasi sub-task 3, baca baki baris dari fail Word untuk melengkapkan data sebelum menulis ke data.js.
> Fail Word: `c:\Users\MOHE\Downloads\laporan 1l5g sesi 1 2025-26.docx`
> Baris belum dibaca: tbl[1]/tr[10] hingga tbl[1]/tr[18], tbl[2]/tr[3] hingga tbl[2]/tr[8]

---

## Sub-Task 1 — Carian Real-Time dalam Jadual

**Status:** [ ] pending

### Intent

Tambah kotak carian di atas jadual senarai graduan dalam section Dashboard supaya pengguna boleh menapis rekod secara real-time tanpa perlu scroll panjang. Carian menapis mengikut nama, program, status, atau majikan.

### Expected Outcomes

- Kotak input carian muncul di atas jadual, bersebelahan dengan label "Senarai Graduan"
- Menaip dalam kotak menapis rekod jadual secara langsung (tanpa butang submit)
- Badge kiraan rekod dikemaskini mengikut bilangan rekod yang dipapar selepas carian
- Carian bekerja serentak dengan filter tahun dan program yang sedia ada
- Kosongkan kotak = papar semua rekod (berdasarkan filter aktif)

### Todo List

1. Tambah elemen `<input>` bertipe `text` dengan `id="search-input"` dan placeholder "🔍 Cari nama, program, majikan..." dalam `index.html`, diletakkan dalam bahagian `.table-title` atau di atas `div.table-card`
2. Tambah gaya CSS untuk input carian dalam `style.css` — konsisten dengan gaya `.filter-panel select`
3. Tambah pembolehubah `searchQuery` dan fungsi `applySearch()` dalam blok `<script>` di `index.html`
4. Ubah fungsi `renderTable(data)` supaya menapis data lagi mengikut `searchQuery` sebelum render
5. Tambah event listener `oninput` pada input carian yang memanggil `renderTable` semula
6. Pastikan `resetFilter()` juga mengosongkan kotak carian

### Relevant Context

- Fungsi `renderTable(data)` di `index.html` baris ~320 — ini yang perlu diubah
- Fungsi `applyFilter()` di `index.html` baris ~393 — memanggil `renderTable(data)`, carian perlu dijalankan selepas filter
- Elemen `.table-title` dalam `index.html` baris ~141 — lokasi yang sesuai untuk letak input carian
- Gaya `.filter-panel select` dalam `style.css` baris ~110 — rujuk untuk konsisten gaya

---

## Sub-Task 2 — Eksport CSV

**Status:** [ ] pending

### Intent

Tambah butang "Eksport CSV" dalam section Dashboard yang memuat turun data jadual yang sedang dipaparkan (selepas filter dan carian aktif) sebagai fail CSV. Ini membolehkan pihak pengurusan menyimpan senarai graduan untuk pelaporan.

### Expected Outcomes

- Butang "⬇ Eksport CSV" muncul dalam `.table-title` bersebelahan badge kiraan rekod
- Klik butang memuat turun fail `graduan-1l5g.csv` dengan kolum: Nama, Program, Tahun, Status, Majikan, Gaji
- Fail CSV mengandungi data yang sedang dipapar (selepas filter dan/atau carian) — bukan semua data
- Nama fail termasuk tarikh semasa, contoh: `graduan-1l5g-2025-12-02.csv`

### Todo List

1. Tambah butang `<button>` dengan `id="btn-eksport"` berteks "⬇ Eksport CSV" dalam `.table-title` di `index.html`
2. Tambah gaya CSS untuk butang eksport dalam `style.css` — gunakan warna hijau atau warna POLIMAS sebagai aksen
3. Tambah fungsi `eksportCSV()` dalam blok `<script>` yang:
   - Ambil data semasa dari pembolehubah `filteredData` (atau panggil semula `filterData` + `applySearch`)
   - Bina kandungan CSV dengan header: `Nama,Program,Tahun,Status,Majikan,Gaji`
   - Buat `Blob` dan pautan `<a>` untuk trigger muat turun
   - Nama fail: `graduan-1l5g-YYYY-MM-DD.csv`
4. Sambungkan butang ke fungsi: `onclick="eksportCSV()"`

### Relevant Context

- Fungsi `renderTable(data)` — data semasa yang dipapar ada di sini, perlu simpan ke pembolehubah global atau ambil semula
- Elemen `.table-title` dalam `index.html` baris ~141 — lokasi butang
- Format data dalam `graduanData` di `data.js` baris ~6: `{ nama, program, tahun, status, majikan, gaji }`

---

## Sub-Task 3 — Section Laporan Agregat Sesi 1 2025/26

**Status:** [ ] pending

### Intent

Tambah section baru bernama "Sesi 1 2025/26" dalam sidebar dan main content yang memaparkan data laporan agregat daripada dokumen Word. Data ini menggunakan 6 kategori 1L5G rasmi (A-F) berbanding 4 kategori dalam dashboard sedia ada. Section ini adalah paparan berasingan dan tidak mengganggu data sedia ada.

### Expected Outcomes

- Item menu "📋 Sesi 1 2025/26" muncul dalam sidebar di bawah "Laporan"
- Section mengandungi:
  - **Page header**: "Laporan Agregat — Sesi 1 2025/2026"
  - **5 KPI Cards**: Jumlah Lulusan, Jumlah Dapat Kerja, % Dapat Kerja, Jumlah Belum Kerja, Jumlah Lanjut Belajar (dikira dari jumlah semua program)
  - **Stacked Bar Chart**: Kategori A, B, D, E, F mengikut kod program (guna Chart.js)
  - **Jadual ringkasan**: Semua program dengan lajur Kod, Lulusan, A, B, C, D, E, F, Jumlah Kerja, % Kerja
- Data dikodkan dalam `data.js` sebagai `const laporanSesi1Data = [...]`

### Todo List

1. **Baca baki data dari Word** — Gunakan `office_read` untuk baca baris-baris yang belum dibaca dari `laporan 1l5g sesi 1 2025-26.docx`:
   - `tbl[1]/tr[10]` hingga `tbl[1]/tr[18]` (baris 8-16, termasuk kemungkinan baris JUMLAH)
   - `tbl[2]/tr[3]` hingga `tbl[2]/tr[8]` (baris 1-6 Jadual 2)
   - Ekstrak: tc[2]=kod, tc[3]=lulusan, tc[4]=A, tc[6]=B, tc[8]=C, tc[10]=D, tc[12]=E, tc[14]=F, tc[16]=jumlahKerja, tc[18]=respond
2. **Tambah data ke `data.js`** — Tambah array `laporanSesi1Data` dengan semua rekod program yang diekstrak
3. **Tambah fungsi pembantu ke `data.js`** — Tambah `getLaporanKPI()` yang mengira jumlah agregat semua program
4. **Tambah sidebar link** dalam `index.html` — item menu baru `id="menu-sesi1"` di bawah bahagian "Maklumat" atau dalam bahagian "Menu Utama"
5. **Tambah section HTML** dalam `index.html` — div `id="section-sesi1"` dengan `display:none` mengandungi page header, row KPI cards, div chart, dan jadual
6. **Tambah CSS** dalam `style.css` — kelas badge untuk kategori A-F jika diperlukan
7. **Tambah logik `showSection`** — pastikan `section-sesi1` ditambah dalam senarai sections yang disorok/dipapar
8. **Tambah fungsi `renderSesi1()`** dalam blok `<script>` yang membina KPI, chart stacked bar (Chart.js), dan jadual
9. **Panggil `renderSesi1()`** dalam `showSection()` apabila section `sesi1` dipilih (guna `setTimeout` seperti `laporan`)

### Relevant Context

- Array `graduanData` dan fungsi-fungsi pembantu dalam `data.js` — ikut corak yang sama untuk `laporanSesi1Data`
- Fungsi `renderLaporan()` dalam `index.html` baris ~346 — ikut corak yang sama untuk `renderSesi1()`
- Fungsi `showSection()` dalam `index.html` baris ~416 — perlu tambah `sesi1` dalam array senarai sections
- Sidebar HTML dalam `index.html` baris ~25 — tambah item menu baru
- Warna untuk kategori A-F: A=#6c757d, B=#28a745, C=#17a2b8, D=#dc3545, E=#fd7e14, F=#007bff

### Warna Kategori 1L5G

```
A (Kerja Tak Ikut Bidang) = #6c757d (kelabu)
B (Kerja Ikut Bidang)     = #28a745 (hijau)
C (Menunggu Penempatan)   = #17a2b8 (teal)
D (Belum Bekerja)         = #dc3545 (merah)
E (Usahawan)              = #fd7e14 (oren)
F (Lanjut Pengajian)      = #007bff (biru)
```

---

## Urutan Implementasi

Sub-task boleh dilakukan mengikut urutan:
1. Sub-Task 1 (Carian) — mudah, perubahan kecil
2. Sub-Task 2 (Eksport CSV) — mudah, perubahan kecil
3. Sub-Task 3 (Section Sesi 1) — lebih besar, perlu baca data Word dahulu

Setiap sub-task perlu disemak dan diluluskan sebelum meneruskan ke sub-task seterusnya.
