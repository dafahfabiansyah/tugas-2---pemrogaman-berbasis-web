// ============================================================
// DATA DUMMY - Tugas Praktik 2 Vue.js
// Universitas Terbuka - Sistem SITTA
// ============================================================

const upbjjList = [
  { kode: "UPBJJ-UT Jakarta",     nama: "UPBJJ-UT Jakarta",     ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-UT Bandung",     nama: "UPBJJ-UT Bandung",     ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-UT Surabaya",    nama: "UPBJJ-UT Surabaya",    ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-UT Yogyakarta",  nama: "UPBJJ-UT Yogyakarta",  ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-UT Semarang",    nama: "UPBJJ-UT Semarang",    ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-UT Medan",       nama: "UPBJJ-UT Medan",       ekspedisi: ["JNE Regular"] },
  { kode: "UPBJJ-UT Makassar",    nama: "UPBJJ-UT Makassar",    ekspedisi: ["JNE Regular", "JNE Express"] },
  { kode: "UPBJJ-UT Denpasar",    nama: "UPBJJ-UT Denpasar",    ekspedisi: ["JNE Regular"] },
];

const kategoriList = [
  "Ilmu Sosial",
  "Ekonomi",
  "Teknologi",
  "Pendidikan",
  "Hukum",
  "Matematika & IPA",
];

const stokBahanAjar = [
  {
    id: 1,
    kode: "ADBI4330",
    judul: "Administrasi Perkantoran",
    kategori: "Ilmu Sosial",
    upbjj: "UPBJJ-UT Jakarta",
    lokasiRak: "RAK-A01",
    qty: 120,
    safety: 50,
    harga: 75000,
    catatanHTML: "Edisi terbaru <b>2023</b>. Kondisi baik."
  },
  {
    id: 2,
    kode: "EKMA4111",
    judul: "Pengantar Bisnis",
    kategori: "Ekonomi",
    upbjj: "UPBJJ-UT Jakarta",
    lokasiRak: "RAK-B02",
    qty: 30,
    safety: 50,
    harga: 85000,
    catatanHTML: "Stok <span style='color:orange'>menipis</span>, segera re-order."
  },
  {
    id: 3,
    kode: "MSIM4301",
    judul: "Sistem Informasi Manajemen",
    kategori: "Teknologi",
    upbjj: "UPBJJ-UT Bandung",
    lokasiRak: "RAK-C03",
    qty: 0,
    safety: 30,
    harga: 90000,
    catatanHTML: "Stok <b>habis</b>. Perlu pemesanan segera."
  },
  {
    id: 4,
    kode: "PDGK4201",
    judul: "Pembelajaran PKn di SD",
    kategori: "Pendidikan",
    upbjj: "UPBJJ-UT Yogyakarta",
    lokasiRak: "RAK-D01",
    qty: 75,
    safety: 40,
    harga: 65000,
    catatanHTML: "Kondisi baik, edisi revisi <b>2022</b>."
  },
  {
    id: 5,
    kode: "HKUM4101",
    judul: "Pengantar Hukum Indonesia",
    kategori: "Hukum",
    upbjj: "UPBJJ-UT Surabaya",
    lokasiRak: "RAK-E01",
    qty: 55,
    safety: 60,
    harga: 80000,
    catatanHTML: "Edisi revisi terbaru."
  },
  {
    id: 6,
    kode: "MATA4110",
    judul: "Kalkulus I",
    kategori: "Matematika & IPA",
    upbjj: "UPBJJ-UT Semarang",
    lokasiRak: "RAK-F02",
    qty: 200,
    safety: 80,
    harga: 95000,
    catatanHTML: "Stok aman, banyak peminat."
  },
  {
    id: 7,
    kode: "EKMA4210",
    judul: "Akuntansi Keuangan Menengah",
    kategori: "Ekonomi",
    upbjj: "UPBJJ-UT Medan",
    lokasiRak: "RAK-B05",
    qty: 15,
    safety: 40,
    harga: 110000,
    catatanHTML: "Butuh re-order <b>segera</b>."
  },
  {
    id: 8,
    kode: "ISIP4130",
    judul: "Pengantar Ilmu Politik",
    kategori: "Ilmu Sosial",
    upbjj: "UPBJJ-UT Makassar",
    lokasiRak: "RAK-A03",
    qty: 90,
    safety: 45,
    harga: 70000,
    catatanHTML: "Edisi cetak <b>2021</b>, kondisi baik."
  },
  {
    id: 9,
    kode: "PDGK4502",
    judul: "Pengembangan Kurikulum",
    kategori: "Pendidikan",
    upbjj: "UPBJJ-UT Denpasar",
    lokasiRak: "RAK-D04",
    qty: 0,
    safety: 25,
    harga: 72000,
    catatanHTML: "Habis stok, dalam proses cetak ulang."
  },
  {
    id: 10,
    kode: "MSIM4206",
    judul: "Analisis Perancangan Sistem Informasi",
    kategori: "Teknologi",
    upbjj: "UPBJJ-UT Bandung",
    lokasiRak: "RAK-C07",
    qty: 60,
    safety: 50,
    harga: 98000,
    catatanHTML: "Kondisi baik, cetak <b>2023</b>."
  },
  {
    id: 11,
    kode: "EKMA4370",
    judul: "Kewirausahaan",
    kategori: "Ekonomi",
    upbjj: "UPBJJ-UT Jakarta",
    lokasiRak: "RAK-B08",
    qty: 45,
    safety: 50,
    harga: 88000,
    catatanHTML: "Stok mulai menipis."
  },
  {
    id: 12,
    kode: "HKUM4203",
    judul: "Hukum Perdata",
    kategori: "Hukum",
    upbjj: "UPBJJ-UT Surabaya",
    lokasiRak: "RAK-E03",
    qty: 100,
    safety: 40,
    harga: 85000,
    catatanHTML: "Stok mencukupi."
  },
];

// Data paket bahan ajar untuk tracking DO
const paketBahanAjar = [
  {
    kodePaket: "PKT-FHISIP-01",
    namaPaket: "Paket Semester 1 - Ilmu Administrasi Bisnis",
    harga: 350000,
    isi: [
      { kode: "ADBI4330", judul: "Administrasi Perkantoran" },
      { kode: "ISIP4130", judul: "Pengantar Ilmu Politik" },
      { kode: "EKMA4111", judul: "Pengantar Bisnis" },
    ]
  },
  {
    kodePaket: "PKT-FEKON-01",
    namaPaket: "Paket Semester 1 - Manajemen",
    harga: 420000,
    isi: [
      { kode: "EKMA4111", judul: "Pengantar Bisnis" },
      { kode: "EKMA4210", judul: "Akuntansi Keuangan Menengah" },
      { kode: "EKMA4370", judul: "Kewirausahaan" },
    ]
  },
  {
    kodePaket: "PKT-FKIP-01",
    namaPaket: "Paket Semester 1 - PGSD",
    harga: 280000,
    isi: [
      { kode: "PDGK4201", judul: "Pembelajaran PKn di SD" },
      { kode: "PDGK4502", judul: "Pengembangan Kurikulum" },
    ]
  },
  {
    kodePaket: "PKT-FMIPA-01",
    namaPaket: "Paket Semester 1 - Matematika",
    harga: 310000,
    isi: [
      { kode: "MATA4110", judul: "Kalkulus I" },
      { kode: "MSIM4301", judul: "Sistem Informasi Manajemen" },
    ]
  },
  {
    kodePaket: "PKT-FHKUM-01",
    namaPaket: "Paket Semester 1 - Ilmu Hukum",
    harga: 390000,
    isi: [
      { kode: "HKUM4101", judul: "Pengantar Hukum Indonesia" },
      { kode: "HKUM4203", judul: "Hukum Perdata" },
      { kode: "ISIP4130", judul: "Pengantar Ilmu Politik" },
    ]
  },
  {
    kodePaket: "PKT-FTIK-01",
    namaPaket: "Paket Semester 1 - Sistem Informasi",
    harga: 460000,
    isi: [
      { kode: "MSIM4301", judul: "Sistem Informasi Manajemen" },
      { kode: "MSIM4206", judul: "Analisis Perancangan Sistem Informasi" },
      { kode: "MATA4110", judul: "Kalkulus I" },
    ]
  },
];
