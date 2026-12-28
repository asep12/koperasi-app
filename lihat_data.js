/**
 * ============================================================
 * LIHAT DATA — lihat_data.js
 * ============================================================
 * Data untuk menu "Lihat Data". Semuanya HANYA MEMBACA:
 *
 * - apiDataPerBulan   pembayaran semua anggota Januari–Desember + tagihan yang belum dibayar
 * - apiBukuAnggota    buku satu anggota: semua uang masuk/keluar dengan saldo berjalan
 * - apiDaftarPinjaman semua pinjaman: dibayar, sisa, angsuran, perkiraan lunas
 * - ringkasanKasBulanan_  kas masuk/keluar/saldo akhir tiap bulan (dipakai apiMutasiKas)
 * ============================================================
 */

const BAGIAN_BAYAR = ['pokok', 'wajib', 'sukarela', 'angsuran', 'jasa'];

function barisBerlaku_(r) { return r.status_lock !== STATUS_LOCK.VOID; }

/** Tahun-tahun yang punya data di sheet itu + tahun buku aktif, terbaru di atas. */
function daftarTahunData_(daftarSheet) {
  const ada = {};
  ada[getTahunAktif() || new Date().getFullYear()] = true;
  daftarSheet.forEach(function(s) {
    sheetToObjects(s).forEach(function(r) { if (barisBerlaku_(r) && Number(r.tahun)) ada[Number(r.tahun)] = true; });
  });
  return Object.keys(ada).map(Number).sort(function(a, b) { return b - a; });
}

/**
 * Tagihan yang belum dibayar SEMUA anggota: id_anggota → bulan → { pokok, …, jumlah }.
 * Aturannya sama dengan Bayar Tagihan (apiTunggakan): Januari s.d. bulan berjalan tahun buku aktif.
 */
function tagihanBelumDibayar_() {
  const periode = periodeBawaan_(), hasil = {}, masuk = {};
  sheetToObjects(SHEET.ANGGOTA).forEach(function(a) { masuk[String(a.id_anggota)] = a.tanggal_masuk; });
  for (let b = 1; b <= periode.bulan; b++) {
    hitungTagihanBulanan(periode.tahun, b, null, true).baris.forEach(function(t) {
      if (belumJadiAnggota_(masuk[t.id], periode.tahun, b)) return;
      const r = sisaDariTagihan_(t);
      if (r) (hasil[t.id] = hasil[t.id] || {})[b] = r;
    });
  }
  return hasil;
}

/** @param {Object} f { tahun } */
function apiDataPerBulan(f) {
  requireRole(['admin', 'operator']);
  MODE_SENYAP = true;
  const periode = periodeBawaan_(), kini = new Date();
  const tahun = Number(f && f.tahun) || periode.tahun;
  const isi = {};
  const tambah = function(r, bagian, nilai) {
    if (Number(r.tahun) !== tahun || !barisBerlaku_(r) || !Number(nilai)) return;
    const id = String(r.id_anggota), b = Number(r.bulan);
    isi[id] = isi[id] || {};
    isi[id][b] = isi[id][b] || {};
    isi[id][b][bagian] = (isi[id][b][bagian] || 0) + Number(nilai);
  };
  sheetToObjects(SHEET.SIMPANAN).forEach(function(r) { tambah(r, String(r.jenis_simpanan), r.jumlah_setoran); });
  sheetToObjects(SHEET.ANGSURAN).forEach(function(r) {
    tambah(r, 'angsuran', r.angsuran_pokok);
    tambah(r, 'jasa', r.jasa);
  });

  const aktif = tahun === periode.tahun, belum = aktif ? tagihanBelumDibayar_() : {};
  const baris = sheetToObjects(SHEET.ANGGOTA).map(function(a) {
    const id = String(a.id_anggota);
    return { id: id, nama: String(a.nama), status: String(a.status), bayar: isi[id] || {}, belum: belum[id] || {} };
  }).filter(function(a) {
    return Object.keys(a.bayar).length || Object.keys(a.belum).length || (aktif && a.status === 'aktif');
  });
  return { tahun: tahun, tahunAda: daftarTahunData_([SHEET.SIMPANAN, SHEET.ANGSURAN]), baris: baris,
    // tagihan bulan ini belum tentu terlambat; bulan sebelumnya pasti
    bulanBerjalan: aktif && tahun === kini.getFullYear() ? kini.getMonth() + 1 : 13,
    profil: getProfilKoperasi(), tanggal: tglTtd(new Date()) };
}

