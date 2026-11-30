# Ide pengembangan website

Kumpulan saran untuk membuat situs ini lebih dari sekadar CV dan portfolio.
Status: ✅ sudah, 🚧 sedang dikerjakan, ⬜ belum.

## Sudah dikerjakan

- ✅ **Lab** (`/lab/`): eksperimen undangan animasi dengan data fiktif (Alya & Raka).
- ✅ **Halaman /now**: apa yang sedang dikerjakan, dibangun, dipelajari, dimainkan.
- ✅ **Off court**: lapangan badminton sesuai skala yang bisa dimainkan.
- ✅ **Website RS Rizani** sebagai case study 02.

## Gelombang 1

- ⬜ **Catatan (tulisan pendek)**: 300–800 kata tentang masalah nyata, tanpa kode klien.
  Contoh judul: "Kenapa tombol Bayar harus aman ditekan dua kali", "Masking NIK yang tetap
  bisa dipakai kasir", "Form 40 field yang tidak bikin perawat kesal". Cukup MDX di repo.
  Membangun reputasi tanpa terlihat mencari kerja.
- ⬜ **Buku tamu yang menempel di ruler**: pesan pengunjung jadi tick kecil di ruler, di posisi
  scroll saat mereka menulis. Butuh backend kecil (Vercel + Redis atau Supabase) dan moderasi.
- ⬜ **Produk yang kamu buat**: kalau mesin undangan dijual, situs ini jadi etalasenya.
- ⬜ **Jurnal foto Banyuwangi**: foto tempat dengan koordinat ala "instrumen ukur".
  Hanya kalau memang suka memotret.

## Gelombang 2

### Anime (tipis-tipis: sebagai data dan selera, bukan visual)

Hindari gambar karakter (hak cipta) dan gaya visual anime yang bentrok dengan desain minimalis.

1. ⬜ **"Watching" di /now, otomatis**: tarik dari AniList (GraphQL publik, tanpa key) atau MAL.
   Progres episode digambar sebagai mini-ruler, misalnya "Ep 7 / 12".
2. ⬜ **Rak "Shelf" (`/shelf/`)**: 10–15 favorit, teks saja: judul, tahun, studio, satu kalimat
   kenapa suka. Jadi pembuka obrolan.
3. ⬜ **Easter egg**: misalnya tarik ruler ke 100 lalu ke 0 tiga kali, muncul title card episode
   ("Episode 08: The Contact Section"). Satu saja, jangan mengganggu.

### Lainnya

4. ⬜ **Halaman CV yang bisa dicetak (`/cv/`)**: dari data yang sama, tombol "Download PDF" lewat
   print CSS. Tidak perlu mengurus PDF terpisah, nomor HP bisa disembunyikan di versi web.
5. ✅ **Halaman 404 bertema** (`404.html`): jarum menyusuri penggaris sampai 100, kebablasan, lalu jatuh dan
   angkanya berubah jadi 404. Tick membesar mengikuti pointer.
6. ⬜ **Selisih waktu pengunjung**: "Kamu 1 jam di depan saya" atau "Kita di zona waktu yang sama".
7. ✅ **Command palette (Ctrl/⌘ + K)**: lompat ke section, studi kasus, atau halaman, salin email, ganti bahasa.
   Tiap section menampilkan posisinya di ruler (misalnya Lab di 041).
8. ✅ **Colophon / Uses** (`/colophon/`; bagian Uses muncul setelah `uses` di `src/data/profile.ts` diisi): cara situs ini dibuat (font, library, keputusan desain ruler) dan setup kerja.
9. ✅ **Toggle Bahasa Indonesia** (EN/ID di nav, `?lang=id`, ikut bahasa browser): untuk klien lokal dan orang rumah sakit.
10. ✅ **OG image per halaman** (`npm run og`, isi `VITE_SITE_URL` di `.env` setelah punya domain): kartu preview bergaya ruler saat link dibagikan di WhatsApp/LinkedIn.

11. ✅ **Animasi loading** (`src/loader/preloader.html`, disisipkan ke HTML oleh `vite.config.ts`): "kalibrasi
    penggaris". Odometer 000→100 dengan drum yang berputar, jarum menyusuri pita ukur yang tick-nya membesar saat
    dilewati, lalu pita tergulung ke tepi kanan dan lembar halaman terbelah di garis ukurnya. Sekali per sesi,
    dilewati kalau reduce motion aktif, semua gerak lewat CSS transform supaya tidak tersendat saat JS sibuk.

## Urutan yang disarankan

1. "Watching" + Shelf (kalau punya akun AniList/MAL)
2. /cv/ yang bisa dicetak + 404 bertema
3. Catatan, command palette, buku tamu ruler
