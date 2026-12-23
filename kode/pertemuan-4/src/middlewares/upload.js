// src/middlewares/upload.js: middleware untuk menerima file
const multer = require('multer');

const upload = multer({
  storage: multer.memoryStorage(), // file ditahan sebentar di RAM
  limits: { fileSize: 2 * 1024 * 1024 }, // maksimal 2 MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) return cb(null, true); // terima
    return cb(new Error('Tipe file harus JPG, PNG, atau WEBP')); // tolak
  },
});

// Menerima satu file dari field bernama "cover"
const uploadCover = (req, res, next) => {
  upload.single('cover')(req, res, (err) => {
    if (!err) return next();

    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ status: 'fail', message: 'Ukuran file maksimal 2 MB' });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({ status: 'fail', message: 'Nama field harus "cover", satu file saja' });
    }
    return res.status(400).json({ status: 'fail', message: err.message });
  });
};

module.exports = uploadCover;
