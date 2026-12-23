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
const uploadCover = require('../middlewares/upload'); // BARU

const router = express.Router();

router.get('/', getAllBooks); // publik: siapa saja boleh melihat daftar buku

// Selain itu wajib login
router.get('/:id', verifyToken, getBookById);
router.post('/', verifyToken, uploadCover, createBook); // BARU: uploadCover di tengah
router.put('/:id', verifyToken, updateBook);
router.delete('/:id', verifyToken, deleteBook);

module.exports = router;
