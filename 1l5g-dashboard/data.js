// ================================================================
// data.js — Data Graduan 1L5G POLIMAS (Tracer Study)
// ================================================================

// ── Data Laporan Agregat Sesi 1 2025/26 ───────────────────────
// Sumber: Laporan 1L5G Lulusan Sesi 1 2025/2026 (Jadual 1)
// Lajur: kod, lulusan, A (kerja tak ikut bidang), B (kerja ikut bidang),
//        C (menunggu penempatan), D (belum bekerja), E (usahawan), F (lanjut belajar),
//        jumlahKerja (A+B+C+E+F), respond
const laporanSesi1Data = [
    { kod: "DKA", lulusan: 29, A: 8,  B: 11, C: 0,  D: 5, E: 0, F: 5,  jumlahKerja: 24, respond: 29 },
    { kod: "DPB", lulusan:  5, A: 4,  B:  1, C: 0,  D: 0, E: 0, F: 0,  jumlahKerja:  5, respond:  5 },
    { kod: "DSB", lulusan: 15, A: 4,  B:  8, C: 0,  D: 3, E: 0, F: 0,  jumlahKerja: 12, respond: 15 },
    { kod: "DUB", lulusan: 11, A: 5,  B:  6, C: 0,  D: 0, E: 0, F: 0,  jumlahKerja: 11, respond: 11 },
    { kod: "DEE", lulusan: 21, A: 6,  B: 10, C: 0,  D: 4, E: 0, F: 1,  jumlahKerja: 17, respond: 21 },
    { kod: "DEP", lulusan:  4, A: 2,  B:  2, C: 0,  D: 0, E: 0, F: 0,  jumlahKerja:  4, respond:  4 },
    { kod: "DET", lulusan: 22, A: 5,  B: 12, C: 1,  D: 1, E: 0, F: 3,  jumlahKerja: 21, respond: 22 },
    { kod: "DEM", lulusan:  7, A: 0,  B:  3, C: 1,  D: 1, E: 0, F: 2,  jumlahKerja:  6, respond:  7 },
    { kod: "DJL", lulusan:  5, A: 1,  B:  3, C: 1,  D: 0, E: 0, F: 0,  jumlahKerja:  5, respond:  5 },
    { kod: "DMK", lulusan:  8, A: 1,  B:  5, C: 0,  D: 1, E: 0, F: 1,  jumlahKerja:  7, respond:  8 },
    { kod: "DTP", lulusan:  6, A: 1,  B:  2, C: 1,  D: 0, E: 0, F: 2,  jumlahKerja:  6, respond:  6 },
    { kod: "DAT", lulusan: 14, A: 6,  B:  3, C: 2,  D: 1, E: 0, F: 2,  jumlahKerja: 13, respond: 14 },
    { kod: "DPR", lulusan: 41, A: 12, B: 12, C: 12, D: 2, E: 0, F: 3,  jumlahKerja: 39, respond: 41 },
    { kod: "DDT", lulusan: 29, A: 8,  B:  6, C: 2,  D: 7, E: 0, F: 6,  jumlahKerja: 22, respond: 29 },
];

function getLaporanKPI() {
    const totals = { lulusan: 0, A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, jumlahKerja: 0, respond: 0 };
    laporanSesi1Data.forEach(r => {
        totals.lulusan    += r.lulusan;
        totals.A          += r.A;
        totals.B          += r.B;
        totals.C          += r.C;
        totals.D          += r.D;
        totals.E          += r.E;
        totals.F          += r.F;
        totals.jumlahKerja+= r.jumlahKerja;
        totals.respond    += r.respond;
    });
    return totals;
}


