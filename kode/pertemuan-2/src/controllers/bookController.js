// src/controllers/bookController.js: logika untuk setiap endpoint
const books = require('../data/books');

// GET /api/books  (bisa ditambah ?title=clean untuk mencari)
const getAllBooks = (req, res) => {
  const { title } = req.query;
  let result = books;

  if (title) {
    const keyword = String(title).toLowerCase();
    result = books.filter((book) => book.title.toLowerCase().includes(keyword));
  }

  return res.status(200).json({
    status: 'success',
    total: result.length,
    data: result,
  });
};

// GET /api/books/:id
const getBookById = (req, res) => {
  const id = Number(req.params.id); // dari URL selalu teks, jadi diubah ke angka
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({
      status: 'fail',
      message: `Buku dengan id ${req.params.id} tidak ditemukan`,
    });
  }

  return res.status(200).json({ status: 'success', data: book });
};

// POST /api/books
const createBook = (req, res) => {
  const { title, author, year, isFinished } = req.body ?? {};

  if (!title || String(title).trim() === '') {
    return res.status(400).json({ status: 'fail', message: 'Properti "title" wajib diisi' });
  }
  if (!author || String(author).trim() === '') {
    return res.status(400).json({ status: 'fail', message: 'Properti "author" wajib diisi' });
  }

  // Cari id terbesar, lalu tambah 1
  const newId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;

  const newBook = {
    id: newId,
    title: String(title),
    author: String(author),
    year: year ?? null,
    isFinished: isFinished ?? false,
  };

  books.push(newBook);

  return res.status(201).json({
    status: 'success',
    message: 'Buku berhasil ditambahkan',
    data: newBook,
  });
};

// PUT /api/books/:id  (hanya mengubah data yang dikirim)
const updateBook = (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: 'fail',
      message: `Buku dengan id ${req.params.id} tidak ditemukan`,
    });
  }

  const { title, author, year, isFinished } = req.body ?? {};

  if (title !== undefined && String(title).trim() === '') {
    return res.status(400).json({ status: 'fail', message: 'title tidak boleh kosong' });
  }

  const oldBook = books[index];
  books[index] = {
    id: oldBook.id,
    title: String(title ?? oldBook.title), // kalau tidak dikirim, pakai yang lama
    author: String(author ?? oldBook.author),
    year: year ?? oldBook.year,
    isFinished: isFinished ?? oldBook.isFinished,
  };

  return res.status(200).json({
    status: 'success',
    message: 'Buku berhasil diperbarui',
    data: books[index],
  });
};

// DELETE /api/books/:id
const deleteBook = (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({
      status: 'fail',
      message: `Buku dengan id ${req.params.id} tidak ditemukan`,
    });
  }

  books.splice(index, 1); // hapus 1 buku di posisi index

  return res.status(200).json({ status: 'success', message: 'Buku berhasil dihapus' });
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
