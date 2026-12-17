import React, { useState } from 'react';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Upload,
  AlertCircle,
  CheckCircle,
  Images,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';
import Modal from '../components/Modal';
import { uploadGalleryPhotos, updateGalleryPhoto, deleteGalleryPhoto } from '../services/api';

const GALLERY_CATEGORIES = [
  'All',
  'Campus',
  'Classroom',
  'Events',
  'Library',
  'Achievers',
  'Other',
];

export default function GalleryManager({ gallery = [], onRefresh }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Campus');
  const [order, setOrder] = useState(0);
  const [isPublished, setIsPublished] = useState(true);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const resetForm = () => {
    setTitle('');
    setCategory('Campus');
    setOrder(0);
    setIsPublished(true);
    setSelectedFiles([]);
    setPreviews([]);
    setEditingItem(null);
    setError('');
  };

  const handleOpenCreate = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setTitle(item.title || '');
    setCategory(item.category || 'Campus');
    setOrder(item.order || 0);
    setIsPublished(item.isPublished ?? true);
    setSelectedFiles([]);
    setPreviews(item.image?.url ? [item.image.url] : []);
    setError('');
    setIsModalOpen(true);
  };

  const handleFilesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (editingItem) {
      setSelectedFiles([files[0]]);
      setPreviews([URL.createObjectURL(files[0])]);
    } else {
      setSelectedFiles(files.slice(0, 20));
      setPreviews(files.slice(0, 20).map((f) => URL.createObjectURL(f)));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editingItem && selectedFiles.length === 0) {
      setError('Please choose at least one photo to upload.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('category', category.trim() || 'Campus');
      formData.append('order', order);
      formData.append('isPublished', isPublished);

      if (editingItem) {
        if (selectedFiles[0]) {
          formData.append('photo', selectedFiles[0]);
        }
        await updateGalleryPhoto(editingItem._id, formData);
        setSuccessMsg('Gallery photo updated successfully!');
      } else {
        selectedFiles.forEach((file) => {
          formData.append('photos', file);
        });
        const res = await uploadGalleryPhotos(formData);
        setSuccessMsg(
          res?.message || `${selectedFiles.length} photo(s) compressed to WebP and uploaded!`
        );
      }

      setIsModalOpen(false);
      resetForm();
      if (onRefresh) onRefresh();

      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.message || 'Failed to upload gallery photo');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, photoTitle) => {
    if (window.confirm(`Are you sure you want to delete "${photoTitle || 'this photo'}"?`)) {
      try {
        await deleteGalleryPhoto(id);
        setSuccessMsg('Gallery photo deleted successfully');
        if (onRefresh) onRefresh();
        setTimeout(() => setSuccessMsg(''), 4000);
      } catch (err) {
        alert(err.message || 'Failed to delete gallery photo');
      }
    }
  };

  const handleTogglePublish = async (item) => {
    try {
      const formData = new FormData();
      formData.append('isPublished', !item.isPublished);
      await updateGalleryPhoto(item._id, formData);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert(err.message || 'Failed to update visibility');
    }
  };

  const filteredPhotos = gallery.filter((item) => {
    const matchesSearch =
      (item.title && item.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.category && item.category.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' ||
      (selectedCategory === 'Other'
        ? !GALLERY_CATEGORIES.slice(1, -1).includes(item.category)
        : item.category?.toLowerCase() === selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-gray-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-red-100 text-red-600 rounded-lg">
              <Images className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Photo Gallery
            </h1>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="w-3 h-3" /> Auto WebP
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Upload campus, classroom, and event photos. Every photo is automatically compressed to WebP format.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer hover:shadow"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Photos</span>
        </button>
      </div>

      {/* Success Toast */}
      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg text-xs sm:text-sm flex items-center gap-2 shadow-sm">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Search & Filter */}
      <div className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-sm flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search gallery by caption or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <span className="text-xs text-gray-400 font-medium shrink-0">Category:</span>
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white font-semibold shadow-xs'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      {filteredPhotos.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200/80 p-12 text-center shadow-sm">
          <div className="w-14 h-14 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <Images className="w-7 h-7" />
          </div>
          <h3 className="text-base font-semibold text-gray-900 mb-1">No gallery photos yet</h3>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto mb-4">
            {searchTerm || selectedCategory !== 'All'
              ? 'Try adjusting your search or category filter.'
              : 'Upload photos of your campus, classrooms, library, and events. All images are automatically converted to WebP.'}
          </p>
          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Upload First Photo</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredPhotos.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-square bg-gray-100 overflow-hidden border-b border-gray-100">
                  <img
                    src={item.image?.url}
                    alt={item.title || 'Gallery photo'}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />

                  <span className="absolute top-2 left-2 bg-black/65 backdrop-blur-xs text-white text-[10px] font-semibold px-2 py-0.5 rounded uppercase">
                    {item.image?.format || 'webp'}
                  </span>

                  <span
                    className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-xs ${
                      item.isPublished
                        ? 'bg-emerald-500 text-white'
                        : 'bg-gray-700/80 text-white backdrop-blur-xs'
                    }`}
                  >
                    {item.isPublished ? 'Live' : 'Draft'}
                  </span>
                </div>

                <div className="p-3 space-y-1">
                  <h3 className="text-xs sm:text-sm font-semibold text-gray-900 truncate" title={item.title}>
                    {item.title || 'Campus Moment'}
                  </h3>
                  <p className="text-[11px] font-medium text-red-600 truncate">
                    {item.category || 'Campus'}
                  </p>
                </div>
              </div>

              <div className="px-3 py-2 bg-gray-50/70 border-t border-gray-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => handleTogglePublish(item)}
                  className={`inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer transition ${
                    item.isPublished ? 'text-gray-500 hover:text-gray-700' : 'text-emerald-600 hover:text-emerald-700'
                  }`}
                >
                  {item.isPublished ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Publish</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-white rounded transition cursor-pointer"
                    title="Edit Photo"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id, item.title)}
                    className="p-1.5 text-gray-500 hover:text-rose-600 hover:bg-white rounded transition cursor-pointer"
                    title="Delete Photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          if (!loading) setIsModalOpen(false);
        }}
        title={editingItem ? 'Edit Gallery Photo' : 'Upload Gallery Photos (Auto WebP)'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* File Picker */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              {editingItem ? 'Replace Photo (Optional)' : 'Select Photo(s) *'}{' '}
              <span className="text-emerald-600 font-normal">(Compressed to WebP automatically)</span>
            </label>

            <label className="block border-2 border-dashed border-gray-200 hover:border-red-400 rounded-xl p-5 text-center cursor-pointer transition bg-gray-50/50 hover:bg-red-50/30">
              <Upload className="w-6 h-6 text-red-500 mx-auto mb-1.5" />
              <span className="text-xs text-red-600 font-semibold block">
                {editingItem
                  ? 'Click to choose a replacement image'
                  : 'Click to select one or multiple photos (up to 20)'}
              </span>
              <span className="text-[11px] text-gray-400 block mt-0.5">
                JPG, PNG, HEIC, or WebP • Optimized &amp; converted to WebP on server
              </span>
              <input
                type="file"
                accept="image/*"
                multiple={!editingItem}
                onChange={handleFilesChange}
                className="hidden"
              />
            </label>

            {previews.length > 0 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mt-3">
                {previews.map((src, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-100"
                  >
                    <img src={src} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Caption / Title */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Caption / Title <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Science Lab Session or Annual Achievers Meet"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Category
            </label>
            <input
              type="text"
              placeholder="e.g. Campus, Classroom, Events"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {['Campus', 'Classroom', 'Events', 'Library', 'Achievers'].map((quick) => (
                <button
                  type="button"
                  key={quick}
                  onClick={() => setCategory(quick)}
                  className="text-[10px] bg-gray-100 hover:bg-gray-200 text-gray-600 px-2 py-0.5 rounded cursor-pointer"
                >
                  +{quick}
                </button>
              ))}
            </div>
          </div>

          {/* Order & Publish */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="galleryPublished"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 text-red-600 rounded border-gray-300 focus:ring-red-500"
              />
              <label htmlFor="galleryPublished" className="text-xs font-medium text-gray-700 cursor-pointer">
                Publish on website immediately
              </label>
            </div>

            <div className="flex items-center gap-1.5">
              <label className="text-xs text-gray-500 font-medium">Order:</label>
              <input
                type="number"
                value={order}
                onChange={(e) => setOrder(parseInt(e.target.value, 10) || 0)}
                className="w-16 px-2 py-1 border border-gray-200 rounded text-xs text-center focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
            <button
              type="button"
              disabled={loading}
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold shadow-sm transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading && (
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              <span>
                {editingItem
                  ? 'Save Changes'
                  : `Upload ${selectedFiles.length > 1 ? `${selectedFiles.length} Photos` : 'Photo'}`}
              </span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

