// ============================================================
// stok-app.js – Vue.js Logic untuk Halaman Stok Bahan Ajar
// Tugas Praktik 2 · Universitas Terbuka
// ============================================================

var stokApp = new Vue({
  el: '#stok-app',

  // ─────────────────────────────────────────────
  // DATA PROPERTIES
  // ─────────────────────────────────────────────
  data: {
    // Referensi data dummy
    upbjjList: upbjjList,
    kategoriList: kategoriList,
    stokBahanAjar: stokBahanAjar.map(function (item) {
      return Object.assign({}, item); // shallow copy agar tidak mutable langsung
    }),

    // ── Filter & Sort ──
    filter: {
      upbjj: '',
      kategori: '',
      hanyaMenipis: false,
      hanyaKosong: false,
    },
    sort: {
      field: '',
      dir: 'asc',
    },

    // ── Form Tambah ──
    showFormTambah: false,
    formTambah: {
      kode: '', judul: '', kategori: '', upbjj: '',
      lokasiRak: '', qty: 0, safety: 0, harga: 0, catatanHTML: '',
    },
    errors: {},

    // ── Form Edit ──
    showFormEdit: false,
    formEdit: {},
    errorsEdit: {},
    editTargetId: null,

    // ── Toast ──
    toast: { show: false, pesan: '' },
    toastTimer: null,

    // ── Watcher log (untuk demonstrasi watcher) ──
    watchLog: [],
  },

  // ─────────────────────────────────────────────
  // COMPUTED PROPERTIES
  // ─────────────────────────────────────────────
  computed: {
    /**
     * Daftar stok setelah filter dan sort diterapkan.
     * Menggunakan computed agar tidak recompute kecuali data/filter berubah.
     */
    stokFiltered: function () {
      var vm = this;
      var hasil = vm.stokBahanAjar.filter(function (item) {
        // Filter UT-Daerah
        if (vm.filter.upbjj && item.upbjj !== vm.filter.upbjj) return false;
        // Filter Kategori (dependent: hanya aktif jika UT-Daerah dipilih)
        if (vm.filter.upbjj && vm.filter.kategori && item.kategori !== vm.filter.kategori) return false;
        // Filter hanya menipis (qty < safety)
        if (vm.filter.hanyaMenipis && !(item.qty < item.safety && item.qty > 0)) return false;
        // Filter hanya kosong (qty = 0)
        if (vm.filter.hanyaKosong && item.qty !== 0) return false;
        return true;
      });

      // Sort
      if (vm.sort.field) {
        var field = vm.sort.field;
        var dir = vm.sort.dir;
        hasil = hasil.slice().sort(function (a, b) {
          var valA = a[field];
          var valB = b[field];
          if (typeof valA === 'string') valA = valA.toLowerCase();
          if (typeof valB === 'string') valB = valB.toLowerCase();
          if (valA < valB) return dir === 'asc' ? -1 : 1;
          if (valA > valB) return dir === 'asc' ? 1 : -1;
          return 0;
        });
      }

      return hasil;
    },

    /** Ringkasan total data */
    totalStok: function () { return this.stokBahanAjar.length; },

    jumlahAman: function () {
      return this.stokBahanAjar.filter(function (i) { return i.qty >= i.safety; }).length;
    },

    jumlahMenipis: function () {
      return this.stokBahanAjar.filter(function (i) { return i.qty < i.safety && i.qty > 0; }).length;
    },

    jumlahKosong: function () {
      return this.stokBahanAjar.filter(function (i) { return i.qty === 0; }).length;
    },
  },

  // ─────────────────────────────────────────────
  // WATCHERS
  // ─────────────────────────────────────────────
  watch: {
    /**
     * Watcher 1: Pantau perubahan filter UT-Daerah.
     * Ketika UT-Daerah berubah, reset filter kategori (dependent option).
     */
    'filter.upbjj': function (newVal, oldVal) {
      if (newVal !== oldVal) {
        this.filter.kategori = '';
        this.watchLog.push('[Watcher] filter.upbjj berubah: "' + oldVal + '" → "' + newVal + '". Kategori di-reset.');
        console.log(this.watchLog[this.watchLog.length - 1]);
      }
    },

    /**
     * Watcher 2: Pantau checkbox hanyaKosong.
     * Jika aktif, nonaktifkan hanyaMenipis agar tidak konflik.
     */
    'filter.hanyaKosong': function (newVal) {
      if (newVal) {
        this.filter.hanyaMenipis = false;
        this.watchLog.push('[Watcher] filter.hanyaKosong diaktifkan. filter.hanyaMenipis di-nonaktifkan.');
        console.log(this.watchLog[this.watchLog.length - 1]);
      }
    },

    /**
     * Watcher 3: Pantau checkbox hanyaMenipis.
     * Jika aktif, nonaktifkan hanyaKosong agar tidak konflik.
     */
    'filter.hanyaMenipis': function (newVal) {
      if (newVal) {
        this.filter.hanyaKosong = false;
        this.watchLog.push('[Watcher] filter.hanyaMenipis diaktifkan. filter.hanyaKosong di-nonaktifkan.');
        console.log(this.watchLog[this.watchLog.length - 1]);
      }
    },

    /**
     * Watcher 4: Pantau jumlah stok kosong.
     * Tampilkan peringatan console jika ada stok baru yang menjadi kosong.
     */
    jumlahKosong: function (newVal, oldVal) {
      if (newVal > oldVal) {
        var msg = '[Watcher] PERINGATAN: Terdapat ' + newVal + ' item dengan stok kosong!';
        this.watchLog.push(msg);
        console.warn(msg);
      }
    },
  },

  // ─────────────────────────────────────────────  // LIFECYCLE HOOKS
  // ─────────────────────────────────────────────
  mounted: function () {
    lucide.createIcons();
  },
  updated: function () {
    lucide.createIcons();
  },

  // ─────────────────────────────────────────────  // METHODS
  // ─────────────────────────────────────────────
  methods: {
    /** Format angka ke Rupiah */
    formatRupiah: function (angka) {
      return 'Rp ' + Number(angka).toLocaleString('id-ID');
    },

    /** Toggle arah sort; jika field sama, flip arah; jika beda, set asc */
    toggleSort: function (field) {
      if (this.sort.field === field) {
        this.sort.dir = this.sort.dir === 'asc' ? 'desc' : 'asc';
      } else {
        this.sort.field = field;
        this.sort.dir = 'asc';
      }
    },

    /** Reset semua filter ke kondisi awal */
    resetFilter: function () {
      this.filter.upbjj = '';
      this.filter.kategori = '';
      this.filter.hanyaMenipis = false;
      this.filter.hanyaKosong = false;
      this.sort.field = '';
      this.sort.dir = 'asc';
    },

    // ── Tambah Bahan Ajar ──────────────────────
    bukaFormTambah: function () {
      this.resetFormTambah();
      this.errors = {};
      this.showFormTambah = true;
    },

    tutupFormTambah: function () {
      this.showFormTambah = false;
    },

    resetFormTambah: function () {
      this.formTambah = {
        kode: '', judul: '', kategori: '', upbjj: '',
        lokasiRak: '', qty: 0, safety: 1, harga: 0, catatanHTML: '',
      };
    },

    validasiTambah: function () {
      var f = this.formTambah;
      var err = {};
      if (!f.kode.trim())         err.kode      = 'Kode mata kuliah wajib diisi.';
      else if (this.stokBahanAjar.some(function (i) { return i.kode === f.kode.trim(); }))
                                   err.kode      = 'Kode sudah ada.';
      if (!f.judul.trim())         err.judul     = 'Judul wajib diisi.';
      if (!f.kategori)             err.kategori  = 'Kategori wajib dipilih.';
      if (!f.upbjj)                err.upbjj     = 'UT-Daerah wajib dipilih.';
      if (!f.lokasiRak.trim())     err.lokasiRak = 'Lokasi rak wajib diisi.';
      if (f.qty === '' || f.qty < 0)  err.qty    = 'Stok tidak boleh negatif.';
      if (!f.safety || f.safety < 1)  err.safety = 'Safety stock minimal 1.';
      if (!f.harga || f.harga <= 0)   err.harga  = 'Harga harus lebih dari 0.';
      return err;
    },

    simpanTambah: function () {
      var err = this.validasiTambah();
      this.errors = err;
      if (Object.keys(err).length > 0) return;

      var newId = this.stokBahanAjar.length > 0
        ? Math.max.apply(null, this.stokBahanAjar.map(function (i) { return i.id; })) + 1
        : 1;

      this.stokBahanAjar.push({
        id: newId,
        kode:        this.formTambah.kode.trim().toUpperCase(),
        judul:       this.formTambah.judul.trim(),
        kategori:    this.formTambah.kategori,
        upbjj:       this.formTambah.upbjj,
        lokasiRak:   this.formTambah.lokasiRak.trim().toUpperCase(),
        qty:         Number(this.formTambah.qty),
        safety:      Number(this.formTambah.safety),
        harga:       Number(this.formTambah.harga),
        catatanHTML: this.formTambah.catatanHTML,
      });

      this.showFormTambah = false;
      this.tampilkanToast('Bahan ajar berhasil ditambahkan! ✔');
    },

    // ── Edit Bahan Ajar ────────────────────────
    bukaFormEdit: function (item) {
      this.formEdit = Object.assign({}, item); // copy agar tidak langsung mutate
      this.errorsEdit = {};
      this.editTargetId = item.id;
      this.showFormEdit = true;
    },

    tutupFormEdit: function () {
      this.showFormEdit = false;
    },

    validasiEdit: function () {
      var f = this.formEdit;
      var err = {};
      if (!f.lokasiRak || !f.lokasiRak.trim()) err.lokasiRak = 'Lokasi rak wajib diisi.';
      if (f.qty === '' || f.qty < 0)            err.qty       = 'Stok tidak boleh negatif.';
      if (!f.safety || f.safety < 1)            err.safety    = 'Safety stock minimal 1.';
      if (!f.harga || f.harga <= 0)             err.harga     = 'Harga harus lebih dari 0.';
      return err;
    },

    simpanEdit: function () {
      var err = this.validasiEdit();
      this.errorsEdit = err;
      if (Object.keys(err).length > 0) return;

      var idx = this.stokBahanAjar.findIndex(function (i) { return i.id === this.editTargetId; }, this);
      if (idx !== -1) {
        Vue.set(this.stokBahanAjar, idx, Object.assign({}, this.formEdit, {
          lokasiRak:   this.formEdit.lokasiRak.trim().toUpperCase(),
          qty:         Number(this.formEdit.qty),
          safety:      Number(this.formEdit.safety),
          harga:       Number(this.formEdit.harga),
        }));
      }

      this.showFormEdit = false;
      this.tampilkanToast('Data stok berhasil diperbarui! ✔');
    },

    // ── Toast ──────────────────────────────────
    tampilkanToast: function (pesan) {
      var vm = this;
      if (vm.toastTimer) clearTimeout(vm.toastTimer);
      vm.toast.pesan = pesan;
      vm.toast.show  = true;
      vm.toastTimer  = setTimeout(function () { vm.toast.show = false; }, 3000);
    },
  },
});
