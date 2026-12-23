// src/routes/bookRoutes.js
const express = require('express');
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require('../controllers/bookController');
const verifyToken = require('../middlewares/verifyToken');

const router = express.Router();

router.get('/', getAllBooks);
router.get('/:id', getBookById);

// verifyToken jalan lebih dulu, baru createBook
router.post('/', verifyToken, createBook);

// TUGAS: dua endpoint ini belum memeriksa token. Pasang verifyToken seperti pada POST.
router.put('/:id', updateBook);
router.delete('/:id', deleteBook);

module.exports = router;
