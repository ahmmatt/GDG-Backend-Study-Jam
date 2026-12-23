# Kode praktik Study Jam Backend

Satu folder untuk satu pertemuan. Isinya sama dengan kode di website.

## Menjalankan

1. Buka folder pertemuan di terminal, lalu `npm install`.
2. Mulai pertemuan 2: salin `.env.example` menjadi `.env`, lalu taruh `serviceAccountKey.json` di folder yang sama.
3. `npm run dev`

Butuh Node.js 22 atau lebih.

## Yang diperbaiki dari kode lama

- Judul berupa angka tidak lagi membuat server error 500 (pertemuan 1 dan 2).
- Token palsu atau kedaluwarsa dijawab 401, bukan 403.
- Mengubah buku tidak wajib mengirim title lagi (pertemuan 1 dan 2).
- `try...catch getApp()` dihapus karena tidak diperlukan.
- Library `firebase` dihapus. Server hanya memakai `firebase-admin`.
- Route POST ganda dan sisa tulisan `[cite: 2]` dihapus (pertemuan 3).
- PUT dan DELETE dipindah dari pertemuan 1 ke pertemuan 2, karena itu jawaban tugas.
- Pertemuan 4 baru: gambar disimpan di folder `uploads`. Versi Firebase Storage ada di `storageService.firebase.js`.

Jangan membagikan `.env` dan `serviceAccountKey.json`.
