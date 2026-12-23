// src/services/storageService.firebase.js: versi Firebase Storage (butuh paket Blaze)
// Cara pakai: di bookController.js ganti '../services/storageService'
// menjadi '../services/storageService.firebase'
const { randomUUID } = require('node:crypto');
const { getStorage } = require('firebase-admin/storage');
require('../config/firebase'); // pastikan Firebase sudah terhubung

const bucket = getStorage().bucket(process.env.FIREBASE_STORAGE_BUCKET);

const uploadImage = async (file) => {
  const extension = file.mimetype.split('/')[1];
  const path = `books/${randomUUID()}.${extension}`;
  const token = randomUUID(); // kunci acak supaya gambar bisa dibuka lewat URL

  await bucket.file(path).save(file.buffer, {
    resumable: false,
    metadata: {
      contentType: file.mimetype,
      metadata: { firebaseStorageDownloadTokens: token },
    },
  });

  return `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(path)}?alt=media&token=${token}`;
};

module.exports = { uploadImage };
