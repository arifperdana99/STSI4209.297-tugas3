# SITTA Bahan Ajar UT - Tugas Praktik 3 Vue.js

Aplikasi website sederhana berbasis Vue.js untuk pengelolaan stok bahan ajar, input delivery order, dan tracking pengiriman bahan ajar Universitas Terbuka.

## Hasil Tampilan

### Halaman Stok Bahan Ajar

Menampilkan data stok, form tambah/update stok, status stok, dan tabel bahan ajar.

![Halaman stok bahan ajar](assets/img/ss-01-stok.png)

### Filter Stok Aktif

Contoh filter UT-Daerah, filter stok menipis, dependent option kategori, dan hasil tabel setelah filter.

![Filter stok aktif](assets/img/ss-02-filter-stok.png)

### Form Input Delivery Order

Menampilkan nomor DO otomatis, input mahasiswa, ekspedisi, pilihan paket, detail isi paket, dan total harga.

![Form input delivery order](assets/img/ss-03-order-form.png)

### Tracking Delivery Order

Menampilkan pencarian DO, detail pengiriman, paket bahan ajar, total harga, dan progress perjalanan.

![Tracking delivery order](assets/img/ss-04-tracking.png)

## Fitur

- Menampilkan daftar stok bahan ajar berdasarkan data JSON.
- Filter stok berdasarkan UT-Daerah dan kategori mata kuliah.
- Dependent option: filter kategori muncul setelah UT-Daerah dipilih.
- Filter stok menipis dan stok kosong.
- Sort berdasarkan judul, stok, dan harga.
- Status stok: Aman, Menipis, dan Kosong.
- Tooltip catatan stok saat status di-hover.
- Tambah, edit, dan hapus data stok dengan validasi sederhana.
- Modal konfirmasi sebelum menghapus stok.
- Tracking Delivery Order berdasarkan nomor DO atau NIM.
- Enter untuk submit pencarian, Esc untuk reset pencarian.
- Input delivery order baru dengan nomor DO otomatis.
- Detail paket bahan ajar dan total harga otomatis.
- Tambah progress perjalanan pengiriman.

## Teknologi

- HTML
- CSS
- JavaScript
- Vue.js 2 CDN
- JSON sebagai dummy data

## Struktur Proyek

```text
tugas3-vue-ut/
├─ index.html
├─ assets/
│  ├─ css/
│  │  └─ style.css
│  └─ img/
│     └─ hasil-aplikasi.png
├─ data/
│  └─ dataBahanAjar.json
├─ js/
│  ├─ app.js
│  ├─ components/
│  │  ├─ app-modal.js
│  │  ├─ do-tracking.js
│  │  ├─ order-form.js
│  │  ├─ status-badge.js
│  │  └─ stock-table.js
│  └─ services/
│     └─ api.js
└─ templates/
   ├─ app-modal.html
   ├─ do-tracking.html
   ├─ order-form.html
   ├─ status-badge.html
   └─ stock-table.html
```

## Cara Menjalankan

Jalankan aplikasi lewat local server, jangan langsung double-click `index.html`, karena aplikasi membaca file JSON dan template HTML memakai `fetch()`.

Masuk ke folder proyek:

```powershell
cd STSI4209.297-tugas3
```

Jalankan server lokal dengan Node.js:

```powershell
node server.js
```

Buka browser:

```text
http://localhost:8000
```

## Catatan

Aplikasi ini memakai Vue.js dari CDN, jadi koneksi internet diperlukan saat pertama kali halaman dimuat.
