# Panduan Bendahara — Koperasi App

Panduan langkah demi langkah memakai aplikasi pembukuan koperasi simpan pinjam, untuk **bendahara** dan
**petugas** koperasi. Tidak perlu paham spreadsheet atau komputer secara mendalam: semua pekerjaan dilakukan
lewat aplikasi di browser (laptop atau HP).

> Semua nama, angka, dan email pada gambar di panduan ini adalah **data contoh fiktif**.
> Tampilan di koperasi Anda akan berisi data koperasi Anda sendiri.

---

## Daftar isi

1. [Sebelum mulai](#1-sebelum-mulai)
2. [Masuk, keluar, dan ganti kata sandi](#2-masuk-keluar-dan-ganti-kata-sandi)
3. [Mengenal tampilan aplikasi](#3-mengenal-tampilan-aplikasi)
4. [Mengelola anggota](#4-mengelola-anggota)
5. [Mencatat transaksi](#5-mencatat-transaksi)
6. [Proses bulanan (paling penting)](#6-proses-bulanan-paling-penting)
7. [Melihat data](#7-melihat-data)
8. [Laporan keuangan](#8-laporan-keuangan)
9. [Membatalkan transaksi yang salah](#9-membatalkan-transaksi-yang-salah)
10. [Akhir tahun: RAT dan tutup buku](#10-akhir-tahun-rat-dan-tutup-buku)
11. [Pengaturan (khusus admin)](#11-pengaturan-khusus-admin)
12. [Kalender kerja bendahara](#12-kalender-kerja-bendahara)
13. [FAQ — pertanyaan yang sering muncul](#13-faq--pertanyaan-yang-sering-muncul)
14. [Mengatasi masalah](#14-mengatasi-masalah)

---

## 1. Sebelum mulai

### Yang Anda perlukan

- **Link aplikasi** (berakhiran `/exec`) dari admin/pemasang aplikasi. Simpan sebagai bookmark atau
  tambahkan ke layar utama HP.
- **Email dan kata sandi aplikasi** yang dibuat admin. Ini akun khusus aplikasi koperasi, **bukan** sandi
  Gmail Anda.
- Browser Chrome (disarankan), di laptop atau HP.

### Dua jenis pengguna

| Peran | Biasanya dipegang | Boleh melakukan |
|---|---|---|
| **Admin** | Bendahara / ketua | Semua fitur, termasuk menyetujui penarikan, mencatat potong gaji, mengunci jasa, membatalkan transaksi, laporan RAT, tutup buku, pengaturan, dan pengguna. |
| **Operator** | Petugas | Mencatat anggota & transaksi harian, melihat semua data, mencetak tagihan & slip, menghitung jasa, melihat laporan. **Tidak bisa** menyetujui, mencatat potong gaji, mengunci jasa, atau membatalkan transaksi. |

Tombol yang khusus admin tidak terlihat oleh operator.

### Prinsip penting

- **Semua angka dihitung otomatis.** Setiap setoran, angsuran, dan pengeluaran langsung membuat catatan kas
  dan jurnal. Anda tidak perlu menghitung saldo sendiri.
- **Transaksi tidak pernah dihapus.** Bila salah, transaksi **dibatalkan**: jejaknya tetap ada, kas dan
  jurnalnya dibalik otomatis (lihat [bagian 9](#9-membatalkan-transaksi-yang-salah)).
- **Jangan mengubah isi spreadsheet secara langsung.** Semua pekerjaan lewat aplikasi, supaya kas, jurnal,
  dan log tetap cocok.

---

## 2. Masuk, keluar, dan ganti kata sandi

### Masuk

1. Buka link aplikasi.
2. Isi **Email** dan **Kata Sandi** aplikasi.
3. Klik **Masuk** (atau tekan Enter).

![Layar masuk](gambar/01-login.png)

Sesi berlaku sekitar 8 jam. Setelah itu aplikasi meminta Anda masuk lagi.

> **Salah sandi 5 kali** → akun terkunci 15 menit. Tunggu, atau minta admin mengatur ulang sandi.

### Ganti kata sandi

Saat pertama masuk dengan sandi dari admin, aplikasi langsung meminta Anda membuat sandi sendiri.
Kapan saja Anda juga bisa menggantinya:

1. Di kiri bawah (di bawah nama Anda), klik **Ganti Sandi**.
2. Isi sandi lama, sandi baru (minimal 6 karakter), dan ulangi sandi baru.
3. Klik **Simpan Kata Sandi**.

![Ganti kata sandi](gambar/29-ganti-sandi.png)

### Keluar

Klik **Keluar** di kiri bawah. Selalu keluar bila memakai komputer bersama.

---

## 3. Mengenal tampilan aplikasi

![Beranda](gambar/02-beranda.png)

| Bagian | Fungsi |
|---|---|
| **Menu kiri** | Tiga kelompok: **Mengerjakan** (Beranda, Catat Transaksi, Tagihan Bulanan), **Melihat** (Lihat Data, Laporan), **Mengatur** (Anggota, Pengaturan khusus admin). Angka kuning = ada yang perlu dikerjakan. |
| **Kotak "Kas"** (kanan atas) | Saldo kas koperasi saat ini. |
| **Cari anggota** (atas) | Ketik nama anggota lalu pilih, untuk langsung membuka profilnya. |
| **Perlu dikerjakan** | Pengingat pekerjaan: pengajuan penarikan yang menunggu, potong gaji bulan ini, dan jasa sukarela. Klik tombol di kartunya untuk langsung ke halaman yang tepat. |
| **Pengajuan menunggu persetujuan** | Muncul bila ada penarikan sukarela yang belum disetujui. |
| **Ringkasan** | Saldo kas, jumlah anggota aktif, total simpanan, sisa pinjaman anggota, tahun buku. |
| **Arus Kas per Periode** | Kas masuk/keluar dan grafik untuk rentang tanggal yang dipilih. |

### Mau apa, buka menu mana?

| Keperluan | Menu |
|---|---|
| Ada uang masuk atau keluar | **Catat Transaksi** |
| Tagihan dan potong gaji tiap bulan | **Tagihan Bulanan** |
| Melihat siapa sudah/belum bayar, simpanan, pinjaman, kas | **Lihat Data** |
| Mencetak laporan, SHU, dan RAT | **Laporan** |
| Menambah atau mengubah data anggota | **Anggota** |

### Di HP

Di HP, menu pindah ke bawah layar. Menu yang tidak muat ada di **Lainnya**.

![Tampilan di HP](gambar/30-hp-beranda.png)

---

## 4. Mengelola anggota

Buka menu **Anggota**.

![Daftar anggota](gambar/05-anggota.png)

- Ketik di kotak **Cari nama / ID** untuk menyaring.
- Pilih **status** (aktif/nonaktif/keluar) untuk menyaring.
- Klik **Detail** untuk membuka profil anggota.

Untuk melihat simpanan dan pinjaman semua anggota sekaligus, buka [Lihat Data](#7-melihat-data).

### Menambah anggota baru

1. Klik **+ Tambah Anggota**.
2. Isi **Nama Lengkap** (wajib), NIP/NIS, jabatan, telepon, alamat.
3. **Setoran sukarela rutin per bulan**: isi bila anggota ingin sukarela dipotong dari gaji tiap bulan
   (0 = tidak ada). Nilai ini otomatis masuk ke tagihan bulanan.
4. Biarkan centang **Langsung catat setoran simpanan pokok** bila anggota membayar simpanan pokok saat
   mendaftar.
5. Klik **Simpan**. ID anggota (mis. `AGT-0015`) dibuat otomatis.

![Tambah anggota](gambar/06-tambah-anggota.png)

> Anggota yang mendaftar **setelah tanggal 10** baru masuk tagihan potong gaji **bulan berikutnya**.

### Profil anggota

![Profil anggota](gambar/07-profil-anggota.png)

Di profil terlihat saldo simpanan pokok, wajib, sukarela, sisa pinjaman, data diri, dan riwayat setoran,
angsuran, pinjaman, serta pengambilan. Tombol di kanan atas:

- **Setor / Tarik / Pinjam / Bayar angsuran**: membuka formulir transaksi dengan nama anggota sudah terisi.
- **Lihat buku**: catatan simpanan dan pinjaman anggota dari awal, seperti buku tabungan.
- **Edit data**: mengubah data diri dan sukarela rutin.
- **Nonaktifkan / Aktifkan**: anggota nonaktif tidak ditagih simpanan (misalnya cuti di luar tanggungan).
- **Keluar** (admin): proses anggota berhenti — lihat di bawah.

### Anggota keluar (berhenti)

Dipakai bila anggota pindah tugas, pensiun, atau mengundurkan diri. Proses ini **sekaligus**:
melunasi sisa pinjaman dari simpanan, mengembalikan seluruh simpanan, mencatat kas & jurnal, lalu mengubah
status menjadi **keluar**.

1. Buka profil anggota → klik **Keluar**.
2. Periksa rincian: simpanan, sisa pinjaman, dan **uang bersih yang diserahkan** (atau kekurangan yang harus
   disetor anggota).
3. Bila ada peringatan "Belum bisa diproses", selesaikan dulu (misalnya pengajuan penarikan yang masih
   menunggu, atau jasa sukarela yang belum dikunci).
4. Isi **Alasan keluar**, klik **Proses Keluar**, lalu konfirmasi.
5. Serahkan uang bersih kepada anggota sesuai angka yang tampil.

---

## 5. Mencatat transaksi

Buka menu **Catat Transaksi**, lalu pilih kejadiannya:

![Catat Transaksi](gambar/35-catat-transaksi.png)

| Uang masuk | Uang keluar |
|---|---|
| Bayar tagihan bulanan ([5.8](#58-bayar-tagihan-bulanan-tanpa-potong-gaji)) | Pinjaman baru ([5.3](#53-pinjaman-baru)) |
| Simpanan / tabungan ([5.1](#51-setoran-simpanan-di-luar-potong-gaji)) | Penarikan sukarela ([5.2](#52-pengambilan-penarikan-simpanan-sukarela)) |
| Cicilan tambahan / pelunasan ([5.5](#55-bayar-angsuran-di-luar-potong-gaji)) | Belanja / biaya koperasi ([5.6](#56-belanja-pemasukan-lain-dan-penyusutan)) |
| Pemasukan lain ([5.6](#56-belanja-pemasukan-lain-dan-penyusutan)) | |

Di setiap formulir, **ketik nama anggota lalu pilih dari daftar** yang muncul. Bila nama tidak dipilih dari
daftar, aplikasi menolak menyimpan.

### 5.1 Setoran simpanan (di luar potong gaji)

Dipakai untuk setoran tunai langsung ke bendahara.

1. Pilih **Simpanan / tabungan** → pilih anggota. Saldo pokok, wajib, dan sukarela anggota tampil.
2. Pilih **Jenis**:
   - **Wajib** — nominal otomatis sesuai Pengaturan, hanya sekali per bulan.
   - **Sukarela** — isi nominal (minimal sesuai Pengaturan).
   - **Pokok** — sekali seumur keanggotaan, nominal otomatis.
3. Isi keterangan bila perlu, lalu klik **Simpan Setoran**.

![Setoran](gambar/08-setoran.png)

Setelah tersimpan, **bukti transaksi** muncul. Pilih format **Struk Thermal 58mm** (printer kasir kecil) atau
**Kuitansi A5**, lalu klik **Cetak / Simpan PDF**.

| Struk thermal | Kuitansi A5 |
|---|---|
| ![Struk](gambar/09-bukti-setoran.png) | ![Kuitansi](gambar/10-kuitansi.png) |

> Setoran wajib & sukarela rutin bulanan **tidak perlu** diinput di sini — semuanya dicatat sekaligus lewat
> **Catat potong gaji** ([bagian 6](#6-proses-bulanan-paling-penting)).

### 5.2 Pengambilan (penarikan) simpanan sukarela

Penarikan dilakukan dua tahap: **diajukan**, lalu **disetujui admin**. Uang baru keluar setelah disetujui.

1. Pilih **Penarikan sukarela** → pilih anggota. Saldo sukarela (batas maksimal penarikan) tampil.
2. Isi jumlah dan keterangan, klik **Ajukan Pengambilan**.

![Pengambilan](gambar/11-pengambilan.png)

3. **Admin** membuka **Beranda** → bagian **Pengajuan menunggu persetujuan** → klik **Setujui** (kas keluar
   hari itu) atau **Tolak** (isi alasan).

![Persetujuan](gambar/04-persetujuan.png)

Saat disetujui, aplikasi memeriksa ulang saldo sukarela anggota dan saldo kas koperasi.

> Hanya simpanan **sukarela** yang bisa ditarik. Simpanan pokok & wajib dikembalikan saat anggota
> **keluar** ([bagian 4](#anggota-keluar-berhenti)).

### 5.3 Pinjaman baru

Jasa pinjaman **menurun**: tiap bulan jasa = persen × **sisa pokok** awal bulan, jadi makin lama makin kecil.

1. Pilih **Pinjaman baru** → pilih anggota.
2. Isi **Pokok Pinjaman** dan **Lama angsuran** (maksimal 30 bulan). Persen jasa terisi otomatis dari Pengaturan.
3. **Angsuran pokok/bulan** boleh dikosongkan (otomatis: pokok ÷ lama angsuran, dibulatkan ke atas ke ribuan).
4. Periksa kotak hijau: angsuran bulan depan, lama lunas, dan perkiraan total jasa.
5. Klik **Cairkan Pinjaman**. Kas keluar, bukti pencairan muncul untuk dicetak.

![Pinjaman baru](gambar/12-pinjaman.png)

> Pinjaman yang cair bulan ini **mulai ditagih bulan depan**.

### 5.4 Pinjaman tambahan (anggota masih punya pinjaman)

Bila anggota masih punya pinjaman berjalan, pinjaman baru otomatis **digabung**: sisa lama + pinjaman baru
menjadi satu sisa pokok, lalu angsuran dihitung ulang dari lama angsuran yang Anda isi. Persen jasa mengikuti
pinjaman lama. Kotak kuning menjelaskan penggabungan ini sebelum Anda menyimpan.

![Pinjaman tambahan](gambar/13-pinjaman-tambahan.png)

### 5.5 Bayar angsuran di luar potong gaji

Untuk pembayaran **tambahan**: mencicil ekstra atau **melunasi**. Tagihan bulanan tetap ditagih seperti biasa.
Untuk membayar tagihan bulan tertentu, pakai [Bayar Tagihan](#58-bayar-tagihan-bulanan-tanpa-potong-gaji).

1. Pilih **Cicilan tambahan / pelunasan** → pilih anggota → pilih pinjaman.
2. Kotak info menampilkan sisa pokok, angsuran normal, dan jasa bulan ini.
3. Isi **Pokok** dan **Jasa**:
   - Bila jasa bulan ini **sudah ditagih** lewat potong gaji, isi jasa **0** (hanya bayar pokok tambahan).
   - **Pelunasan penuh**: isi pokok sama dengan sisa pokok.
4. Klik **Catat Pembayaran**. Bukti pembayaran muncul untuk dicetak.

![Bayar angsuran](gambar/14-bayar-angsuran.png)

Tagihan bulan berikutnya otomatis menyesuaikan sisa pinjaman yang baru.

### 5.6 Belanja, pemasukan lain, dan penyusutan

- **Belanja / biaya koperasi**: pilih **Untuk apa** (biaya operasional, ATK, konsumsi RAT, honor pengurus, THR,
  pengeluaran dana dari SHU, pembelian inventaris, dll.), isi **Nominal** dan **Keterangan** (wajib, mis.
  "Transport jenguk anggota sakit"), lalu klik **Catat Pengeluaran**. Kas langsung berkurang. Simpan nota aslinya.
- **Pemasukan lain**: uang masuk di luar simpanan & angsuran (mis. bunga bank, sisa konsumsi RAT).
- **Penyusutan barang inventaris** (admin): pilih jenisnya di formulir **Pemasukan lain**. Tidak ada uang yang
  keluar; biasanya dicatat sekali setahun sebelum tutup buku.

### 5.7 Mencetak ulang bukti

Menu **Lihat Data** → **Semua Transaksi**. Saring menurut jenis dan tanggal, cari nama, lalu klik **Struk**.

![Semua transaksi](gambar/15-riwayat.png)

### 5.8 Bayar tagihan bulanan tanpa potong gaji

Untuk anggota yang membayar tagihan bulanannya sendiri, termasuk yang **terlambat**.

1. Pilih **Bayar tagihan bulanan** → pilih anggota. Bulan yang belum dibayar muncul beserta jumlahnya.
   Bisa juga dari **Lihat Data → Belum Bayar**, klik **Bayar** di baris namanya.
2. Centang bulan yang dibayar (boleh lebih dari satu).
3. Isi **Tanggal uang diterima**, periksa totalnya, lalu klik **Catat Pembayaran**. Satu bukti pembayaran muncul
   untuk dicetak.

![Bayar tagihan bulanan](gambar/34-bayar-tagihan.png)

Simpanan wajib, sukarela rutin, angsuran, dan jasa bulan itu tercatat sekaligus. Di **Tagihan Bulanan**
statusnya menjadi **dibayar tunai**: tidak ikut diproses potong gaji, dan tidak dicetak di daftar & slip tagihan.

- Kas tercatat pada tanggal uang diterima. Keterlambatan tidak dikenai denda.
- Tagihan tahun lama harus dibayar **sebelum tutup buku**.
- Salah catat? Batalkan tiap transaksinya di **Lihat Data → Semua Transaksi**; tagihannya otomatis terbuka lagi.

---

## 6. Proses bulanan (paling penting)

Buka menu **Tagihan Bulanan**. Di atas ada **5 langkah** yang otomatis tercentang bila sudah dikerjakan:

![Langkah bulanan](gambar/17-langkah-bulanan.png)

| Langkah | Kapan | Siapa |
|---|---|---|
| 1. Periksa tagihan | Awal bulan | Bendahara/petugas |
| 2. Cetak slip & daftar | Awal bulan, sebelum tgl 10 | Bendahara/petugas |
| 3. Catat potong gaji | Setelah gaji dibayar (± tgl 10) | **Admin** |
| 4. Hitung jasa sukarela | Akhir bulan (tgl 25–31) | Bendahara/petugas |
| 5. Simpan & kunci jasa | Akhir bulan, setelah diperiksa | **Admin** |

![Halaman Bulanan](gambar/16-bulanan.png)

### Langkah 1 — Periksa tagihan

1. Pilih **bulan** dan **tahun**, klik **Tampilkan**.
2. Tabel menampilkan tagihan tiap anggota: **pokok** (bila belum pernah), **wajib**, **sukarela rutin**,
   **angsuran** pokok, dan **jasa** pinjaman, beserta jumlah dan sisa pinjaman.

![Tabel tagihan](gambar/16a-tabel-tagihan.png)

Sebelum lanjut, pastikan semua kejadian bulan ini sudah diinput: anggota baru, pinjaman baru, penarikan, dan
perubahan sukarela rutin. Tagihan dihitung dari data saat itu.

### Langkah 2 — Cetak slip & daftar tagihan

- **Cetak Daftar Tagihan**: satu tabel semua anggota (kertas A4 mendatar), untuk diserahkan ke **bendahara
  gaji** sebagai dasar potongan.
- **Cetak Slip Tagihan (6/lembar)**: slip per anggota (6 slip per lembar A4), untuk dibagikan ke anggota.
  Slip memuat sisa pinjaman dan saldo sukarela.

| Slip tagihan | Daftar tagihan |
|---|---|
| ![Slip](gambar/18-slip-tagihan.png) | ![Daftar](gambar/19-daftar-tagihan.png) |

Di jendela pratinjau, klik **Cetak / Simpan PDF**. Untuk menyimpan sebagai file, pilih **Simpan sebagai PDF**
pada pilihan printer.

### Langkah 3 — Catat potong gaji (admin)

Setelah gaji dibayar dan potongan koperasi diterima:

1. Tampilkan lagi tagihan bulan itu.
2. Periksa **centang di kolom kiri**: anggota yang dicentang akan dicatat. Anggota **nonaktif** (misalnya
   masih punya pinjaman) tidak dicentang otomatis — centang manual hanya bila memang dipotong.
3. Kolom **Potong angsuran**: kosongkan centang bila angsuran anggota tertentu **tidak** dipotong bulan ini
   (misalnya gajinya tidak cukup). Simpanannya tetap dicatat, angsurannya tetap tertagih bulan depan.
4. Klik **Catat potong gaji (yang dicentang)** → konfirmasi **Catat**.
5. Status anggota berubah menjadi **Tercatat**. Kas masuk dan jurnal dibuat otomatis.

Proses aman diulang: yang sudah tercatat dilewati, tidak akan dobel.

> **Salah mencatat?** Klik **Batalkan catatan bulan ini** (isi alasan). Semua setoran & angsuran hasil
> potong gaji bulan itu dibatalkan dengan jejak, lalu Anda bisa mencatat ulang. Bila pembatalan itu sendiri
> keliru, gunakan **Pulihkan catatan yang dibatalkan**.

### Langkah 4 — Hitung jasa simpanan sukarela

Jasa sukarela menambah saldo sukarela anggota (tidak dipotong dari gaji). Kerjakan **di akhir bulan, setelah
semua penarikan bulan itu diinput**, karena rumus bawaan memakai **saldo terendah bulan itu**.

1. Pastikan bulan yang dipilih di kartu tagihan sudah benar.
2. Di kartu **Jasa simpanan sukarela**, klik **Hitung jasa sukarela**. Bila bulannya belum berakhir, aplikasi
   bertanya dulu.

![Konfirmasi hitung jasa](gambar/20a-konfirmasi-jasa.png)

3. Periksa daftar: saldo dasar dan jasa tiap anggota. Statusnya **Belum dikunci**.

![Pratinjau jasa sukarela](gambar/20-jasa-sukarela.png)

> Bila muncul peringatan bahwa bulan-bulan sebelumnya **belum dikunci**, jangan dikunci dulu. Gunakan
> **Jasa bulan yang terlewat…** (admin): bulan-bulan itu dihitung dan dikunci berurutan.

### Langkah 5 — Simpan & kunci (admin)

Bila angka jasa sudah benar, klik **Simpan & kunci** → konfirmasi. Jasa ditambahkan ke saldo sukarela, jurnal
dibuat, dan data bulan itu terkunci.

> Terlanjur dikunci padahal salah? Admin bisa memakai **Batalkan jasa…** untuk bulan itu (dan bulan sesudahnya), lalu menghitung
> ulang lewat **Jasa bulan yang terlewat…**.

---

## 7. Melihat data

Menu **Lihat Data** berisi semua catatan koperasi. Halaman ini hanya untuk melihat, jadi aman dibuka kapan saja.

| Ingin tahu | Buka tab |
|---|---|
| Siapa sudah bayar bulan apa, dan berapa | **Per Bulan** |
| Semua catatan satu anggota, seperti buku tabungan | **Per Anggota** |
| Saldo pokok, wajib, dan sukarela semua anggota | **Simpanan** |
| Siapa yang meminjam, sisanya, dan perkiraan lunas | **Pinjaman** |
| Siapa yang belum bayar dan bulan apa | **Belum Bayar** |
| Uang masuk, uang keluar, dan saldo tiap bulan | **Kas** |
| Daftar seluruh transaksi, cetak ulang struk | **Semua Transaksi** |

### Per Bulan

![Per bulan](gambar/31-per-bulan.png)

Satu baris per anggota, satu kolom per bulan. Pilih **tahun** dan **jenis pembayaran** (semua, wajib, sukarela,
pokok, angsuran + jasa). Tulisan **belum** = belum dibayar, **kurang** = baru dibayar sebagian; warna merah berarti
bulannya sudah lewat. Klik nama untuk membuka bukunya. Bulan yang belum ada datanya tidak ditampilkan.

### Per Anggota

![Buku anggota](gambar/32-buku-anggota.png)

Pilih nama. Setiap baris menunjukkan uang yang dibayar atau diterima anggota, lalu jumlah simpanan dan sisa
pinjamannya setelah transaksi itu. Cocok dicetak bila anggota meminta rincian.

### Simpanan

Saldo **pokok, wajib, sukarela, jumlah simpanan**, dan **sisa pinjaman** tiap anggota saat ini, dengan jumlah di
baris paling bawah. Bisa disaring (yang punya sukarela, yang punya pinjaman), dicari, dan diurutkan. Di HP, kolom
pokok dan wajib disembunyikan (sudah termasuk di jumlah simpanan).

### Pinjaman

![Daftar pinjaman](gambar/36-daftar-pinjaman.png)

Perkiraan lunas dihitung bila angsuran dibayar rutin tiap bulan.

### Belum Bayar

![Belum bayar](gambar/33-belum-bayar.png)

Pilih termasuk bulan ini, atau hanya bulan yang sudah lewat. Klik **Bayar** untuk langsung mencatat pembayarannya.

### Kas

![Kas per bulan](gambar/21-kas.png)

Tabel atas: uang masuk, uang keluar, dan saldo akhir tiap bulan. Klik nama bulan untuk melihat rinciannya di bawah.
Mencatat belanja dan pemasukan lain dilakukan di **Catat Transaksi** ([5.6](#56-belanja-pemasukan-lain-dan-penyusutan)).

Sebagian besar halaman punya tombol **Cetak**; yang dicetak mengikuti saringan yang sedang tampil.

---

## 8. Laporan keuangan

Menu **Laporan**.

![Laporan](gambar/22-laporan.png)

1. Pilih jenis laporan, bulan (khusus Buku Kas), dan tahun.
2. Klik **Tampilkan & Cetak**. Pratinjau muncul dengan kop dan tanda tangan dari Identitas Koperasi.
3. Klik **Cetak / Simpan PDF**.

| Laporan | Isi |
|---|---|
| **Buku Kas Bulanan** | Saldo awal, penerimaan & pengeluaran per pos, saldo akhir bulan. |
| **Daftar Rugi Laba** | Pendapatan, biaya, SHU, dan rencana alokasi SHU. |
| **Neraca Komparatif** | Aktiva & pasiva tahun lalu dan tahun ini. |
| **Penjelasan Neraca** | Rincian kas, piutang, simpanan, dana-dana. |
| **Daftar SHU Anggota** | SHU tiap anggota (jasa simpanan & jasa pinjaman) dengan kolom tanda tangan. |

| Buku kas | Neraca komparatif | Rugi laba |
|---|---|---|
| ![Buku kas](gambar/23-buku-kas.png) | ![Neraca](gambar/24-neraca.png) | ![Rugi laba](gambar/25-rugi-laba.png) |

> Bila di bawah Buku Kas muncul "Saldo akhir berbeda dengan saldo kas sistem", atau Neraca "tidak seimbang",
> jangan cetak dulu — hubungi admin untuk memeriksa transaksi bulan itu.

Kartu lain di halaman ini:

- **SHU Per Anggota**: tampil otomatis untuk tahun aktif. Tabel atas berisi **total SHU** dan pembagiannya; tabel
  bawah berisi bagian tiap anggota dengan **jumlah yang dibagikan**. Yang dibagikan ke anggota hanya pos **Dana
  Anggota** (persennya diatur di Tahun Buku & RAT), jadi memang lebih kecil dari total SHU. Tanda ✅ berarti
  jumlahnya cocok; selisih beberapa rupiah adalah pembulatan.
- **Tulis laporan ke Google Spreadsheet**: menulis laporan ke sheet arsip di spreadsheet.
- **Laporan RAT** (admin): membuat file Word (kertas F4) berisi undangan, tata tertib, laporan pengurus &
  pengawas, rasio keuangan, dan rencana kerja. Isi tanggal, waktu, tempat RAT, lalu klik **Buat file Word**.

---

## 9. Membatalkan transaksi yang salah

Hanya **admin**, dan hanya transaksi yang masih **Tercatat** (belum terkunci tutup buku).

1. Cari transaksinya: **Lihat Data → Semua Transaksi**, atau tab riwayat di **profil anggota**.
2. Klik **Batalkan** di baris transaksi.
3. Isi **alasan** (mis. "salah input nominal"), klik **Batalkan transaksi**.
4. Status menjadi **Dibatalkan**; kas dan jurnal dibalik otomatis. Input ulang transaksi yang benar bila perlu.

**Pengeluaran, pemasukan lain-lain, dan penyusutan** dibatalkan dari **Lihat Data → Kas**:
klik bulannya, lalu klik **Batalkan** di barisnya.

Urutan khusus untuk pinjaman: batalkan dulu **angsurannya**, baru pinjamannya. Untuk pinjaman tambahan,
batalkan pinjaman tambahan sebelum pinjaman induknya.

---

## 10. Akhir tahun: RAT dan tutup buku

Tutup buku dilakukan **admin**, sekali setahun. Selama tahun lalu belum ditutup, transaksi bertanggal tahun
baru **ditolak** — jadi kerjakan **di awal Januari**, sebelum potong gaji Januari.

### Persiapan

1. Pastikan potong gaji dan **jasa sukarela Desember sudah dikunci**, dan tidak ada pengajuan penarikan yang
   masih menunggu (setujui sebelum 31 Desember, atau tolak lalu ajukan lagi setelah tutup buku).
2. Catat penyusutan inventaris (bila ada).
3. Cetak laporan akhir tahun (Rugi Laba, Neraca, Penjelasan Neraca, Daftar SHU) untuk arsip/RAT.
4. Di **Pengaturan → Koperasi & Tahun Buku → Tahun Buku & RAT**, buat setting **tahun baru** (jasa, alokasi
   SHU, nominal simpanan). Bila keputusan RAT belum ada, salin dulu angka tahun lalu dan ubah setelah RAT.

### Tutup buku

1. **Pengaturan → Koperasi & Tahun Buku → Tutup Buku** → klik **Cek Kesiapan**. Selesaikan semua yang
   tercantum, dan periksa bagian **Periksa dulu** bila ada. Tutup buku baru bisa dilakukan mulai **1 Januari**.
2. Klik **Tutup Buku Tahun Aktif**, ketik angka tahun untuk konfirmasi.
3. Aplikasi membuat jurnal penutup & alokasi SHU, mengunci transaksi tahun lama, dan mengaktifkan tahun baru.
   Bila prosesnya terputus (mis. gangguan Google), klik **Tutup Buku Tahun Aktif** sekali lagi.

> Tutup buku **tidak bisa dibatalkan** lewat aplikasi. Kerjakan dengan teliti, sebaiknya bersama admin.

---

## 11. Pengaturan (khusus admin)

Menu **Pengaturan**:

- **Identitas Koperasi**: nama, alamat, kota, badan hukum, nama ketua, sekretaris, bendahara, pengawas, dan
  logo. Dipakai di kop struk, slip, laporan, dan tanda tangan.

  ![Identitas koperasi](gambar/26-identitas.png)

- **Tahun Buku & RAT**: rumus & persen jasa sukarela, persen jasa pinjaman, alokasi SHU (7 pos, jumlah
  100%), porsi SHU simpanan/jasa, nominal simpanan pokok & wajib, minimal sukarela. Klik **Edit** di daftar
  tahun untuk mengubah, lalu **Simpan Setting Tahun**.

  ![Tahun buku](gambar/27-tahun-buku.png)

- **Pengguna**: tambah akun petugas (peran Operator) atau admin, **Reset Sandi** bila lupa, dan
  **Nonaktifkan** akun yang tidak dipakai lagi.

  ![Pengguna](gambar/28-pengguna.png)

- **Log Aktivitas**: jejak semua perubahan (siapa, kapan, apa).
- **Pindahan dari Excel** (di Koperasi & Tahun Buku): saldo awal dan pinjaman lama, hanya untuk pemasangan awal.

---

## 12. Kalender kerja bendahara

| Kapan | Pekerjaan | Di aplikasi |
|---|---|---|
| Setiap ada transaksi | Setoran tunai, pengajuan penarikan, pinjaman, cicilan tambahan, belanja | Catat Transaksi |
| Setiap hari kerja | Setujui/tolak pengajuan penarikan (admin) | Beranda |
| Tgl 1–9 | Periksa tagihan, cetak daftar & slip, serahkan ke bendahara gaji | Tagihan Bulanan, langkah 1–2 |
| ± Tgl 10 (setelah gaji) | Catat potong gaji (admin) | Tagihan Bulanan, langkah 3 |
| Tgl 25–31 | Hitung jasa sukarela, periksa, kunci (admin) | Tagihan Bulanan, langkah 4–5 |
| Akhir bulan | Lihat siapa yang belum bayar | Lihat Data → Belum Bayar |
| Akhir bulan | Cetak Buku Kas bulan itu | Laporan |
| Awal Januari | Persiapan & tutup buku (admin) | Pengaturan → Tutup Buku |
| Menjelang RAT | Laporan keuangan & Laporan RAT (Word) | Laporan |

Bila admin sudah memasang tugas otomatis, aplikasi mengirim **email pengingat** tanggal 10 (potong gaji) dan
tanggal 25 (jasa sukarela), serta **cadangan spreadsheet** ke Google Drive setiap tanggal 1.

---

## 13. FAQ — pertanyaan yang sering muncul

**Saya lupa kata sandi. Bagaimana?**
Minta admin membuka **Pengaturan → Pengguna → Reset Sandi**. Anda akan diminta membuat sandi baru saat masuk.
Bila admin sendiri yang lupa, pemasang aplikasi dapat mengaturnya ulang dari editor Apps Script.

**Akun saya terkunci setelah salah sandi.**
Tunggu 15 menit lalu coba lagi, atau minta admin mengatur ulang sandi.

**Kenapa nama anggota tidak bisa dipilih di formulir transaksi?**
Ketik sebagian nama lalu **klik nama dari daftar yang muncul**. Anggota berstatus nonaktif atau keluar tidak
muncul di daftar; aktifkan dulu dari profilnya bila memang perlu.

**Kenapa nominal setoran wajib/pokok tidak bisa diubah?**
Nominalnya mengikuti **Pengaturan → Tahun Buku & RAT**. Bila keputusan RAT berubah, admin mengubahnya di sana.

**Muncul "Simpanan wajib bulan ini sudah pernah diinput".**
Wajib bulan itu sudah tercatat (biasanya lewat potong gaji). Bila memang salah, batalkan yang lama dulu.

**Anggota baru tidak muncul di tagihan bulan ini.**
Anggota yang mendaftar setelah tanggal 10 baru ditagih bulan berikutnya. Bila ia sudah membayar tunai bulan
ini, catat lewat **Catat Transaksi → Simpanan / tabungan**.

**Pinjaman yang baru cair tidak ada angsurannya di tagihan bulan ini.**
Benar. Pinjaman mulai ditagih **bulan depan**; di tagihan terlihat label "pinjaman baru".

**Gaji anggota tidak cukup untuk dipotong angsuran bulan ini. Bagaimana?**
Saat mencatat potong gaji, **hilangkan centang "Potong angsuran"** untuk anggota itu. Simpanannya tetap
dicatat; angsurannya tetap tertagih di bulan berikutnya, dan jasanya dihitung dari sisa pokok yang masih ada.

**Anggota membayar sendiri, tidak lewat potong gaji, kadang terlambat.**
**Catat Transaksi → Bayar tagihan bulanan** → pilih nama → centang bulan yang dibayar. Tagihan bulan itu otomatis lunas.

**Di mana melihat jumlah simpanan dan sukarela masing-masing anggota?**
**Lihat Data → Simpanan**. Untuk catatan satu orang, buka **Lihat Data → Per Anggota**.

**Di mana melihat siapa yang belum bayar?**
**Lihat Data → Belum Bayar**. Untuk melihat setahun penuh, buka **Lihat Data → Per Bulan**.

**Anggota ingin melunasi pinjaman lebih cepat.**
**Catat Transaksi → Cicilan tambahan / pelunasan** → pilih pinjaman → isi **pokok = sisa pokok** (yang tertulis di kotak info).
Isi jasa bulan ini bila belum ditagih lewat potong gaji.

**Anggota ingin pinjam lagi padahal pinjaman lama belum lunas.**
Catat saja di **Catat Transaksi → Pinjaman baru**. Aplikasi menggabungkannya dengan sisa lama (lihat [5.4](#54-pinjaman-tambahan-anggota-masih-punya-pinjaman)).

**Kenapa jasa sukarela anggota ini Rp 0 / tidak muncul?**
Jasa tidak diberikan bila saldo dasar bulan itu 0 (misalnya anggota baru, atau saldonya sempat habis
ditarik). Dengan rumus bawaan, dasar jasa adalah **saldo sukarela terendah** dalam bulan itu.

**Saya sudah menghitung jasa, lalu ada penarikan yang terlambat diinput.**
Selama **belum dikunci**, admin bisa memakai **Batalkan jasa…** untuk bulan itu lalu menghitung ulang. Bila sudah
dikunci, gunakan **Batalkan jasa…** lalu **Jasa bulan yang terlewat…**.

**Penarikan diajukan bulan lalu tapi baru disetujui sekarang. Masuk kas bulan apa?**
Kas keluar dicatat pada **tanggal disetujui** (hari uang benar-benar keluar).

**Bisakah transaksi dihapus?**
Tidak. Transaksi yang salah **dibatalkan** (admin) supaya jejaknya tetap ada; kas & jurnal dibalik otomatis.

**Bulan Januari, transaksi ditolak dengan pesan "Tahun buku … belum dibuka".**
Tahun lalu belum ditutup. Admin perlu membuat setting tahun baru dan menjalankan **tutup buku**
([bagian 10](#10-akhir-tahun-rat-dan-tutup-buku)).

**Muncul "Sistem sedang memproses transaksi lain".**
Ada pengguna lain yang sedang menyimpan pada saat yang sama. Tunggu beberapa detik lalu klik lagi.

**Bagaimana mencetak tanpa printer?**
Pada jendela cetak, pilih tujuan **Simpan sebagai PDF**. File PDF bisa dikirim lewat WhatsApp/email.

**Bisa dipakai di HP?**
Bisa. Buka link aplikasi di Chrome HP, lalu (opsional) menu ⋮ → **Tambahkan ke layar utama**. Untuk mencetak
slip dan laporan, laptop lebih nyaman.

**Apakah data aman bila laptop/HP rusak?**
Data tersimpan di Google Sheets milik koperasi, bukan di perangkat Anda. Bila tugas otomatis aktif, salinan
spreadsheet dibuat setiap tanggal 1 di Google Drive.

**Apakah petugas bisa melihat dan mengubah semua data?**
Petugas (operator) bisa input harian dan melihat laporan, tetapi tidak bisa menyetujui penarikan, mencatat
potong gaji, mengunci jasa, membatalkan transaksi, atau mengubah pengaturan.

**Bolehkah saya mengedit langsung di spreadsheet?**
Sebaiknya tidak. Perubahan langsung tidak membuat kas, jurnal, dan log, sehingga laporan bisa tidak seimbang.

---

## 14. Mengatasi masalah

| Gejala | Yang dilakukan |
|---|---|
| *"Sorry, unable to open the file at this time"* | Browser login lebih dari satu akun Google. Buka link di jendela **Samaran/Incognito** (Ctrl+Shift+N). |
| Halaman kosong / berputar terus | Muat ulang (F5). Periksa koneksi internet. |
| *"Sesi Anda sudah berakhir"* | Masuk lagi; sesi berlaku sekitar 8 jam. |
| Tombol tertentu tidak terlihat | Fitur itu khusus admin. Minta admin mengerjakannya. |
| Saldo kas di laporan tidak cocok | Jangan cetak dulu. Periksa **Lihat Data → Kas** bulan itu dan hubungi admin. |
| Neraca tidak seimbang | Hubungi admin/pemasang aplikasi; biasanya karena data saldo awal atau perubahan langsung di sheet. |
| Data terhapus/rusak | Admin dapat memakai salinan cadangan di folder Google Drive *Backup Koperasi …*. |

Masih bingung? Hubungi admin koperasi, atau pengembang aplikasi di Threads
[@asep94](https://www.threads.com/@asep94).
