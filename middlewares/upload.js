const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');

const uploadDir = path.join(__dirname, '..', 'media');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${crypto.randomUUID()}${ext}`);
  }
});

const allowed = ['image/', 'video/', 'audio/'];

const fileFilter = (req, file, cb) => {
  if (allowed.some(prefix => file.mimetype.startsWith(prefix))) {
    return cb(null, true);
  }
  const err = new Error('Only image, video and audio files are allowed');
  err.status = 400;
  cb(err);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } // 50 MB
});

module.exports = { upload, uploadDir };