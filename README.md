# Latihan Soal UAS · PGSD Semester 5

Aplikasi web untuk berlatih soal pilihan ganda UAS PGSD Semester 5. Cukup dibuka lewat browser, tanpa akun dan tanpa instal. Bisa dipasang ke layar utama HP seperti aplikasi, dan tetap bisa dibuka saat offline.

## Isi

- **1.124 soal** dari **6 mata kuliah**
- **Soal Baru 🔥** dan **Soal Lama** untuk setiap mata kuliah

| Kode | Mata kuliah |
|------|-------------|
| SPGK4411 | Pembelajaran Tematik Terintegrasi di SD |
| SPGK4410 | Strategi Pembelajaran Kontemporer di SD |
| SPGK4202 | Konsep Dasar IPA di SD |
| SPGK4103 | Geometri & Pengukuran Dasar di SD |
| FSIK4102 | Komunikasi Personal Bermedia |
| FSIK4107 | Psikologi Komunikasi |

## Fitur

- **Mode latihan:** periksa jawaban per soal, lengkap dengan pembahasan.
- **Mode ujian:** soal dikerjakan dulu, dinilai setelah dikumpulkan, dengan pengatur waktu.
- **Tandai ragu** untuk soal yang ingin dicek ulang.
- **Catatan pribadi** di setiap soal.
- **Penanda mata kuliah dan versi** (Soal Baru atau Soal Lama) di setiap kartu soal.
- **Tampilan:** tema terang, gelap, atau kertas; pilihan warna aksen; ukuran teks bisa diperbesar atau diperkecil (A− / A+).
- **Responsif:** nyaman di HP, tablet, dan laptop.
- **Offline dan bisa dipasang** sebagai aplikasi (PWA).

## Privasi dan data

Progres, tanda ragu, catatan, dan pengaturan tampilan disimpan di **penyimpanan browser** pada perangkat yang dipakai (localStorage). Tidak ada data yang dikirim ke server.

Konsekuensinya: progres tidak berpindah antarperangkat, dan akan hilang jika data situs browser dihapus.

## Struktur file

```
index.html            ← seluruh aplikasi (tampilan, skrip, soal, gambar)
sw.js                 ← service worker (cache dan mode offline)
manifest.webmanifest  ← pengaturan pemasangan sebagai aplikasi
icon-192.png          ← ikon
icon-512.png          ← ikon
apple-touch-icon.png  ← ikon untuk iPhone/iPad
README.md             ← berkas ini
```

Keenam berkas aplikasi harus berada di folder yang sama.

## Cara memakai

1. Buka alamat situsnya di browser.
2. Pilih versi soal dan mata kuliah, lalu mulai latihan atau ujian.
3. (Opsional) Pasang ke layar utama lewat menu browser: **Tambahkan ke layar utama** atau **Instal aplikasi**.

## Cara menerbitkan lewat GitHub Pages

1. Unggah semua berkas di atas ke repositori GitHub.
2. Buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu sekitar 1–2 menit. Alamat situsnya akan tampil di halaman yang sama.

## Memperbarui

Unggah ulang `index.html` (dan berkas lain yang berubah) ke repositori. Halaman memakai jaringan lebih dulu, jadi versi terbaru tampil begitu perangkat online. Jika isi `sw.js` berubah, muncul banner **Versi baru tersedia**. Ketuk **Perbarui** untuk memakainya; progres tetap aman.

## Catatan

Pembahasan dirangkum dari modul mata kuliah dan dapat mengandung kekeliruan. Soal yang kunci atau isinya bermasalah diberi tanda ⚠. Jadikan ini bahan latihan, bukan rujukan tunggal.
