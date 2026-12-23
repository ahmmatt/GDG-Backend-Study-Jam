// src/config/firebase.js: menghubungkan server ke Firebase
require('dotenv').config(); // harus paling atas, supaya isi .env terbaca

const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore'); // BARU

const serviceAccount = require(`../../${process.env.GOOGLE_APPLICATION_CREDENTIALS}`);

const app = initializeApp({ credential: cert(serviceAccount) });

const adminAuth = getAuth(app);
const adminDb = getFirestore(app); // BARU: koneksi ke database

module.exports = { adminAuth, adminDb };
