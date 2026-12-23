// src/app.js: pengaturan aplikasi Express
const express = require('express');
const bookRoutes = require('./routes/bookRoutes');

const app = express();

app.use(express.json()); // supaya server bisa membaca kiriman JSON
app.use('/uploads', express.static('uploads')); // BARU: gambar bisa dibuka di browser
app.use('/api/books', bookRoutes);

module.exports = app;
