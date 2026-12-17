const express = require('express');
const router = express.Router();
const {
  getAllGallery,
  createGalleryItems,
  updateGalleryItem,
  deleteGalleryItem,
} = require('../controllers/galleryController');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

// Public route
router.get('/', getAllGallery);

// Admin-protected routes (supports single or multiple photos, auto-compressed to WebP)
router.post('/', authMiddleware, upload.array('photos', 20), createGalleryItems);
router.put('/:id', authMiddleware, upload.single('photo'), updateGalleryItem);
router.delete('/:id', authMiddleware, deleteGalleryItem);

module.exports = router;

