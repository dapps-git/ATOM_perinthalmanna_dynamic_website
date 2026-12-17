const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      default: 'Campus Moment',
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    category: {
      type: String,
      trim: true,
      default: 'Campus',
      maxlength: [80, 'Category cannot exceed 80 characters'],
    },
    image: {
      url: {
        type: String,
        required: [true, 'Image URL is required'],
      },
      public_id: {
        type: String,
        default: '',
      },
      format: {
        type: String,
        default: 'webp',
      },
      width: {
        type: Number,
      },
      height: {
        type: Number,
      },
    },
    order: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

gallerySchema.index({ isPublished: 1, order: -1, createdAt: -1 });

module.exports = mongoose.model('Gallery', gallerySchema);

