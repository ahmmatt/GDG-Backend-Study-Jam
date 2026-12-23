// src/middlewares/verifyToken.js: middleware untuk memeriksa token
const { adminAuth } = require('../config/firebase');

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization; // isinya: "Bearer eyJhbGci..."

  // Pemeriksaan 1: tokennya dibawa atau tidak?
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      status: 'fail',
      message: 'Akses ditolak. Kirim header Authorization: Bearer <token>',
    });
  }

  const idToken = authHeader.split(' ')[1]; // ambil bagian setelah kata Bearer

  // Pemeriksaan 2: tokennya asli dan belum kedaluwarsa?
  try {
    req.user = await adminAuth.verifyIdToken(idToken); // berisi uid, email, dll.
  } catch (error) {
    console.error('Verifikasi token gagal:', error.message);
    return res.status(401).json({
      status: 'fail',
      message: 'Token tidak valid atau sudah kedaluwarsa',
    });
  }

  return next(); // token valid, lanjut ke controller
};

module.exports = verifyToken;
