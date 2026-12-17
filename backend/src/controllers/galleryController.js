const Gallery = require('../models/Gallery');
const { getIsConnected } = require('../config/db');
const { processAndUploadImage, deleteImage } = require('../utils/imageProcessor');
const memoryStore = require('../utils/memoryStore');

/**
 * @desc Get all gallery photos
 * @route GET /api/gallery
 */
const getAllGallery = async (req, res) => {
  try {
    const {
      category,
      search,
      page = 1,
      limit = 60,
      publishedOnly = 'false',
    } = req.query;

    if (getIsConnected()) {
      const query = {};

      if (publishedOnly === 'true') {
        query.isPublished = true;
      }

      if (category && category !== 'All') {
        query.category = { $regex: new RegExp(`^${category}$`, 'i') };
      }

      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { category: { $regex: search, $options: 'i' } },
        ];
      }

      const parsedLimit = parseInt(limit, 10) || 60;
      const parsedPage = parseInt(page, 10) || 1;
      const skip = (parsedPage - 1) * parsedLimit;

      const total = await Gallery.countDocuments(query);
      const photos = await Gallery.find(query)
        .sort({ order: -1, createdAt: -1 })
        .skip(skip)
        .limit(parsedLimit);

      return res.json({
        success: true,
        count: photos.length,
        total,
        page: parsedPage,
        pages: Math.ceil(total / parsedLimit) || 1,
        photos,
      });
    }

    // Memory store fallback
    let filtered = [...(memoryStore.gallery || [])];
    if (publishedOnly === 'true') {
      filtered = filtered.filter((g) => g.isPublished);
    }
    if (category && category !== 'All') {
      filtered = filtered.filter((g) => g.category?.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (g) => g.title?.toLowerCase().includes(q) || g.category?.toLowerCase().includes(q)
      );
    }

    return res.json({
      success: true,
      count: filtered.length,
      total: filtered.length,
      page: 1,
      pages: 1,
      photos: filtered,
    });
  } catch (error) {
    console.error('Error fetching gallery:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
};

/**
 * @desc Upload one or more gallery photos (compressed to WebP)
 * @route POST /api/gallery
 */
const createGalleryItems = async (req, res) => {
  try {
    const { title, category, order, isPublished } = req.body;
    const files = req.files && req.files.length > 0 ? req.files : req.file ? [req.file] : [];

    if (files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please select at least one photo to upload',
      });
    }

    const parsedOrder = order !== undefined ? parseInt(order, 10) || 0 : 0;
    const parsedPublished = isPublished === undefined ? true : String(isPublished) === 'true';
    const cleanCategory = category ? category.trim() : 'Campus';

    const createdItems = [];

    for (const file of files) {
      const uploaded = await processAndUploadImage(
        file.buffer,
        file.originalname,
        'atom_gallery',
        { maxDimension: 1600, quality: 80 }
      );

      const itemTitle =
        title && title.trim()
          ? title.trim()
          : file.originalname.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim() || 'Campus Moment';

      const itemData = {
        title: itemTitle,
        category: cleanCategory,
        image: {
          url: uploaded.url,
          public_id: uploaded.public_id,
          format: 'webp',
          width: uploaded.width,
          height: uploaded.height,
        },
        order: parsedOrder,
        isPublished: parsedPublished,
      };

      if (getIsConnected()) {
        const created = await Gallery.create(itemData);
        createdItems.push(created);
      } else {
        const fallbackItem = {
          _id: `gallery-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          ...itemData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        if (!memoryStore.gallery) memoryStore.gallery = [];
        memoryStore.gallery.unshift(fallbackItem);
        createdItems.push(fallbackItem);
      }
    }

    return res.status(201).json({
      success: true,
      message: `${createdItems.length} photo${createdItems.length > 1 ? 's' : ''} compressed to WebP and added to gallery`,
      photos: createdItems,
      photo: createdItems[0],
    });
  } catch (error) {
    console.error('Error uploading gallery photos:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc Update gallery item (title, category, visibility, or replace photo in WebP)
 * @route PUT /api/gallery/:id
 */
const updateGalleryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, order, isPublished } = req.body;
    const file = req.file || (req.files && req.files[0]);

    if (getIsConnected()) {
      const existing = await Gallery.findById(id);
      if (!existing) {
        return res.status(404).json({ success: false, message: 'Gallery photo not found' });
      }

      if (title !== undefined) existing.title = title.trim() || 'Campus Moment';
      if (category !== undefined) existing.category = category.trim() || 'Campus';
      if (order !== undefined) existing.order = parseInt(order, 10) || 0;
      if (isPublished !== undefined) existing.isPublished = String(isPublished) === 'true';

      if (file) {
        if (existing.image?.public_id) {
          await deleteImage(existing.image.public_id).catch(() => {});
        }
        const uploaded = await processAndUploadImage(
          file.buffer,
          file.originalname,
          'atom_gallery',
          { maxDimension: 1600, quality: 80 }
        );
        existing.image = {
          url: uploaded.url,
          public_id: uploaded.public_id,
          format: 'webp',
          width: uploaded.width,
          height: uploaded.height,
        };
      }

      const updated = await existing.save();
      return res.json({
        success: true,
        message: 'Gallery photo updated successfully',
        photo: updated,
      });
    }

    // Memory store fallback
    const idx = (memoryStore.gallery || []).findIndex((g) => g._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Gallery photo not found' });
    }

    const item = memoryStore.gallery[idx];
    if (title !== undefined) item.title = title.trim() || 'Campus Moment';
    if (category !== undefined) item.category = category.trim() || 'Campus';
    if (order !== undefined) item.order = parseInt(order, 10) || 0;
    if (isPublished !== undefined) item.isPublished = String(isPublished) === 'true';

    if (file) {
      const uploaded = await processAndUploadImage(
        file.buffer,
        file.originalname,
        'atom_gallery',
        { maxDimension: 1600, quality: 80 }
      );
      item.image = {
        url: uploaded.url,
        public_id: uploaded.public_id,
        format: 'webp',
        width: uploaded.width,
        height: uploaded.height,
      };
    }
    item.updatedAt = new Date().toISOString();

    return res.json({
      success: true,
      message: 'Gallery photo updated (offline store)',
      photo: item,
    });
  } catch (error) {
    console.error('Error updating gallery photo:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc Delete gallery photo
 * @route DELETE /api/gallery/:id
 */
const deleteGalleryItem = async (req, res) => {
  try {
    const { id } = req.params;

    if (getIsConnected()) {
      const item = await Gallery.findById(id);
      if (!item) {
        return res.status(404).json({ success: false, message: 'Gallery photo not found' });
      }

      if (item.image?.public_id) {
        await deleteImage(item.image.public_id).catch(() => {});
      }

      await Gallery.findByIdAndDelete(id);
      return res.json({ success: true, message: 'Gallery photo deleted successfully' });
    }

    const idx = (memoryStore.gallery || []).findIndex((g) => g._id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Gallery photo not found' });
    }

    const removed = memoryStore.gallery.splice(idx, 1)[0];
    if (removed.image?.public_id) {
      await deleteImage(removed.image.public_id).catch(() => {});
    }

    return res.json({ success: true, message: 'Gallery photo deleted successfully' });
  } catch (error) {
    console.error('Error deleting gallery photo:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllGallery,
  createGalleryItems,
  updateGalleryItem,
  deleteGalleryItem,
};

