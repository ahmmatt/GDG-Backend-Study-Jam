// src/controllers/bookController.js: teks di Firestore, gambar di tempat lain
const { adminDb } = require('../config/firebase');
const { uploadImage } = require('../services/storageService'); // BARU

const booksCollection = adminDb.collection('books');

// GET /api/books  (publik)
const getAllBooks = async (req, res) => {
  try {
    const { title } = req.query;

    const snapshot = await booksCollection.get(); // tunggu jawaban database
    let books = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    if (title) {
      const keyword = String(title).toLowerCase();
      books = books.filter((book) => String(book.title).toLowerCase().includes(keyword));
    }

    return res.status(200).json({ status: 'success', total: books.length, data: books });
  } catch (error) {
    console.error('Error getAllBooks:', error.message);
    return res.status(500).json({ status: 'error', message: 'Gagal mengambil data buku' });
  }
};

// GET /api/books/:id
const getBookById = async (req, res) => {
  try {
    const { id } = req.params; // id Firestore berupa teks acak, tidak perlu Number()
    const doc = await booksCollection.doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        status: 'fail',
        message: `Buku dengan id ${id} tidak ditemukan`,
      });
    }

    return res.status(200).json({ status: 'success', data: { id: doc.id, ...doc.data() } });
  } catch (error) {
    console.error('Error getBookById:', error.message);
    return res.status(500).json({ status: 'error', message: 'Gagal mengambil data buku' });
  }
};

// POST /api/books  (JSON biasa, atau form-data dengan file "cover")
const createBook = async (req, res) => {
  try {
    const { title, author, year, isFinished, cover } = req.body ?? {};

    if (!title || String(title).trim() === '') {
      return res.status(400).json({ status: 'fail', message: 'Properti "title" wajib diisi' });
    }
    if (!author || String(author).trim() === '') {
      return res.status(400).json({ status: 'fail', message: 'Properti "author" wajib diisi' });
    }

    // BARU: di Postman, tipe "cover" masih Text, belum diubah ke File
    if (cover !== undefined && !req.file) {
      return res.status(400).json({ status: 'fail', message: 'Field "cover" harus bertipe File' });
    }

    // BARU: semua isi form-data berupa teks, jadi diubah dulu ke tipe yang benar
    const yearNumber = year ? Number(year) : null;
    if (Number.isNaN(yearNumber)) {
      return res.status(400).json({ status: 'fail', message: 'Properti "year" harus angka' });
    }
    const finished = isFinished === true || isFinished === 'true';

    // BARU: simpan gambar kalau ada, lalu catat alamatnya
    const coverUrl = req.file ? await uploadImage(req.file) : null;

    const newBook = {
      title: String(title),
      author: String(author),
      year: yearNumber,
      isFinished: finished,
      coverUrl, // yang disimpan di database hanya alamat gambar
      createdBy: req.user.uid,
      createdAt: new Date().toISOString(),
    };

    const docRef = await booksCollection.add(newBook);

    return res.status(201).json({
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: { id: docRef.id, ...newBook },
    });
  } catch (error) {
    console.error('Error createBook:', error.message);
    return res.status(500).json({ status: 'error', message: 'Gagal menyimpan data buku' });
  }
};

// PUT /api/books/:id
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const docRef = booksCollection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        status: 'fail',
        message: `Buku dengan id ${id} tidak ditemukan`,
      });
    }

    const { title, author, year, isFinished } = req.body ?? {};

    if (title !== undefined && String(title).trim() === '') {
      return res.status(400).json({ status: 'fail', message: 'title tidak boleh kosong' });
    }

    // Kumpulkan hanya yang dikirim, karena Firestore menolak nilai undefined
    const updates = {};
    if (title !== undefined) updates.title = String(title);
    if (author !== undefined) updates.author = String(author);
    if (year !== undefined) updates.year = year;
    if (isFinished !== undefined) updates.isFinished = isFinished;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ status: 'fail', message: 'Tidak ada data yang diubah' });
    }

    updates.updatedAt = new Date().toISOString();
    await docRef.update(updates);

    return res.status(200).json({
      status: 'success',
      message: 'Buku berhasil diperbarui',
      data: { id: doc.id, ...doc.data(), ...updates },
    });
  } catch (error) {
    console.error('Error updateBook:', error.message);
    return res.status(500).json({ status: 'error', message: 'Gagal memperbarui data buku' });
  }
};

// DELETE /api/books/:id
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const docRef = booksCollection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({
        status: 'fail',
        message: `Buku dengan id ${id} tidak ditemukan`,
      });
    }

    await docRef.delete();

    return res.status(200).json({ status: 'success', message: 'Buku berhasil dihapus' });
  } catch (error) {
    console.error('Error deleteBook:', error.message);
    return res.status(500).json({ status: 'error', message: 'Gagal menghapus data buku' });
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
