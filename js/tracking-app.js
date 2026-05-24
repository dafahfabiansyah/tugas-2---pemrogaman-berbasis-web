// ============================================================
// tracking-app.js – Vue.js Logic untuk Halaman Tracking DO
// Tugas Praktik 2 · Universitas Terbuka
// ============================================================

// Urutan tahap pengiriman
var TAHAP_PENGIRIMAN = [
  'Pesanan Dibuat',
  'Diproses Gudang',
  'Diserahkan ke Ekspedisi',
  'Dalam Pengiriman',
  'Terkirim',
];

var trackingApp = new Vue({
  el: '#tracking-app',

  // ─────────────────────────────────────────────
  // DATA PROPERTIES
  // ─────────────────────────────────────────────
  data: {
    upbjjList:      upbjjList,
    paketBahanAjar: paketBahanAjar,

    // Daftar DO yang sudah dibuat (seed data awal)
    doList: [
      {
        nomorDO:      'DO2025-001',
        nim:          '048100001',
        nama:         'Andi Pratama',
        upbjj:        'UPBJJ-UT Jakarta',
        ekspedisi:    'JNE Regular',
        kodePaket:    'PKT-FEKON-01',
        namaPaket:    'Paket Semester 1 - Manajemen',
        isiBuku: [
          { kode: 'EKMA4111', judul: 'Pengantar Bisnis' },
          { kode: 'EKMA4210', judul: 'Akuntansi Keuangan Menengah' },
          { kode: 'EKMA4370', judul: 'Kewirausahaan' },
        ],
        tanggalKirim: '2025-03-10',
        totalHarga:   420000,
        statusTerakhir: 'Terkirim',
        statusHistory: [
          { status: 'Pesanan Dibuat',           waktu: '10 Mar 2025, 09:00' },
          { status: 'Diproses Gudang',           waktu: '10 Mar 2025, 11:30' },
          { status: 'Diserahkan ke Ekspedisi',   waktu: '11 Mar 2025, 08:00' },
          { status: 'Dalam Pengiriman',          waktu: '11 Mar 2025, 14:00' },
          { status: 'Terkirim',                  waktu: '13 Mar 2025, 10:45' },
        ],
      },
      {
        nomorDO:      'DO2025-002',
        nim:          '048200055',
        nama:         'Siti Rahayu',
        upbjj:        'UPBJJ-UT Bandung',
        ekspedisi:    'JNE Express',
        kodePaket:    'PKT-FKIP-01',
        namaPaket:    'Paket Semester 1 - PGSD',
        isiBuku: [
          { kode: 'PDGK4201', judul: 'Pembelajaran PKn di SD' },
          { kode: 'PDGK4502', judul: 'Pengembangan Kurikulum' },
        ],
        tanggalKirim: '2025-04-02',
        totalHarga:   280000,
        statusTerakhir: 'Dalam Pengiriman',
        statusHistory: [
          { status: 'Pesanan Dibuat',           waktu: '02 Apr 2025, 08:15' },
          { status: 'Diproses Gudang',           waktu: '02 Apr 2025, 10:00' },
          { status: 'Diserahkan ke Ekspedisi',   waktu: '03 Apr 2025, 09:00' },
          { status: 'Dalam Pengiriman',          waktu: '03 Apr 2025, 16:00' },
        ],
      },
      {
        nomorDO:      'DO2025-003',
        nim:          '048300099',
        nama:         'Budi Santoso',
        upbjj:        'UPBJJ-UT Surabaya',
        ekspedisi:    'JNE Regular',
        kodePaket:    'PKT-FTIK-01',
        namaPaket:    'Paket Semester 1 - Sistem Informasi',
        isiBuku: [
          { kode: 'MSIM4301', judul: 'Sistem Informasi Manajemen' },
          { kode: 'MSIM4206', judul: 'Analisis Perancangan Sistem Informasi' },
          { kode: 'MATA4110', judul: 'Kalkulus I' },
        ],
        tanggalKirim: '2025-04-15',
        totalHarga:   460000,
        statusTerakhir: 'Pesanan Dibuat',
        statusHistory: [
          { status: 'Pesanan Dibuat', waktu: '15 Apr 2025, 14:00' },
        ],
      },
    ],

    selectedDO: null,
    searchDO:   '',

    // ── Form DO Baru ──
    showFormDO: false,
    formDO: {
      nim: '', nama: '', upbjj: '', ekspedisi: '',
      kodePaket: '', tanggalKirim: '',
    },
    errDO: {},

    // ── Toast ──
    toast:      { show: false, pesan: '' },
    toastTimer: null,

    // ── Watch log ──
    watchLog: [],
  },

  // ─────────────────────────────────────────────
  // COMPUTED PROPERTIES
  // ─────────────────────────────────────────────
  computed: {
    /** Nomor DO berikutnya berdasarkan tahun berjalan dan sequence */
    nomorDOBaru: function () {
      var tahun = new Date().getFullYear();
      var seqTahunIni = this.doList.filter(function (d) {
        return d.nomorDO.indexOf('DO' + tahun) === 0;
      }).length + 1;
      return 'DO' + tahun + '-' + String(seqTahunIni).padStart(3, '0');
    },

    /** Filter daftar DO berdasarkan pencarian */
    doListFiltered: function () {
      var q = this.searchDO.toLowerCase().trim();
      if (!q) return this.doList;
      return this.doList.filter(function (d) {
        return (
          d.nomorDO.toLowerCase().includes(q) ||
          d.nama.toLowerCase().includes(q) ||
          d.nim.toLowerCase().includes(q)
        );
      });
    },

    /** Paket yang sedang dipilih di form */
    paketDipilih: function () {
      var vm = this;
      if (!vm.formDO.kodePaket) return null;
      return vm.paketBahanAjar.find(function (p) { return p.kodePaket === vm.formDO.kodePaket; }) || null;
    },

    /** Ekspedisi tersedia berdasarkan UT-Daerah dipilih */
    ekspedisiTersedia: function () {
      var vm = this;
      if (!vm.formDO.upbjj) return [];
      var upbjj = vm.upbjjList.find(function (u) { return u.kode === vm.formDO.upbjj; });
      return upbjj ? upbjj.ekspedisi : [];
    },

    /** Summary strip */
    jumlahTerkirim: function () {
      return this.doList.filter(function (d) { return d.statusTerakhir === 'Terkirim'; }).length;
    },

    jumlahProses: function () {
      return this.doList.filter(function (d) { return d.statusTerakhir !== 'Terkirim'; }).length;
    },

    totalNilaiDO: function () {
      return this.doList.reduce(function (acc, d) { return acc + d.totalHarga; }, 0);
    },
  },

  // ─────────────────────────────────────────────
  // WATCHERS
  // ─────────────────────────────────────────────
  watch: {
    /**
     * Watcher 1: Pantau perubahan UT-Daerah di form DO.
     * Ketika UT-Daerah berubah, reset ekspedisi (dependent option).
     */
    'formDO.upbjj': function (newVal, oldVal) {
      if (newVal !== oldVal) {
        this.formDO.ekspedisi = '';
        this.watchLog.push('[Watcher] formDO.upbjj berubah → ekspedisi di-reset.');
        console.log(this.watchLog[this.watchLog.length - 1]);
      }
    },

    /**
     * Watcher 2: Pantau perubahan paket yang dipilih.
     * Log informasi harga paket untuk debugging.
     */
    'formDO.kodePaket': function (newVal) {
      if (newVal) {
        var paket = this.paketDipilih;
        if (paket) {
          var msg = '[Watcher] Paket dipilih: ' + paket.namaPaket + ' – Rp ' + paket.harga.toLocaleString('id-ID');
          this.watchLog.push(msg);
          console.log(msg);
        }
      }
    },

    /**
     * Watcher 3: Pantau jumlah total DO.
     * Setiap DO baru ditambahkan, log ke console.
     */
    'doList.length': function (newVal, oldVal) {
      if (newVal > oldVal) {
        var msg = '[Watcher] DO baru ditambahkan. Total DO sekarang: ' + newVal;
        this.watchLog.push(msg);
        console.log(msg);
      }
    },

    /**
     * Watcher 4: Pantau DO yang sedang dipilih.
     * Saat DO berubah, log status terkini ke console.
     */
    selectedDO: function (newDO) {
      if (newDO) {
        var msg = '[Watcher] DO dipilih: ' + newDO.nomorDO + ' – Status: ' + newDO.statusTerakhir;
        this.watchLog.push(msg);
        console.log(msg);
      }
    },
  },

  // ─────────────────────────────────────────────
  // LIFECYCLE HOOKS
  // ─────────────────────────────────────────────
  mounted: function () {
    lucide.createIcons();
  },
  updated: function () {
    lucide.createIcons();
  },

  // ─────────────────────────────────────────────
  // METHODS
  // ─────────────────────────────────────────────
  methods: {
    formatRupiah: function (angka) {
      return 'Rp ' + Number(angka).toLocaleString('id-ID');
    },

    /** Format date object ke string "DD Mon YYYY, HH:MM" */
    formatWaktu: function (date) {
      var bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
      var d = date.getDate();
      var m = bulan[date.getMonth()];
      var y = date.getFullYear();
      var h = String(date.getHours()).padStart(2, '0');
      var min = String(date.getMinutes()).padStart(2, '0');
      return d + ' ' + m + ' ' + y + ', ' + h + ':' + min;
    },

    pilihDO: function (doItem) {
      this.selectedDO = doItem;
    },

    /** Kelas CSS untuk badge status */
    statusBadgeClass: function (status) {
      if (status === 'Terkirim')          return 'badge-aman';
      if (status === 'Dalam Pengiriman' || status === 'Diserahkan ke Ekspedisi') return 'badge-menipis';
      return 'badge'; // default
    },

    /** Kelas step di stepper (done / active / pending) */
    stepClass: function (idx, history) {
      var last = history.length - 1;
      if (idx < last)  return 'done';
      if (idx === last) return 'active';
      return '';
    },

    /** Maju ke status pengiriman berikutnya */
    updateStatus: function (doItem) {
      var idxSekarang = TAHAP_PENGIRIMAN.indexOf(doItem.statusTerakhir);
      if (idxSekarang === -1 || idxSekarang >= TAHAP_PENGIRIMAN.length - 1) return;

      var statusBaru = TAHAP_PENGIRIMAN[idxSekarang + 1];
      doItem.statusHistory.push({
        status: statusBaru,
        waktu:  this.formatWaktu(new Date()),
      });
      doItem.statusTerakhir = statusBaru;

      // Trigger reactivity agar selectedDO ikut update
      this.selectedDO = Object.assign({}, doItem);
      // Update referensi di doList juga
      var idx = this.doList.findIndex(function (d) { return d.nomorDO === doItem.nomorDO; });
      if (idx !== -1) Vue.set(this.doList, idx, this.selectedDO);

      this.tampilkanToast('Status diperbarui: ' + statusBaru);
    },

    // ── Form DO ───────────────────────────────
    bukaFormDO: function () {
      this.resetFormDO();
      this.errDO = {};
      this.showFormDO = true;
    },

    tutupFormDO: function () {
      this.showFormDO = false;
    },

    resetFormDO: function () {
      this.formDO = {
        nim: '', nama: '', upbjj: '', ekspedisi: '',
        kodePaket: '', tanggalKirim: '',
      };
    },

    setTanggalHariIni: function () {
      var d = new Date();
      var y = d.getFullYear();
      var m = String(d.getMonth() + 1).padStart(2, '0');
      var dd = String(d.getDate()).padStart(2, '0');
      this.formDO.tanggalKirim = y + '-' + m + '-' + dd;
    },

    validasiDO: function () {
      var f = this.formDO;
      var err = {};
      if (!f.nim.trim())           err.nim          = 'NIM wajib diisi.';
      else if (!/^\d{9,12}$/.test(f.nim.trim())) err.nim = 'Format NIM tidak valid (9–12 digit angka).';
      if (!f.nama.trim())          err.nama         = 'Nama wajib diisi.';
      if (!f.upbjj)                err.upbjj        = 'UT-Daerah wajib dipilih.';
      if (f.upbjj && !f.ekspedisi) err.ekspedisi    = 'Ekspedisi wajib dipilih.';
      if (!f.kodePaket)            err.kodePaket    = 'Paket bahan ajar wajib dipilih.';
      if (!f.tanggalKirim)         err.tanggalKirim = 'Tanggal kirim wajib diisi.';
      return err;
    },

    simpanDO: function () {
      var err = this.validasiDO();
      this.errDO = err;
      if (Object.keys(err).length > 0) return;

      var paket   = this.paketDipilih;
      var nomorDO = this.nomorDOBaru;

      this.doList.push({
        nomorDO:       nomorDO,
        nim:           this.formDO.nim.trim(),
        nama:          this.formDO.nama.trim(),
        upbjj:         this.formDO.upbjj,
        ekspedisi:     this.formDO.ekspedisi,
        kodePaket:     paket.kodePaket,
        namaPaket:     paket.namaPaket,
        isiBuku:       paket.isi.slice(),
        tanggalKirim:  this.formDO.tanggalKirim,
        totalHarga:    paket.harga,
        statusTerakhir: 'Pesanan Dibuat',
        statusHistory: [
          {
            status: 'Pesanan Dibuat',
            waktu:  this.formatWaktu(new Date()),
          },
        ],
      });

      this.showFormDO = false;
      this.tampilkanToast('DO ' + nomorDO + ' berhasil dibuat! ✔');
    },

    // ── Toast ─────────────────────────────────
    tampilkanToast: function (pesan) {
      var vm = this;
      if (vm.toastTimer) clearTimeout(vm.toastTimer);
      vm.toast.pesan = pesan;
      vm.toast.show  = true;
      vm.toastTimer  = setTimeout(function () { vm.toast.show = false; }, 3000);
    },
  },
});