const graduanData = [
    // --- Bekerja ---
    { nama: "Ahmad Firdaus bin Zakaria",    program: "Diploma Kejuruteraan Mekanikal",    tahun: 2024, status: "Bekerja",         majikan: "Perodua Sdn Bhd",         gaji: 2200 },
    { nama: "Siti Nurhaliza bt Hamdan",     program: "Diploma Teknologi Maklumat",         tahun: 2024, status: "Bekerja",         majikan: "Sapura Industrial Bhd",   gaji: 2100 },
    { nama: "Mohd Hafiz bin Ramli",         program: "Diploma Kejuruteraan Elektrik",      tahun: 2024, status: "Bekerja",         majikan: "TNB Bhd",                 gaji: 2400 },
    { nama: "Nurul Ain bt Abdullah",        program: "Diploma Perakaunan",                 tahun: 2024, status: "Bekerja",         majikan: "KPMG Malaysia",           gaji: 2000 },
    { nama: "Haziq bin Sulaiman",           program: "Diploma Kejuruteraan Mekanikal",    tahun: 2023, status: "Bekerja",         majikan: "Hicom Bhd",               gaji: 2300 },
    { nama: "Farhana bt Mohd Noor",         program: "Diploma Pelancongan & Hospitaliti", tahun: 2023, status: "Bekerja",         majikan: "Hotel Marriott KL",       gaji: 1900 },
    { nama: "Amirul Hakim bin Yusof",       program: "Diploma Teknologi Maklumat",         tahun: 2023, status: "Bekerja",         majikan: "Telekom Malaysia",        gaji: 2500 },
    { nama: "Nurul Hidayah bt Roslam",      program: "Diploma Kejuruteraan Elektrik",      tahun: 2023, status: "Bekerja",         majikan: "Motorola Solutions",      gaji: 2600 },
    { nama: "Khairul Anwar bin Mat",        program: "Diploma Perakaunan",                 tahun: 2023, status: "Bekerja",         majikan: "Maybank Bhd",             gaji: 2100 },
    { nama: "Sharifah Izzati bt Syed",      program: "Diploma Pelancongan & Hospitaliti", tahun: 2024, status: "Bekerja",         majikan: "Resorts World Genting",   gaji: 1950 },
    { nama: "Irfan Haiqal bin Ibrahim",     program: "Diploma Kejuruteraan Mekanikal",    tahun: 2022, status: "Bekerja",         majikan: "Proton Bhd",              gaji: 2800 },
    { nama: "Nurul Syazwanie bt Kamal",     program: "Diploma Teknologi Maklumat",         tahun: 2022, status: "Bekerja",         majikan: "IBM Malaysia",            gaji: 3200 },
    { nama: "Hafizuddin bin Bakar",         program: "Diploma Kejuruteraan Elektrik",      tahun: 2022, status: "Bekerja",         majikan: "Siemens Malaysia",        gaji: 3000 },
    { nama: "Wan Farah bt Wan Aziz",        program: "Diploma Perakaunan",                 tahun: 2022, status: "Bekerja",         majikan: "PricewaterhouseCoopers",  gaji: 2700 },

    // --- Sambung Belajar ---
    { nama: "Faiz Izwan bin Kassim",        program: "Diploma Kejuruteraan Mekanikal",    tahun: 2024, status: "Sambung Belajar", majikan: "UiTM Shah Alam",          gaji: 0 },
    { nama: "Aisyah bt Mohd Rashid",        program: "Diploma Teknologi Maklumat",         tahun: 2024, status: "Sambung Belajar", majikan: "Universiti Malaya",       gaji: 0 },
    { nama: "Zulaikha bt Ahmad",            program: "Diploma Perakaunan",                 tahun: 2023, status: "Sambung Belajar", majikan: "UITM Perlis",             gaji: 0 },
    { nama: "Muhamad Naqiuddin bin Ali",    program: "Diploma Kejuruteraan Elektrik",      tahun: 2023, status: "Sambung Belajar", majikan: "UTM Johor Bahru",         gaji: 0 },
    { nama: "Nurshahira bt Daud",           program: "Diploma Pelancongan & Hospitaliti", tahun: 2024, status: "Sambung Belajar", majikan: "UUM Sintok",              gaji: 0 },
    { nama: "Hafiz Aiman bin Zainal",       program: "Diploma Teknologi Maklumat",         tahun: 2022, status: "Sambung Belajar", majikan: "USM Pulau Pinang",        gaji: 0 },

    // --- Usahawan ---
    { nama: "Ruzaimi bin Razak",            program: "Diploma Pelancongan & Hospitaliti", tahun: 2023, status: "Usahawan",        majikan: "Ruzaimi Travel & Tours",  gaji: 3500 },
    { nama: "Nik Aliya bt Nik Hassan",      program: "Diploma Perakaunan",                 tahun: 2022, status: "Usahawan",        majikan: "NA Bakery Enterprise",    gaji: 2800 },
    { nama: "Shahrul Nizam bin Ghazali",    program: "Diploma Kejuruteraan Mekanikal",    tahun: 2023, status: "Usahawan",        majikan: "SN Auto Workshop",        gaji: 4000 },
    { nama: "Fariza bt Fauzi",              program: "Diploma Teknologi Maklumat",         tahun: 2024, status: "Usahawan",        majikan: "FarizaTech Solutions",    gaji: 2500 },

    // --- Tidak Bekerja ---
    { nama: "Hafizal bin Musa",             program: "Diploma Kejuruteraan Elektrik",      tahun: 2024, status: "Tidak Bekerja",  majikan: "-",                       gaji: 0 },
    { nama: "Nurul Nabilah bt Zainudin",    program: "Diploma Perakaunan",                 tahun: 2024, status: "Tidak Bekerja",  majikan: "-",                       gaji: 0 },
    { nama: "Azri Hafizi bin Othman",       program: "Diploma Pelancongan & Hospitaliti", tahun: 2023, status: "Tidak Bekerja",  majikan: "-",                       gaji: 0 },
    { nama: "Syamimi bt Shamsul",           program: "Diploma Teknologi Maklumat",         tahun: 2024, status: "Tidak Bekerja",  majikan: "-",                       gaji: 0 },
    { nama: "Mukhriz bin Mustapha",         program: "Diploma Kejuruteraan Mekanikal",    tahun: 2024, status: "Tidak Bekerja",  majikan: "-",                       gaji: 0 },
];

