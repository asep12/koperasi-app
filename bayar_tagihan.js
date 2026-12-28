/**
 * ============================================================
 * BAYAR TAGIHAN BULANAN (TUNAI) — bayar_tagihan.js
 * ============================================================
 * Untuk anggota yang membayar tagihan bulanannya sendiri, tidak lewat potong
 * gaji — boleh terlambat dan boleh beberapa bulan sekaligus.
 *
 * - Tagihan bulan yang dibayar menjadi LUNAS (tidak ikut dipotong lagi).
 * - Kas & jurnal memakai tanggal uang DITERIMA; simpanan wajib & angsuran
 *   tetap tercatat untuk bulan tagihannya.
 * - Sukarela rutin masuk saldo pada bulan uang diterima, supaya jasa sukarela
 *   tidak dihitung untuk bulan saat uangnya belum ada.
 * ============================================================
 */

const AWALAN_BAYAR_TUNAI = 'Bayar tunai tagihan ';

function tandaBayarTunai(tahun, bulan) {
  return AWALAN_BAYAR_TUNAI + NAMA_BULAN_PANJANG[bulan - 1] + ' ' + tahun;
}

/** Angsuran yang melunasi tagihan bulannya: potong gaji/generate atau bayar tunai tagihan. */
function isAngsuranTagihan(a) {
  const ket = String(a.keterangan || '');
  return ket.indexOf('Generate otomatis') === 0 || ket.indexOf(AWALAN_BAYAR_TUNAI) === 0;
}

/** Bagian tagihan satu anggota di satu bulan yang BELUM dibayar; null bila tidak ada. */
function sisaTagihanAnggota_(id, tahun, bulan) {
  return sisaDariTagihan_(hitungTagihanBulanan(tahun, bulan, id, true).baris[0]);
}

function sisaDariTagihan_(b) {
  if (!b || b.selesai) return null;
  const s = b.status_proses;
  const r = {
    pokok: s.pokok ? 0 : b.pokok, wajib: s.wajib ? 0 : b.wajib, sukarela: s.sukarela ? 0 : b.sukarela,
    angsuran: s.angsuran ? 0 : b.angsuranPokok, jasa: s.angsuran ? 0 : b.jasa
  };
  r.jumlah = r.pokok + r.wajib + r.sukarela + r.angsuran + r.jasa;
  return r.jumlah > 0 ? r : null;
}

/** Sebelum menjadi anggota (atau mendaftar setelah tgl 10) belum ada tagihan bulan itu. */
function belumJadiAnggota_(tanggalMasuk, tahun, bulan) {
  const masuk = tanggalMasuk ? new Date(tanggalMasuk) : null;
  return !!masuk && !isNaN(masuk.getTime()) && masuk >= new Date(tahun, bulan - 1, 11);
}

/** Daftar bulan yang belum dibayar satu anggota: Januari s.d. bulan berjalan tahun buku aktif. */
function apiTunggakan(id) {
  requireRole(['admin', 'operator']);
  MODE_SENYAP = true;
  const anggota = getAnggota(id);
  if (!anggota) throw new Error('Anggota tidak ditemukan.');
  const periode = periodeBawaan_(), kini = new Date();
  validateTahunAktif(periode.tahun);
  const daftar = [];
  for (let b = 1; b <= periode.bulan; b++) {
    if (belumJadiAnggota_(anggota.tanggal_masuk, periode.tahun, b)) continue;
    const r = sisaTagihanAnggota_(String(id), periode.tahun, b);
    if (!r) continue;
    r.bulan = b;
    r.nama = NAMA_BULAN_PANJANG[b - 1] + ' ' + periode.tahun;
    r.terlambat = periode.tahun < kini.getFullYear() || b < kini.getMonth() + 1;
    daftar.push(r);
  }
  return { tahun: periode.tahun, nama: String(anggota.nama), bulan: daftar };
}

/** Bukukan tagihan bulan-bulan terpilih (urut dari yang terlama). Dipanggil dalam mode tulis massal. */
function bukukanTagihanTunai_(id, tahun, daftarBulan, terima, catatan) {
  const hasil = { baris: [], total: 0, idPertama: '', jumlahTransaksi: 0 };
  daftarBulan.forEach(function(bulan) {
    const nama = NAMA_BULAN_PANJANG[bulan - 1] + ' ' + tahun;
    const r = sisaTagihanAnggota_(id, tahun, bulan);
    if (!r) throw new Error('Tagihan ' + nama + ' sudah dibayar. Pilih ulang nama anggota untuk memuat data terbaru.');
    const ket = tandaBayarTunai(tahun, bulan) + catatan;
    const catat = function(idTransaksi) {
      hasil.idPertama = hasil.idPertama || String(idTransaksi);
      hasil.jumlahTransaksi++;
    };
    ['pokok', 'wajib', 'sukarela'].forEach(function(jenis) {
      if (!r[jenis]) return;
      catat(inputSetoranSimpanan({ id_anggota: id, jenis_simpanan: jenis, jumlah_setoran: r[jenis],
        tanggal: terima, keterangan: ket,
        bulan_tagihan: jenis === 'sukarela' ? null : bulan }).id_transaksi);
    });
    if (r.angsuran + r.jasa > 0) {
      getPinjamanAktif(id).forEach(function(p) {
        const a = rincianAngsuranBulan(p, tahun, bulan);
        if (!a || a.sudah || a.baru || a.pokok + a.jasa === 0) return;
        catat(generateSatuAngsuran(p, tahun, bulan, { tanggal: terima, keterangan: ket }));
      });
    }
    r.bulan = bulan; r.nama = nama;
    hasil.baris.push(r);
    hasil.total += r.jumlah;
  });
  return hasil;
}

