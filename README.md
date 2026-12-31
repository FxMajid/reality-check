<div align="center">
  <img src="public/scout.webp" alt="Maskot kamera Reality Check" width="260">
  <h1>Reality Check · Asli atau AI?</h1>
  <p>Kuis foto berbahasa Indonesia untuk 2–8 tim.</p>
  <a href="https://aibattle-quiz.vercel.app/">Mainkan di browser</a>
</div>

## Cara bermain

Pemandu memilih **Buat permainan**, lalu mengatur nama tim, jumlah soal (6, 12 atau 18) dan waktu menjawab (15, 30, 45 atau 60 detik). Untuk delapan peserta, pengaturan awalnya empat tim berisi dua orang.

- **HP per tim** — Buka lobi dan tampilkan kode QR. Satu anggota dari setiap tim memindai kode dan memilih nama tim. Pemandu memulai setelah semua tim siap. Setiap jawaban benar bernilai 700 poin dengan bonus kecepatan hingga 300 poin.
- **Satu layar** — Pemandu mencatat jawaban setiap tim tanpa bonus kecepatan. Mode ini juga membutuhkan server permainan.

Pada tiga soal terakhir, cari gambar AI dari sepasang gambar. Setelah setiap soal, buka pembahasan dan perbesar detail bertanda lingkaran. Ciri visual bisa mengecoh. Label mengikuti sumber foto atau catatan pembuatan gambar AI.

Musik hanya diputar pada perangkat pemandu. Tombol pengeras suara mengatur volume. Kode ruang berlaku 24 jam. Gunakan browser yang sama untuk masuk kembali sebagai pemandu atau melanjutkan sesi tim.

## Reaksi langsung

Dalam mode **HP per tim**, setelah mengunci jawaban, ketuk 😂 🔥 😱 👏 🤔 😎 selama masih ada tim yang menjawab. Setiap tim bisa mengirim maksimal 3 reaksi per soal dengan jeda 3 detik. Tombol hilang ketika semua tim yang bertanding sudah menjawab atau waktu habis.

Emoji melayang di tepi layar pemandu dengan bingkai warna tim. Pemandu bisa menyembunyikan atau menampilkannya lewat tombol **Reaksi** di samping daftar tim. Reaksi tidak memengaruhi jawaban maupun skor. Server menghapus reaksi saat pembahasan dibuka.

## Aturan kompetisi

Ketiga fitur ini otomatis aktif di kedua mode. Permainan yang sudah berjalan dengan aturan lama tetap memakai aturan semula sampai pemandu memilih **Main lagi**.

- **Win Streak** — Setiap 3 jawaban benar beruntun memberi tambahan 300 poin. Bonus muncul lagi pada jawaban benar ke-6, ke-9, dan seterusnya. Salah atau melewatkan soal mengulang hitungan dari nol.
- **Double Points** — Pada soal ke-6, 12, dan 18, poin jawaban dan kecepatan dikalikan dua. Bonus Win Streak ditambahkan sesudahnya. Contohnya, enam jawaban benar berturut-turut dalam mode satu layar menghasilkan 1.700 poin pada soal keenam (2 × 700 + 300).
- **Sudden Death** — Jika posisi pertama seri setelah soal reguler terakhir, hanya tim teratas yang ikut ronde A/B tambahan. Tim lain bisa menonton. Jawaban benar mendapat 1 poin tanpa bonus kecepatan, pengganda, atau Win Streak. Jika semua benar atau semua salah, semua finalis bertahan. Pemandu melanjutkan hingga ada satu pemenang atau sampai 5 ronde tambahan. Tim yang masih seri di puncak menjadi juara bersama.

## Bank soal

Ada 100 gambar dengan pembahasan, terdiri dari 51 foto bersumber dan 49 gambar buatan AI. Pilih **Bertahap** untuk melewati ronde mudah, sedang, lalu sulit. Pilih **Mudah**, **Sedang**, atau **Sulit** untuk mempertahankan satu tingkat pada semua soal tunggal.

