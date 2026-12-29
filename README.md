# Tabir

Extension Chrome untuk memburamkan chat WhatsApp Web tertentu saat presentasi.

Kadang saat presentasi kita tetap perlu membuka WhatsApp Web, misalnya untuk mencari sesuatu, tetapi ada beberapa chat yang tidak boleh dibaca orang di ruangan. Tabir memburamkan chat yang kamu tandai, sementara chat lain tetap terbaca dan WhatsApp tetap bisa dipakai.

## Latar belakang

Tabir dibuat dalam sehari, dari belum pernah membuat extension browser sampai berfungsi penuh. Idenya sederhana, manipulasi DOM dan CSS, tetapi justru itu intinya: hal yang terlihat seperti fitur ajaib dari extension pihak ketiga ternyata bisa dibuat sendiri dengan kode yang pendek, bisa diaudit, dan tidak perlu dipercaya membabi buta.

## Fitur

- Blur selektif berdasarkan nama kontak atau grup
- Baris chat target diburamkan di daftar chat
- Isi percakapan target ikut diburamkan saat chat dibuka
- Daftar target dikelola lewat popup extension
- Perubahan daftar langsung berlaku tanpa refresh halaman
- Pencocokan nama tidak peka huruf besar-kecil
- `Alt+Shift+B` untuk blur semua chat sebagai tombol panik
- Semua berjalan lokal, tanpa server dan tanpa pengiriman data

## Cara pasang

Tabir belum diterbitkan di Chrome Web Store, jadi pemasangannya lewat mode pengembang Chrome.

1. Unduh atau clone repo ini.
2. Buka `chrome://extensions`.
3. Nyalakan **Developer mode** di kanan atas.
4. Klik **Load unpacked**, lalu pilih folder Tabir.
5. Buka atau refresh WhatsApp Web.
6. Klik ikon Tabir di toolbar untuk mengelola daftar chat yang diblur.

## Cara pakai

1. Buka popup Tabir.
2. Ketik nama kontak atau grup persis seperti yang tampil di WhatsApp, lalu klik **Tambah** atau tekan Enter. Huruf besar-kecil tidak masalah, tetapi ejaan, spasi, emoji, dan tanda baca harus sama.
3. Chat dengan nama itu akan blur di daftar chat dan saat percakapannya dibuka.
4. Klik **X** di samping nama untuk menghapusnya dari daftar.
5. Tekan `Alt+Shift+B` di WhatsApp Web untuk blur semua chat. Tekan lagi untuk kembali ke blur selektif.

Siapkan daftarnya sebelum presentasi. Blur selektif selalu aktif selama extension terpasang, jadi chat yang sudah ditandai akan tetap tertutup setiap WhatsApp Web dibuka.

## Privasi

Tabir dibuat sendiri karena extension blur pihak ketiga yang bisa mengakses halaman WhatsApp Web secara teknis juga bisa membaca isi chat. Tabir menghindari risiko itu dengan cara yang bisa diperiksa langsung dari kodenya:

- Hanya berjalan di `https://web.whatsapp.com/*`
- Hanya meminta izin `storage`
- Tidak punya server, analitik, atau permintaan jaringan
- Daftar nama disimpan di `chrome.storage.local`, di mesinmu sendiri
- Nama kontak dibaca secara lokal hanya untuk dicocokkan dengan daftar target
- Isi pesan tidak dibaca, disimpan, atau dikirim ke mana pun

## Cara kerja

Tabir terdiri dari tiga bagian:

- `popup.html`, `popup.css`, dan `popup.js` menampilkan daftar target dan menyimpannya ke `chrome.storage.local`.
- `content.js` membaca daftar itu, mendengarkan perubahan lewat `chrome.storage.onChanged`, dan mengamati perubahan DOM WhatsApp Web dengan `MutationObserver`. Setiap baris chat yang namanya cocok diberi class blur, dan area percakapan diburamkan jika judul chat yang terbuka cocok dengan daftar.
- `blur.css` menerapkan `filter: blur(8px)` ke baris chat dan area percakapan yang ditandai.

Karena blur-nya berupa CSS, elemen chat yang baru muncul juga langsung tertutup tanpa perlu dimuat ulang.

## Batasan

- Pencocokan berdasarkan nama tampilan, bukan identitas unik. Dua kontak atau grup dengan nama yang sama akan sama-sama diblur.
- Nama target yang muncul sebagai pengirim pesan di dalam grup, di panel profil, atau di notifikasi belum ikut diburamkan.
- Blur ini visual. Teks chat tetap ada di DOM halaman, jadi Tabir melindungi dari mata orang di ruangan, bukan dari orang yang memegang laptop dan membuka DevTools.
- Tabir bergantung pada struktur DOM WhatsApp Web. Jika WhatsApp mengubah selector internalnya, Tabir mungkin perlu disesuaikan.

## Struktur file

```text
tabir/
├── manifest.json
├── content.js
├── blur.css
├── popup.html
├── popup.css
├── popup.js
├── icon16.png
├── icon32.png
├── icon48.png
└── icon128.png
```