/**
 * Bayar tagihan satu anggota untuk satu atau beberapa bulan.
 * @param {Object} d { id_anggota, bulan: [10, 11], tanggal: 'yyyy-mm-dd', keterangan, simpan, total }
 *   simpan=false → hanya menghitung (tidak ada yang ditulis). Jasa bulan berikutnya bisa lebih
 *   kecil bila bulan sebelumnya ikut dibayar, jadi totalnya selalu dihitung dari sini.
 *   total = angka yang dilihat petugas; bila sudah berubah, pembayaran ditolak.
 */
function apiBayarTagihan(d) {
  requireRole(['admin', 'operator']);
  MODE_SENYAP = true;
  const id = String(d && d.id_anggota || ''), anggota = getAnggota(id);
  if (!anggota) throw new Error('Anggota tidak ditemukan.');
  const periode = periodeBawaan_(), tahun = periode.tahun;
  validateTahunAktif(tahun);

  const dipilih = {};
  (d.bulan || []).forEach(function(b) { dipilih[Number(b)] = true; });
  const daftarBulan = Object.keys(dipilih).map(Number).sort(function(a, b) { return a - b; });
  if (!daftarBulan.length) throw new Error('Pilih minimal satu bulan yang dibayar.');
  daftarBulan.forEach(function(b) {
    if (!(b >= 1 && b <= periode.bulan)) throw new Error('Bulan yang dipilih belum bisa dibayar.');
  });

  // ---------- TANGGAL UANG DITERIMA ----------
  const kini = new Date();
  let terima = kini;
  if (d.tanggal) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d.tanggal));
    if (!m) throw new Error('Tanggal diterima tidak valid.');
    terima = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12);
    const besok = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate() + 1);
    if (terima >= besok) throw new Error('Tanggal diterima tidak boleh setelah hari ini.');
    if (terima.getFullYear() < tahun) throw new Error('Tanggal diterima harus di tahun ' + tahun + ' atau sesudahnya.');
  }
  let catatan = d.keterangan ? ' — ' + String(d.keterangan).trim() : '';
  if (terima.getFullYear() > tahun) {
    // Tagihan tahun lama dibayar awal tahun baru sebelum tutup buku → masuk buku per 31 Desember
    catatan += ' — diterima ' + formatTgl(terima);
    terima = new Date(tahun, 11, 31, 12);
  }

  if (!d.simpan) {
    mulaiTulisMassal();
    try { return bukukanTagihanTunai_(id, tahun, daftarBulan, terima, catatan); }
    finally { batalTulisMassal(); }
  }

  const h = denganTulisMassal(function() {
    const x = bukukanTagihanTunai_(id, tahun, daftarBulan, terima, catatan);
    if (!(Math.abs(x.total - Number(d.total)) < 1)) {
      throw new Error('Tagihannya sudah berubah menjadi ' + formatRupiah(x.total) +
        '. Pilih ulang nama anggota, lalu periksa lagi.');
    }
    return x;
  });
  logAktivitas('INSERT', SHEET.SIMPANAN, 'BAYAR-TAGIHAN-' + id, null,
    { bulan: daftarBulan, tahun: tahun, total: h.total, transaksi: h.jumlahTransaksi });

  const namaBulan = h.baris.map(function(b) { return b.nama; }).join(', ');
  const rincian = [];
  h.baris.forEach(function(b) {
    const singkat = NAMA_BULAN_PANJANG[b.bulan - 1].slice(0, 3) + ' ';
    [['Simp. pokok', b.pokok], ['Simp. wajib', b.wajib], ['Simp. sukarela', b.sukarela],
     ['Angsuran', b.angsuran], ['Jasa', b.jasa]].forEach(function(x) {
      if (x[1] > 0) rincian.push({ l: singkat + x[0], v: x[1], rp: true });
    });
  });
  const pinjaman = getPinjamanAktif(id);
  return {
    pesan: '✅ Tagihan ' + namaBulan + ' dari ' + anggota.nama + ' lunas: ' + formatRupiah(h.total) + '.',
    struk: {
      judul: 'BUKTI BAYAR TAGIHAN BULANAN',
      no: h.idPertama + (h.jumlahTransaksi > 1 ? ' (+' + (h.jumlahTransaksi - 1) + ')' : ''),
      tanggal: formatTgl(terima), nama: String(anggota.nama), id_anggota: id,
      rincian: rincian, utama: { l: 'TOTAL BAYAR', v: h.total },
      rincian2: h.baris.some(function(b) { return b.angsuran > 0; }) ? [{ l: 'Sisa pinjaman', rp: true,
        v: pinjaman.reduce(function(s, p) { return s + getSisaPinjaman(p.id_pinjaman); }, 0) }] : [],
      catatan: 'Tagihan ' + namaBulan + catatan,
      petugas: namaPetugas(getUserEmail()), dicetak: formatTgl(new Date(), 'dd/MM/yyyy HH:mm'), batal: false
    }
  };
}