Tiga soal terakhir memakai pasangan A/B dari 35 pasangan bertema serupa. Setiap pasangan berisi satu foto asli dan satu gambar AI. Tingkat kesulitan soal tunggal tidak membatasi babak final. Pemandu bisa membuka pembahasan kedua gambar dan tautan foto pembanding. Tekan **Main lagi** di ruang yang sama untuk menghindari gambar dari pertandingan sebelumnya.

Sebagian kejanggalan sengaja diminta saat membuat gambar AI. Saat membahas soal sulit, ajak tim menjelaskan apa yang masih perlu diperiksa dan bandingkan dengan sumber fotonya.

## Menjalankan secara lokal

Gunakan Node.js 24 dan npm. Dari direktori utama proyek, jalankan perintah berikut.

```sh
npm ci
npm run db:local
npm run dev
```

Buka alamat yang dicetak terminal. Untuk menguji satu layar, gunakan browser di komputer yang menjalankan server. Untuk simulasi beberapa tim di komputer yang sama, gunakan profil browser terpisah agar identitas perangkat berbeda. Kode QR pada localhost hanya mengarah ke perangkat itu sendiri. Untuk bermain melalui HP gunakan tautan publik di atas atau server HTTPS yang dapat dijangkau peserta.

## Pemeriksaan dan build

```sh
npm test
npm run typecheck
npm run build
npm start
```

Perintah terakhir melayani hasil build secara lokal. Gim menggunakan React, TypeScript, Vinext, Cloudflare Workers dan D1. GitHub Pages saja tidak menjalankan API permainan. Untuk hosting sendiri, siapkan D1, ganti ID contoh pada `wrangler.jsonc` dengan ID basis data tujuan, lalu terapkan migrasi di `drizzle/` pada basis data tersebut. Jangan mengunggah token atau data sesi.

## Publikasi ke Vercel

[Mainkan Reality Check](https://aibattle-quiz.vercel.app/) tanpa login. Alamat ini juga digunakan untuk kode QR ketika pemandu membuka lobi dari Vercel.

- **Antarmuka** — Jalankan `npm ci` dan `npm run build:vercel` dengan Node.js 24. Vercel membaca `vercel.json` dan menyajikan isi `dist/vercel/`. Hasil build hanya berisi antarmuka dan aset publik.
- **Server permainan** — Browser menghubungi `https://reality-check-tim-8j.silkendune8.chatgpt.site/api/play`. Cloudflare Worker dan D1 di ChatGPT Sites menangani ruang, jawaban dan skor. Pertahankan layanan ini saat menggunakan Vercel. Untuk pengembangan lokal, `npm run dev` memakai API lokal.
- **Pembaruan** — Jika proyek Vercel terhubung ke repositori GitHub dengan cabang produksi `main`, setiap push ke cabang itu memicu build antarmuka. Perubahan API dan migrasi D1 perlu diterbitkan terpisah di server permainan. Periksa akses lintas domain di `app/api/play/route.ts` bila mengganti domain. Hanya alamat produksi Vercel yang diizinkan untuk permintaan lintas domain.

## Struktur

| Lokasi | Isi |
| --- | --- |
| `app/page.tsx` | Lobi, QR, pertanyaan, pembahasan, peringkat dan podium |
| `app/music.tsx` | Pemutaran dan transisi musik |
| `app/api/play/` | API, aturan skor, bank soal dan kunci jawaban |
| `db/` dan `drizzle/` | Skema dan migrasi D1 |
| `public/` | Gambar, font dan musik |
| `test/` | Pengujian logika kedua mode permainan |

Repositori ini berisi kunci jawaban. Untuk kompetisi, bagikan tautan permainan kepada peserta. Lihat [kredit aset](CREDITS.md) untuk sumber foto dan lisensinya.