// ── Fungsi Pembantu ────────────────────────────────────────────

function filterData(tahun = "semua", program = "semua") {
    return graduanData.filter(g => {
        const matchTahun   = tahun   === "semua" || g.tahun === parseInt(tahun);
        const matchProgram = program === "semua" || g.program === program;
        return matchTahun && matchProgram;
    });
}

function getStatusCount(data) {
    const counts = { "Bekerja": 0, "Tidak Bekerja": 0, "Sambung Belajar": 0, "Usahawan": 0 };
    data.forEach(g => { if (counts[g.status] !== undefined) counts[g.status]++; });
    return counts;
}

function getByProgram(data) {
    const programs = [...new Set(graduanData.map(g => g.program))];
    const labels   = programs.map(p =>
        p.replace("Diploma ", "")
         .replace("Kejuruteraan ", "K.")
         .replace("Teknologi Maklumat", "IT")
         .replace("Pelancongan & Hospitaliti", "Pelancongan")
    );
    const bekerja  = programs.map(p => data.filter(g => g.program === p && g.status === "Bekerja").length);
    const sambung  = programs.map(p => data.filter(g => g.program === p && g.status === "Sambung Belajar").length);
    const usahawan = programs.map(p => data.filter(g => g.program === p && g.status === "Usahawan").length);
    const tidak    = programs.map(p => data.filter(g => g.program === p && g.status === "Tidak Bekerja").length);
    return { labels, bekerja, sambung, usahawan, tidak };
}

function getTahunList() {
    return [...new Set(graduanData.map(g => g.tahun))].sort((a, b) => b - a);
}

function getProgramList() {
    return [...new Set(graduanData.map(g => g.program))].sort();
}