/**
 * Buku satu anggota, urut dari yang terlama. Saldo akhirnya = saldo di profil.
 * d = perubahan simpanan, u = perubahan sisa pinjaman, masuk/keluar = uang yang diserahkan/diterima.
 */
function apiBukuAnggota(id) {
  requireRole(['admin', 'operator']);
  MODE_SENYAP = true;
  id = String(id || '');
  const a = getAnggota(id);
  if (!a) throw new Error('Anggota tidak ditemukan.');
  const milik = function(r) { return String(r.id_anggota) === id && barisBerlaku_(r); };
  const baris = [];
  const tambah = function(waktu, no, uraian, masuk, keluar, d, u) {
    const t = waktu ? new Date(waktu) : null, sah = t && !isNaN(t.getTime());
    baris.push({ urut: sah ? t.getTime() : 0, no: String(no || ''), tgl: sah ? formatTgl(t) : '',
      tahun: sah ? t.getFullYear() : 0, uraian: uraian, masuk: masuk, keluar: keluar, d: d, u: u });
  };
  const n = function(v) { return Number(v) || 0; };
  const bulanTagihan = function(r) { return NAMA_BULAN_PANJANG[n(r.bulan) - 1] ? ' ' + NAMA_BULAN_PANJANG[n(r.bulan) - 1] + ' ' + r.tahun : ''; };

  getRowsByFilter(SHEET.SALDO_AWAL, milik).forEach(function(r) {
    const jenis = JENIS_SALDO_AWAL_SIMPANAN[r.jenis];
    if (jenis && !isSaldoAwalSalinan(r)) tambah(null, '', 'Saldo awal simpanan ' + jenis, 0, 0, n(r.nominal), 0);
  });
  getRowsByFilter(SHEET.SIMPANAN, milik).forEach(function(r) {
    tambah(r.tanggal, r.id_transaksi, 'Simpanan ' + r.jenis_simpanan + (r.jenis_simpanan === 'wajib' ? bulanTagihan(r) : ''),
      n(r.jumlah_setoran), 0, n(r.jumlah_setoran), 0);
  });
  getRowsByFilter(SHEET.PENGAMBILAN, milik).forEach(function(r) {
    if (r.status_approval !== 'APPROVED') return;
    tambah(r.tanggal, r.id_pengambilan, 'Penarikan simpanan ' + (r.jenis_simpanan || 'sukarela'),
      0, n(r.jumlah), -n(r.jumlah), 0);
  });
  getRowsByFilter(SHEET.JASA_SUKARELA, milik).forEach(function(r) {
    if (r.status_posting !== 'POSTED') return;
    tambah(new Date(n(r.tahun), n(r.bulan), 0, 23), r.id, 'Jasa simpanan sukarela' + bulanTagihan(r) + ' (menambah saldo)',
      0, 0, n(r.nominal_jasa), 0);
  });
  const lama = {};   // pinjaman cara lama: sisanya termasuk jasa
  getRowsByFilter(SHEET.PINJAMAN, milik).forEach(function(p) {
    const menurun = isJasaMenurun(p), pindahan = String(p.keterangan || '').indexOf('MIGRASI') === 0;
    if (!menurun) lama[String(p.id_pinjaman)] = true;
    tambah(p.tanggal, p.id_pinjaman, pindahan ? 'Pinjaman lama (pindahan dari Excel)'
      : String(p.id_induk || '') ? 'Tambahan pinjaman' : 'Pinjaman baru',
      0, pindahan ? 0 : n(p.nominal), 0, menurun ? n(p.nominal) : n(p.total_tagihan));
  });
  getRowsByFilter(SHEET.ANGSURAN, milik).forEach(function(r) {
    tambah(r.tanggal, r.id_angsuran, 'Angsuran' + bulanTagihan(r) + (n(r.jasa) ? ' (termasuk jasa ' + formatRupiah(r.jasa) + ')' : ''),
      n(r.total_bayar), 0, 0, -(lama[String(r.id_pinjaman)] ? n(r.total_bayar) : n(r.angsuran_pokok)));
  });

  // Hari yang sama: pinjaman dulu baru angsurannya, simpanan dulu baru penarikannya
  baris.forEach(function(b, i) { b.i = i; });
  const hari = function(b) { return Math.floor((b.urut + 7 * 3600000) / 86400000); };
  baris.sort(function(x, y) {
    return (hari(x) - hari(y)) || ((x.u > 0 || x.d > 0 ? 0 : 1) - (y.u > 0 || y.d > 0 ? 0 : 1)) || (x.i - y.i);
  });
  let saldo = 0, utang = 0;
  baris.forEach(function(b) {
    saldo += b.d; utang += b.u;
    b.saldo = saldo; b.utang = utang;
    delete b.i; delete b.urut; delete b.d; delete b.u;
  });
  return { id: id, nama: String(a.nama), status: String(a.status), baris: baris, saldo: saldo, utang: utang,
    profil: getProfilKoperasi(), tanggal: tglTtd(new Date()) };
}

