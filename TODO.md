# TODO — Pecalang.com PWA UI/UX Demo

## Info repo
- Repo: [gustradev/UiUx-demo](https://github.com/gustradev/UiUx-demo) (public; sebelumnya bernama `copilot-test`, link lama otomatis diarahkan)
- Kode prototipe: [PR #4 — Add Pecalang.com PWA prototype foundation](https://github.com/gustradev/UiUx-demo/pull/4), branch `copilot/build-pecalang-pwa-ui-ux-prototype` (draft, belum di-merge)
- Issue spesifikasi: [#3 Build Pecalang.com PWA UI/UX prototype](https://github.com/gustradev/UiUx-demo/issues/3); spesifikasi lengkap di `docs/MASTER_PROMPT.md`
- Dibangun oleh: GitHub Copilot coding agent (Copilot Pro akun gustradev)
- Staging: [staging.gustradev.com](https://staging.gustradev.com) (hosting sementara lewat Cloudflare Tunnel)
- Logo & ikon: `public/brand/`, `public/icons/`

## Checklist yang belum dikerjakan (dari bagian 5)
- [ ] Onboarding bertahap: buat akun, OTP simulasi, lupa kata sandi, profil awal, persetujuan syarat & privasi, sesi berakhir
- [ ] Kartu pilihan peran (ganti dropdown) dan pemisahan data per peran/wilayah
- [ ] Dashboard Beranda per peran: statistik, aktivitas terbaru, status tugas/laporan
- [ ] Laporan: tingkat keparahan, waktu kejadian, foto, lokasi peta, filter/pencarian, penugasan, eskalasi, minta info tambahan, audit trail, catatan internal, pencatat pembuat laporan
- [ ] Patroli: pemindai QR simulasi, peta/rute, pilihan wilayah & shift, timer, foto, kode unik per titik, penugasan patroli oleh Kepala Pecalang
- [ ] SOS: foto, peta, izin lokasi, status berjalan, riwayat SOS; pisahkan state form SOS dan laporan
- [ ] Notifikasi & pengumuman: kategori/prioritas, isi & penerima pengumuman, edit/hapus, detail, notifikasi otomatis dari laporan/SOS
- [ ] Kartu digital: registrasi Tamiu, tuan rumah/tujuan, check-in/out, verifikasi, QR yang bisa dipindai
- [ ] Iuran: rincian & tujuan dana, status pending/gagal, kuitansi, riwayat transaksi, simpan metode
- [ ] Agenda & direktori: kalender, detail, buat/edit agenda, kategori, kontak/jam buka, daftar usaha, FAQ & aturan lokal (Nyepi)
- [ ] Wilayah/anggota/analitik/admin: CRUD, jadwal shift, grafik, filter tanggal, ekspor, pengaturan akses, log audit
- [ ] Profil: edit profil, kontak, kata sandi, preferensi notifikasi
- [ ] Bahasa: English sebagai default (sesuai addendum), terjemahan Basa Bali lengkap (baru 6/143)
- [ ] PWA: halaman offline, antrean & status sinkronisasi, tombol instal
- [ ] UI: pesan hasil kosong, tombol Escape di dialog, ilustrasi Bali, splash, skeleton, warna badge per status
- [ ] Tes otomatis (skrip `test`)
- [ ] Skenario uji belum bisa: #3 penugasan patroli, #5 registrasi Tamiu

---

# Pecalang.com PWA — Daftar Fitur dan Alur Pengguna

Sumber: kode branch `copilot/build-pecalang-pwa-ui-ux-prototype`, commit `5236774` ([gustradev/UiUx-demo PR #4](https://github.com/gustradev/UiUx-demo/pull/4)), dibandingkan dengan `docs/MASTER_PROMPT.md` beserta addendum-nya.

## 1. Ringkasan

- **Stack:** React 19, TypeScript, Vite 8, dan CSS biasa. Seluruh layar ada dalam `src/App.tsx`; terjemahan ada di `src/i18n.ts`. Tidak ada backend, database, maupun mock API.
- **Branding dan tampilan:** memakai logo Pecalang.com, dengan warna merah, emas, hitam, dan putih. Desktop menampilkan sidebar; layar selebar 800 px atau kurang memakai navigasi bawah.
- **Cara menjalankan:** `npm ci`, lalu `npm run dev`. Untuk produksi, jalankan `npm run build`. Staging sementara menyajikan hasil build statis melalui Cloudflare Tunnel di [staging.gustradev.com](https://staging.gustradev.com). Hasil build di staging lokal sama dengan `dist/` dari kode ini.
- **Route:** memakai hash, misalnya `https://staging.gustradev.com/#reports`. Tidak ada path seperti `/reports` di dalam aplikasi. Hash kosong atau tidak dikenal membuka Beranda.
- **Penyimpanan:** data demo disimpan di `localStorage` dengan kunci `pecalang-demo-v1`, bahasa di `pecalang-language`. Data bertahan setelah refresh, tetapi tidak tersinkron antarperangkat atau antarbrowser.
- **Status:** prototipe demo dengan data fiktif. Ada **17 layar** dan **7 peran**. Belum seluruh spesifikasi diimplementasikan; README juga menyatakan hal ini.
- **Pengelola/manajer** dalam laporan ini berarti: Kepala Pecalang, Bendesa Adat, Admin Banjar, dan Super Admin.

## 2. Peran dan hak akses

Semua peran yang sudah masuk dapat membuka Beranda, Lainnya, Laporan, Saya Khawatir, Kartu digital, Direktori lokal, Agenda desa, Pengumuman, Notifikasi, Bantuan, dan Profil & pengaturan. Tidak ada login sungguhan: siapa pun dapat memilih peran apa pun. Pembatasan hanya berlaku di tampilan.

| Layar | Warga | Pecalang | Kepala Pecalang | Bendesa Adat | Admin Banjar | Tamiu | Super Admin |
|---|---|---|---|---|---|---|---|
| Semua layar umum | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Patroli `#patrol` | — | ✓ Aktif | ✓ Aktif | Lihat | Lihat | — | Lihat |
| Iuran warga `#contribution` | ✓ | — | — | ✓ | ✓ | — | ✓ |
| Wilayah & Banjar `#areas` | — | — | Lihat | Lihat | Lihat | — | Lihat |
| Anggota & tim `#members` | — | — | Lihat | Lihat | Lihat | — | Lihat |
| Analitik `#analytics` | — | — | Lihat | Lihat | Lihat | — | Lihat |
| Administrasi platform `#admin` | — | — | — | — | — | — | Lihat |
| Tinjau laporan (status & catatan) | — | — | ✓ | ✓ | ✓ | — | ✓ |
| Publikasikan pengumuman | — | — | ✓ | ✓ | ✓ | — | ✓ |

- **Warga (`resident`):** membuat dan melihat laporan, SOS simulasi, kartu, iuran, agenda, direktori, pengumuman, dan notifikasi.
- **Pecalang (`pecalang`):** menjalankan patroli, memverifikasi titik pemeriksaan, dan menambah catatan patroli. Dapat membuat laporan, tetapi tidak dapat meninjau atau mengubah statusnya. Tidak memiliki akses ke iuran.
- **Kepala Pecalang (`coordinator`):** semua aksi patroli, meninjau laporan, menerbitkan pengumuman, serta melihat wilayah, anggota, dan analitik. Tidak memiliki akses ke iuran.
- **Bendesa Adat (`villageAdmin`) dan Admin Banjar (`banjarAdmin`):** akses keduanya identik. Dapat meninjau laporan, menerbitkan pengumuman, melihat patroli, wilayah, anggota, dan analitik, serta menyimulasikan pembayaran iuran.
- **Tamiu (`visitor`):** hanya layar umum. Praktisnya sama seperti Warga tanpa iuran; tidak ada fitur khusus tamu.
- **Super Admin (`superAdmin`):** akses Bendesa/Admin Banjar ditambah halaman Administrasi platform. Tidak dapat menjalankan patroli.
- Jika peran yang sedang aktif membuka route terlarang secara langsung, muncul pesan **"Akses tidak tersedia untuk peran ini."**

## 3. Semua layar dan fitur

### Navigasi umum

- **Sidebar desktop dan navigasi bawah mobile** berisi lima menu yang sama:
  - Pecalang dan Kepala Pecalang: **Beranda, Patroli, Saya Khawatir, Notifikasi, Lainnya**. Laporan dibuka lewat Beranda atau Lainnya.
  - Peran lain: **Beranda, Laporan, Saya Khawatir, Notifikasi, Lainnya**.
- **Header:** pilihan bahasa, ikon lonceng ke Notifikasi (tanpa badge jumlah belum dibaca), dan avatar **M** ke Profil & pengaturan.
- Saat browser offline muncul banner **"Anda offline. Perubahan tersimpan di perangkat ini."** (tidak ditampilkan di layar selamat datang).
- Setiap layar dalam aplikasi menampilkan pemberitahuan bahwa semua data fiktif dan tidak terhubung ke layanan nyata.
- Ada toast yang hilang setelah 3,5 detik dan dialog konfirmasi dengan tombol **Batal** dan **Konfirmasi**. Mengklik di luar dialog juga membatalkan.

### Layar selamat datang — tampil di route mana pun sebelum memilih peran

- Logo, tombol pilihan bahasa, judul "Selamat datang di Pecalang.com", tagline **"Platform Keamanan & Harmoni Desa Adat Bali"**, dan slogan **"Aman • Tertib • Beradat • Digital"**.
- Dropdown **Pilih peran demo** (awal: Warga) dan tombol **Masuk ke demo**.

### Beranda — `#home`

- Sapaan "Om Swastiastu", peran aktif, dan lokasi fiktif **Banjar Sari**.
- Kolom pencarian **"Cari layanan atau informasi"**: hanya mencari nama dan deskripsi modul yang boleh diakses.
- **Akses cepat**, berbeda menurut peran:
  - Pecalang dan Kepala Pecalang: Laporan, Patroli, Agenda desa.
  - Tamiu: Laporan, Kartu digital, Agenda desa.
  - Peran lainnya: Laporan, Kartu digital, Iuran warga, Agenda desa.
- Tombol **Lihat semua** ke Lainnya; banner **Saya Khawatir** ke `#sos`.
- Bagian **Kabar komunitas** menampilkan pengumuman bawaan tentang keamanan dengan tanggal hari ini, serta **Lihat semua** ke `#announcements`.

### Lainnya / Jelajahi layanan — `#more`

- Daftar datar semua modul yang diizinkan, masing-masing dengan ikon, nama, dan deskripsi.
- Kolom pencarian modul. Beranda, Saya Khawatir, dan Notifikasi tidak tercantum di sini karena tersedia di navigasi utama.

### Laporan — `#reports`

- **Daftar:** tombol **+ Buat laporan** dan riwayat laporan. Awalnya kosong ("Belum ada data."). Setiap baris menampilkan ID, kategori, deskripsi, dan status; klik untuk membuka detail.
- **Formulir:**
  - Kategori: **Merasa tidak aman** (bawaan), Gangguan, Membutuhkan bantuan, Kondisi darurat, Lainnya.
  - **Deskripsi** dan **Lokasi**, keduanya wajib diisi secara manual.
  - Tombol **Kirim laporan** dan **Batal**.
- **Detail:** ID `RPT-xxxxxx`, status, deskripsi, lokasi, linimasa sederhana ("Terkirim → status saat ini"), catatan bila ada, dan tombol **← Kembali**. Kategori disimpan tetapi hanya terlihat di daftar.
- **Khusus pengelola:** kolom **Tambah catatan** dengan tombol **Simpan**, serta dropdown **Ubah status** antara **Terkirim**, **Dalam tinjauan**, dan **Selesai**. Status berubah langsung saat dipilih.

### Patroli — `#patrol`

- Menampilkan status **Sedang bertugas** atau **Belum bertugas**, wilayah Banjar Sari, dan tanggal hari ini.
- Tiga titik pemeriksaan: **Bale Banjar, Pura Desa, Pasar Sari**, dengan progres `0/3` sampai `3/3`. Status tiap titik **Terverifikasi** atau **Belum diperiksa**.
- Pecalang dan Kepala Pecalang dapat menekan **Mulai patroli** atau **Akhiri patroli**.
- Selama patroli aktif, kedua peran itu melihat:
  - Input kode titik dengan petunjuk **BALI** dan tombol **Verifikasi titik**. Tombol nonaktif setelah 3/3.
  - Input catatan dan tombol **Tambah**.
- Bagian **Riwayat** menampilkan tanggal patroli yang selesai dan seluruh catatan patroli.
- Bendesa Adat, Admin Banjar, dan Super Admin hanya melihat data tersebut tanpa tombol aksi.

### Saya Khawatir — `#sos`

- Label **"SIMULASI — tidak mengirim bantuan nyata."**
- Formulir: jenis kekhawatiran (lima kategori yang sama dengan laporan), deskripsi opsional, dan checkbox **"Simulasikan berbagi lokasi"**. Tombol **Lanjutkan**.
- Layar konfirmasi dengan tombol **Mulai simulasi** dan **Kembali**.
- Setelah diaktifkan: ID `SOS-xxxxxx`, status "Permintaan simulasi dibuat", linimasa "Terkirim" dengan tanggal hari ini, petugas demo tetap **Made Sari · Banjar Sari**, panduan menghubungi layanan darurat setempat, dan tombol **Tutup simulasi**.

### Notifikasi — `#notifications`

- Hanya ada **satu notifikasi** bawaan, berisi teks yang sama dengan pengumuman keamanan.
- Badge **Belum dibaca** / **Dibaca** dan tanggal hari ini.
- Tombol **Tandai dibaca** mengubahnya menjadi dibaca. Tombol yang kemudian berlabel **Belum dibaca** mengembalikannya menjadi belum dibaca.

### Pengumuman — `#announcements`

- Semua peran melihat pengumuman keamanan bawaan, diikuti pengumuman yang dibuat pengguna, dari yang terbaru.
- Pengelola melihat form **Judul pengumuman** (wajib) dan tombol **Publikasikan**. Tidak ada kolom isi, sasaran penerima, edit, atau hapus.
- Pengumuman baru hanya menampilkan judul, tanggal hari ini, dan label data fiktif, serta diletakkan di bawah pengumuman bawaan.

### Kartu digital — `#card`

- Menampilkan **Kartu Krama / Tamiu** atas nama **Made Sari**, peran aktif, dan Banjar Sari.
- Bertanda **"BUKAN IDENTITAS RESMI • DATA FIKTIF"** dan `DEMO · 2028`, disertai teks privasi.
- Kotak yang menyerupai QR hanya pola kotak-kotak CSS, bukan QR yang dapat dipindai. Tidak ada tombol atau aksi di layar ini.

### Iuran warga — `#contribution`

- Menampilkan tagihan tetap **Rp50.000**, Banjar Sari, dan tanggal hari ini.
- Metode pembayaran: **Transfer simulasi** (bawaan) atau **Dompet simulasi**.
- Tombol **Simulasikan pembayaran** membuka dialog konfirmasi. Setelah berhasil, status menjadi **Simulasi berhasil** dan tombol nonaktif.
- Sebelum membayar, badge status berlabel **"Terkirim"**, karena kode memakai ulang teks status laporan.

### Agenda desa — `#events`

- Satu kegiatan fiktif: **Gotong Royong Banjar Sari**, dengan tanggal hari ini.
- Tombol **Simulasikan kehadiran** berubah menjadi **Akan hadir**. Menekannya lagi membatalkan kehadiran.

### Direktori lokal — `#directory`

- Tiga usaha fiktif di Banjar Sari: **Warung Sari, Kriya Banjar, Kopi Desa**.
- Kolom pencarian berdasarkan nama usaha. Item tidak dapat diklik dan tidak memiliki halaman detail.

### Wilayah, anggota, analitik, dan admin — hanya daftar statis

- **Wilayah & Banjar `#areas`:** Desa Adat Sari, Banjar Sari, Banjar Kerta.
- **Anggota & tim `#members`:** Made Sari, Wayan Kerta, Komang Sari.
- **Analitik `#analytics`:** tiga angka dari data demo lokal, yaitu jumlah laporan, titik pemeriksaan patroli saat ini (x/3), dan jumlah patroli yang telah selesai. Subjudulnya menyebut ini "Ringkasan ilustratif, bukan data langsung." Tidak ada grafik.
- **Administrasi platform `#admin`:** daftar nama ketujuh peran.
- Keempat layar ini tidak memiliki tombol tambah, edit, hapus, pencarian, atau detail.

### Bantuan & panduan — `#help`

- Teks statis dalam tiga bagian: Saya Khawatir (arahkan ke layanan darurat setempat), instalasi aplikasi melalui menu browser, dan privasi.

### Profil & pengaturan — `#settings`

- Profil tetap **Made Sari**, peran aktif, dan Banjar Sari. Profil tidak dapat diedit.
- Dropdown ganti peran demo dan ganti bahasa, serta informasi privasi.
- Tombol **Reset data demo** (dengan konfirmasi) dan **Keluar**.

## 4. Alur pengguna

### 4.1 Masuk dan memilih peran — semua peran

1. Buka aplikasi; layar selamat datang muncul jika belum ada peran tersimpan.
2. Opsional: pilih bahasa di bagian atas.
3. Pilih salah satu dari 7 peran demo.
4. Tekan **Masuk ke demo** → masuk ke Beranda.
5. Peran tersimpan, sehingga saat aplikasi dibuka lagi pengguna langsung masuk sebagai peran tersebut.
6. Tautan langsung ke suatu route, jika dibuka sebelum masuk, tetap menampilkan layar selamat datang; setelah masuk, pengguna diarahkan ke Beranda.

### 4.2 Mencari dan membuka layanan — semua peran

1. Ketik kata kunci di pencarian Beranda atau Lainnya.
2. Daftar hanya menampilkan modul yang diizinkan untuk peran aktif. Pencarian tidak mencakup isi laporan, direktori, atau pengumuman.
3. Klik modul. Saat berpindah halaman melalui menu, kata kunci pencarian dikosongkan.

### 4.3 Membuat laporan — semua peran, termasuk Tamiu dan Pecalang

1. Buka **Laporan** dari navigasi utama, akses cepat, atau Lainnya.
2. Tekan **+ Buat laporan**.
3. Pilih kategori, isi deskripsi dan lokasi.
4. Tekan **Kirim laporan**. Jika kolom wajib kosong, browser menahan pengiriman.
5. Laporan baru disimpan di perangkat dengan status **Terkirim** dan ditaruh paling atas.
6. Aplikasi langsung membuka detail laporan dan menampilkan toast "Perubahan disimpan di perangkat ini."
7. Tekan **← Kembali** untuk melihat riwayat.

**Batal:** kembali ke daftar laporan, tetapi isi form yang belum dikirim tetap tersimpan sementara.

### 4.4 Meninjau laporan — pengelola

1. Setelah ada laporan di browser yang sama, ganti ke Kepala Pecalang, Bendesa Adat, Admin Banjar, atau Super Admin.
2. Buka **Laporan** → pilih laporan.
3. Ubah status menjadi **Dalam tinjauan** atau **Selesai**. Status boleh diubah ke status mana pun, termasuk kembali ke **Terkirim**.
4. Opsional: ketik catatan lalu tekan **Simpan**. Catatan baru menimpa catatan lama; menyimpan kolom kosong menghapus catatan.
5. Ganti peran lain untuk melihat status dan catatan yang sama. Tidak ada notifikasi baru yang dibuat.

### 4.5 Patroli dan titik pemeriksaan — Pecalang atau Kepala Pecalang

1. Buka **Patroli** dari navigasi utama atau Lainnya.
2. Tekan **Mulai patroli**. Status menjadi **Sedang bertugas** dan hitungan titik kembali ke 0/3.
3. Ketik `BALI` (huruf besar/kecil dan spasi di awal/akhir diabaikan), lalu tekan **Verifikasi titik**.
   - Kode salah → toast "Kode tidak cocok. Coba BALI."; progres tidak berubah.
   - Kode benar → titik berikutnya terverifikasi secara berurutan: Bale Banjar → Pura Desa → Pasar Sari.
4. Ulangi sampai 3/3 bila ingin menyelesaikan semua titik.
5. Opsional: isi catatan dan tekan **Tambah**. Catatan kosong diabaikan.
6. Tekan **Akhiri patroli** → **Konfirmasi**. Patroli dapat diakhiri meskipun belum semua titik diperiksa.
7. Status menjadi **Belum bertugas**, dan tanggal hari ini ditambahkan ke riwayat. Rincian waktu, jumlah titik per patroli, atau pengelompokan catatan tidak disimpan.

**Memantau patroli — Kepala Pecalang, Bendesa Adat, Admin Banjar, Super Admin:** buka **Patroli** untuk melihat status dan progres, atau **Analitik** untuk melihat angka ringkasannya, dari data di browser yang sama.

### 4.6 Saya Khawatir / SOS simulasi — semua peran

1. Tekan **Saya Khawatir** di navigasi utama atau banner Beranda.
2. Pilih jenis kekhawatiran dan isi deskripsi bila perlu. Checkbox berbagi lokasi boleh dicentang, tetapi nilainya tidak disimpan dan lokasi perangkat tidak pernah diminta.
3. Tekan **Lanjutkan** → muncul konfirmasi yang menampilkan jenis kekhawatiran.
4. Tekan **Kembali** untuk mengubah isian, atau **Mulai simulasi** untuk mengaktifkan.
5. Muncul ID SOS, linimasa singkat, dan petugas demo. Hanya ID SOS yang disimpan; jenis kekhawatiran dan deskripsi tidak disimpan.
6. Selama simulasi masih aktif, membuka `#sos` kembali menampilkan SOS yang sama. Tidak bisa membuat SOS kedua.
7. Tekan **Tutup simulasi** → **Konfirmasi** untuk menghapus SOS dan kembali ke formulir awal. Tidak ada alasan pembatalan maupun riwayat SOS.

### 4.7 Pengumuman dan notifikasi

**Membaca pengumuman — semua peran**
1. Lihat pengumuman bawaan di Beranda → tekan **Lihat semua**, atau buka **Lainnya → Pengumuman**.
2. Baca daftar pengumuman. Tidak ada halaman detail.

**Menerbitkan pengumuman — pengelola**
1. Buka **Lainnya → Pengumuman**.
2. Isi **Judul pengumuman** → tekan **Publikasikan**.
3. Pengumuman tersimpan di perangkat dan dapat dilihat semua peran di browser yang sama.

**Menangani notifikasi — semua peran**
1. Tekan ikon lonceng atau menu **Notifikasi**.
2. Baca satu-satunya notifikasi keselamatan.
3. Tekan **Tandai dibaca**, atau tekan lagi untuk mengembalikannya menjadi belum dibaca.
4. Membuka halaman Notifikasi saja tidak menandainya sebagai dibaca. Laporan, SOS, dan pengumuman baru tidak membuat notifikasi.

### 4.8 Kartu digital — semua peran

1. Buka **Kartu digital** dari akses cepat Beranda atau Lainnya.
2. Lihat kartu fiktif Made Sari beserta peran aktif.
3. Mengganti peran hanya mengubah label peran pada kartu; nama dan pola dekoratif tetap sama. Tidak ada pendaftaran, verifikasi, atau check-in.

### 4.9 Iuran warga — Warga, Bendesa Adat, Admin Banjar, Super Admin

1. Buka **Lainnya → Iuran warga**, atau lewat akses cepat.
2. Lihat nominal Rp50.000.
3. Pilih **Transfer simulasi** atau **Dompet simulasi**.
4. Tekan **Simulasikan pembayaran**.
5. Pada dialog, pilih **Batal** untuk membatalkan atau **Konfirmasi** untuk melanjutkan.
6. Pembayaran selalu berhasil secara simulasi. Muncul toast, status menjadi **Simulasi berhasil**, dan tombol nonaktif.
7. Untuk mengulang pembayaran, gunakan **Reset data demo**. Status iuran ini dipakai bersama oleh semua peran di browser yang sama.

### 4.10 Agenda desa — semua peran

1. Buka **Agenda desa** dari akses cepat atau Lainnya.
2. Lihat kegiatan **Gotong Royong Banjar Sari**.
3. Tekan **Simulasikan kehadiran** → label berubah menjadi **Akan hadir**.
4. Tekan **Akan hadir** sekali lagi untuk membatalkan.

### 4.11 Direktori lokal — semua peran

1. Buka **Lainnya → Direktori lokal**.
2. Lihat tiga usaha, atau ketik sebagian nama usaha untuk menyaring daftar.
3. Jika tidak ada yang cocok, daftar hanya kosong tanpa pesan pencarian.

### 4.12 Admin, wilayah, anggota, dan analitik — pengelola

1. Masuk sebagai salah satu pengelola.
2. Buka **Lainnya** → **Wilayah & Banjar**, **Anggota & tim**, atau **Analitik**.
3. Lihat daftar atau angka yang tersedia. Tidak ada tindakan lanjutan.
4. Super Admin saja dapat membuka **Lainnya → Administrasi platform** untuk melihat daftar nama peran.
5. Pengelolaan yang benar-benar dapat dilakukan pengelola hanya meninjau laporan dan menerbitkan pengumuman.

### 4.13 Mengganti bahasa — semua peran, termasuk sebelum masuk

1. Pilih **Bahasa Indonesia**, **English**, atau **Basa Bali** di layar selamat datang, header atas, atau Profil & pengaturan.
2. Teks berubah langsung tanpa memindahkan halaman atau menghapus data.
3. Pilihan bahasa disimpan dan tetap dipakai setelah refresh, keluar, maupun reset data.

### 4.14 Install PWA dan penggunaan offline — semua peran

1. Buka **Lainnya → Bantuan & panduan** untuk membaca petunjuk: tambahkan aplikasi ke layar utama melalui menu browser.
2. Gunakan menu instal/tambahkan ke layar utama dari browser. Aplikasi tidak memiliki tombol instal sendiri.
3. Manifest menyediakan nama Pecalang.com, mode `standalone`, dan ikon 192 serta 512 px, ditambah ikon untuk Apple.
4. Pada build produksi, service worker terdaftar dan menyimpan kerangka aplikasi, logo, ikon, serta file JS/CSS.
   - Navigasi halaman: coba jaringan dulu; jika gagal, gunakan `index.html` dari cache.
   - Aset lain: gunakan cache dulu, lalu jaringan jika belum ada.
5. Setelah kunjungan online pertama berhasil, aplikasi dapat dibuka kembali saat offline dan menampilkan banner offline. Perubahan tetap tersimpan di perangkat.

### 4.15 Ganti peran, reset, dan keluar — semua peran

**Ganti peran**
1. Buka avatar **M** atau **Lainnya → Profil & pengaturan**.
2. Pilih peran baru pada dropdown. Menu dan akses berubah seketika; pengguna tetap di halaman profil.
3. Seluruh data demo tetap sama dan dibagikan ke semua peran.

**Reset data**
1. Buka Profil & pengaturan → **Reset data demo**.
2. Tekan **Konfirmasi** → laporan, patroli, SOS, iuran, kehadiran, status notifikasi, dan pengumuman buatan pengguna dikosongkan.
3. Pengguna kembali ke Beranda dengan peran dan bahasa yang sama.

**Keluar**
1. Buka Profil & pengaturan → **Keluar**. Tanpa konfirmasi, kembali ke layar selamat datang.
2. Data demo tidak dihapus dan muncul lagi saat masuk kembali.

## 5. Yang belum lengkap, placeholder, dan berbeda dari spesifikasi

### Akses dan akun
- Tidak ada onboarding bertahap, pembuatan akun, OTP, lupa kata sandi, pengaturan profil awal, persetujuan syarat & privasi, atau layar sesi berakhir. Spesifikasi meminta versi simulasi untuk fitur-fitur tersebut.
- Peran hanya berupa dropdown, bukan kartu pilihan peran seperti pada addendum desain. Tidak ada pemisahan data antarperan atau antarwilayah. Contohnya, Admin Banjar dan Bendesa Adat memiliki akses yang persis sama.
- Beranda hampir sama untuk semua peran. Tidak ada statistik, aktivitas terbaru, status tugas, atau status laporan di Beranda, serta tidak ada filter dashboard.

### Modul yang tidak sesuai alur spesifikasi
- **Laporan:** tidak ada tingkat keparahan, tanggal/waktu kejadian, lampiran foto, pilihan lokasi selain teks, pencarian, filter, penugasan, eskalasi, penolakan, permintaan informasi tambahan, maupun audit trail. Laporan baru tidak mencatat pembuatnya. Tidak ada laporan contoh di awal.
  - Catatan pengelola terlihat oleh semua peran, sehingga bukan catatan internal.
  - Saat detail laporan dibuka, kolom catatan selalu kosong. Menyimpannya tanpa mengisi akan menghapus catatan lama.
- **Patroli:** hanya input kode manual. Tidak ada pemindai QR/barcode simulasi, peta, rute, pilihan wilayah/shift, timer, jarak, foto, atau penjelasan titik yang terlewat. Semua titik memakai kode yang sama.
- **SOS:** tidak ada lampiran foto, peta, izin lokasi, beberapa petugas, atau perubahan status dari waktu ke waktu. Hanya ID yang disimpan. Kategori dan deskripsi formulir SOS dipakai bersama dengan formulir laporan, sehingga isian yang belum dikirim bisa muncul di formulir satunya.
- **Notifikasi dan pengumuman:** tidak ada kategori/prioritas, pengaturan notifikasi, detail pesan, konfirmasi penerimaan, kotak masuk pesan, edit pengumuman, atau pemilihan penerima.
- **Kartu digital:** tidak ada registrasi Tamiu, data tuan rumah/tujuan, check-in/check-out, riwayat kartu, atau verifikasi kartu. Tamiu juga tidak mendapat halaman khusus aturan lokal atau kontak tepercaya.
- **Iuran:** tidak ada rincian bulanan/tujuan dana, status pending atau gagal, kuitansi, riwayat transaksi, ringkasan dana, maupun sponsor. Metode pembayaran yang dipilih tidak disimpan.
- **Agenda dan direktori:** hanya satu agenda dan tiga usaha. Tidak ada kalender, detail, pembuatan/edit agenda, filter kategori, informasi kontak/jam buka, pendaftaran usaha, FAQ, atau aturan komunitas khusus seperti Nyepi.
- **Wilayah, anggota, analitik, admin:** hanya daftar informasi. Tidak ada CRUD, penugasan, jadwal shift, grafik, filter tanggal, ekspor, pengaturan akses modul, atau log audit.
- **Profil:** tidak dapat mengedit profil, kontak, kata sandi, preferensi notifikasi, atau tampilan.

### Bahasa
- Bahasa awal adalah **Bahasa Indonesia**, sedangkan addendum mewajibkan **English** sebagai bahasa awal. Bagian awal spesifikasi memang menyebut Bahasa Indonesia sebagai utama, tetapi addendum dinyatakan lebih diutamakan.
- Basa Bali hanya berbeda dari Bahasa Indonesia pada **6 dari 143 teks**: judul selamat datang, "Basa", menu "Liyanan", kategori "Lainnya" yang juga menjadi "Liyanan", "Krama", dan sapaan "Rahajeng Rauh". 137 teks lainnya sama dengan Bahasa Indonesia.
- Beberapa teks ditulis langsung dalam kode, misalnya "Gotong Royong Banjar Sari" dan label `DEMO · 2028`. Format tanggal dan mata uang untuk Basa Bali memakai format Indonesia. Terjemahan berada dalam satu file, tanpa pustaka i18n.

### PWA, data, dan desain
- Tidak ada halaman khusus offline fallback, antrean sinkronisasi offline, atau status sinkronisasi.
- Tidak ada mock API atau lapisan layanan; semua data contoh ditulis langsung di `App.tsx`. Laporan, riwayat patroli, dan catatan patroli kosong pada awalnya.
- Pencarian modul dan direktori tidak menampilkan pesan saat hasil kosong, meskipun terjemahan **"Tidak ada hasil yang cocok."** tersedia. Konfirmasi dan dialog belum memiliki penanganan khusus untuk tombol Escape di kode.
- Tidak ada foto atau ilustrasi lingkungan Bali, layar splash, skeleton loading, bottom sheet, maupun pengelompokan modul di Lainnya.
- Warna merah dipakai sebagai warna utama semua tombol utama dan navigasi aktif, sesuai addendum branding; spesifikasi awal sempat meminta merah hanya untuk kondisi bahaya. Badge status memakai satu gaya warna yang sama dan hanya membedakan status lewat teks.
- Tidak ada skrip atau rangkaian tes otomatis di `package.json`; yang tersedia hanya `dev`, `build`, dan `lint`.

### Ketercapaian 8 skenario uji spesifikasi
- **1 — Warga, kekhawatiran:** bisa dicoba, dengan linimasa SOS yang sangat sederhana.
- **2 — Pecalang, patroli:** bisa dicoba dengan kode manual, tanpa pemindaian atau peta.
- **3 — Kepala Pecalang, penugasan patroli:** belum bisa.
- **4 — Tinjauan insiden:** sebagian; ada catatan dan perubahan status, tanpa audit trail lengkap.
- **5 — Registrasi Tamiu:** belum bisa; hanya melihat kartu.
- **6 — Iuran warga:** sebagian; hanya pembayaran yang langsung berhasil.
- **7 — Pengawasan Desa Adat:** sebagian; wilayah dapat dilihat, laporan dapat ditinjau, dan pengumuman dapat diterbitkan, tetapi analitik hanya berupa hitungan.
- **8 — Administrasi platform:** sebagian; hanya melihat daftar peran dan mereset data demo.
