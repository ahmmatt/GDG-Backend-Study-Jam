# Website materi Study Jam Backend

## Memasang di Netlify

1. Di app.netlify.com pilih Add new project, lalu Import an existing project.
2. Pilih GitHub, lalu repository GDG-Backend-Study-Jam.
3. Pengaturannya terisi dari `netlify.toml`: folder yang ditampilkan adalah `website`, tanpa build command.
4. Tekan Deploy. Setelah itu, setiap push ke branch `main` memperbarui website otomatis.

## Melihat di laptop sebelum push

Dari folder yang berisi `website`, jalankan `npx serve -s website`, lalu buka alamat yang muncul di terminal.
Kalau `index.html` dibuka langsung dengan klik dua kali, materinya tetap jalan, tapi alamat di browser tidak berubah.
File `_redirects` dipakai Netlify supaya alamat seperti `/rest-api/3` bisa dibuka langsung. Jangan dihapus.

## Screenshot yang perlu diambil

Simpan sebagai PNG di folder `img`. Gambar langsung muncul di website. Selama belum ada, peserta tidak melihat apa-apa, dan tempatnya hanya terlihat saat Catatan pengajar aktif.
Sensor API key, email, token, dan ID project.

- [ ] `img/p1-postman-body.png`: Postman dengan tab Body, pilihan raw, dan JSON.
- [ ] `img/p2-buat-project.png`: Halaman awal Firebase Console dan tombol untuk membuat project.
- [ ] `img/p2-auth-menu.png`: Menu Security lalu Authentication.
- [ ] `img/p2-email-password.png`: Email/Password dalam keadaan aktif.
- [ ] `img/p2-add-user.png`: Pengguna percobaan sudah muncul di tab Users.
- [ ] `img/p2-service-account.png`: Tab Service accounts dan tombol Generate new private key.
- [ ] `img/p2-login-postman.png`: Hasil login di Postman dengan idToken yang disensor.
- [ ] `img/p2-bearer.png`: Tab Authorization dengan pilihan Bearer Token.
- [ ] `img/p3-firestore-menu.png`: Menu Databases & Storage lalu Firestore.
- [ ] `img/p3-create-db.png`: Pilihan lokasi dan production mode.
- [ ] `img/p3-data-firestore.png`: Collection books berisi satu document di Firebase Console.
- [ ] `img/p4-form-data.png`: Tab form-data dengan baris cover bertipe File.

## Mengubah isi

Buka `index.html`. Isi file kode ada di bagian `data-file`, dan materi ada di bagian `const MEETINGS`.
Catatan pengajar bisa dibuka siapa saja lewat tombolnya, jadi jangan menulis rahasia di sana.