/** Semua pinjaman (tambahan digabung ke induknya) dengan perkiraan bulan lunas. */
function apiDaftarPinjaman() {
  requireRole(['admin', 'operator']);
  MODE_SENYAP = true;
  const periode = periodeBawaan_(), nama = {}, bayar = {};
  sheetToObjects(SHEET.ANGGOTA).forEach(function(a) { nama[String(a.id_anggota)] = String(a.nama); });
  getRowsByFilter(SHEET.ANGSURAN, barisBerlaku_).forEach(function(r) {
    const b = bayar[String(r.id_pinjaman)] = bayar[String(r.id_pinjaman)] || { jasa: 0 };
    b.jasa += Number(r.jasa) || 0;
  });
  const baris = getRowsByFilter(SHEET.PINJAMAN, function(p) {
    return barisBerlaku_(p) && !String(p.id_induk || '');
  }).map(function(p) {
    const id = String(p.id_pinjaman), menurun = isJasaMenurun(p), sisa = getSisaPinjaman(id);
    const total = menurun ? getBarisPokokPinjaman(id).reduce(function(s, r) { return s + (Number(r.nominal) || 0); }, 0)
      : Number(p.total_tagihan) || 0;
    const b = { id: id, id_anggota: String(p.id_anggota), nama: nama[String(p.id_anggota)] || String(p.id_anggota),
      tgl: formatTgl(p.tanggal), status: sisa > 0 ? 'aktif' : 'lunas', total: total, dibayar: total - sisa, sisa: Math.max(0, sisa),
      jasa: bayar[id] ? bayar[id].jasa : 0, angsuran: 0, lunas: '' };
    if (sisa > 0) {
      b.angsuran = Math.min(Number(p.angsuran_perbulan) || 0, sisa);
      if (b.angsuran > 0) {
        const r = rincianAngsuranBulan(p, periode.tahun, periode.bulan);
        const mulai = periode.tahun * 12 + periode.bulan - 1 + (r && (r.sudah || r.baru) ? 1 : 0);
        const akhir = mulai + Math.ceil(sisa / b.angsuran) - 1;
        b.lunas = NAMA_BULAN_PANJANG[akhir % 12] + ' ' + Math.floor(akhir / 12);
      }
    }
    return b;
  });
  return { baris: baris, profil: getProfilKoperasi(), tanggal: tglTtd(new Date()) };
}

/** Kas masuk, keluar, dan saldo akhir tiap bulan. Saldo akhir terakhir = saldo kas saat ini. */
function ringkasanKasBulanan_(tahun) {
  const bulan = [];
  for (let b = 1; b <= 12; b++) bulan.push({ bulan: b, masuk: 0, keluar: 0 });
  let saldo = sumKolom(SHEET.SALDO_AWAL, 'nominal', function(r) { return r.jenis === 'kas' && !isSaldoAwalSalinan(r); });
  sheetToObjects(SHEET.KAS).forEach(function(k) {
    if (!barisBerlaku_(k)) return;
    const masuk = Number(k.masuk) || 0, keluar = Number(k.keluar) || 0;
    if (Number(k.tahun) < tahun) saldo += masuk - keluar;
    const b = Number(k.tahun) === tahun && bulan[Number(k.bulan) - 1];
    if (b) { b.masuk += masuk; b.keluar += keluar; }
  });
  const awal = saldo;
  bulan.forEach(function(b) { saldo += b.masuk - b.keluar; b.saldo = saldo; });
  return { saldoAwal: awal, bulan: bulan };
}
