// src/services/storageService.js: menyimpan gambar ke folder uploads/ di laptop
const fs = require('node:fs/promises');
const { randomUUID } = require('node:crypto');

const uploadImage = async (file) => {
  const extension = file.mimetype.split('/')[1]; // "image/png" menjadi "png"
  const fileName = `${randomUUID()}.${extension}`; // nama acak supaya tidak bentrok

  await fs.mkdir('uploads', { recursive: true }); // buat folder kalau belum ada
  await fs.writeFile(`uploads/${fileName}`, file.buffer);

  return `http://localhost:${process.env.PORT || 3000}/uploads/${fileName}`;
};

module.exports = { uploadImage };
