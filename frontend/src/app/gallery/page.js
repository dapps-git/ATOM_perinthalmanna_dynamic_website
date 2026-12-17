'use client';

import React, { useEffect, useState, useMemo } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Images, X, ZoomIn } from 'lucide-react';

export default function GalleryPage() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://tweaki.pw/atom_institution/api';
    fetch(`${apiUrl}/gallery?publishedOnly=true&limit=100`)
      .then((res) => res.json())
      .then((data) => {
        if (data.photos && Array.isArray(data.photos)) {
          setPhotos(data.photos);
        } else {
          setPhotos([]);
        }
      })
      .catch((err) => {
        console.error('Error fetching gallery:', err);
        setPhotos([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    if (!photos || photos.length === 0) return [];
    const set = new Set();
    photos.forEach((p) => {
      if (p.category) set.add(p.category.trim());
    });
    const unique = Array.from(set);
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [photos]);

  const displayedPhotos = useMemo(() => {
    if (activeCategory === 'All') return photos;
    return photos.filter(
      (p) => p.category && p.category.trim().toLowerCase() === activeCategory.toLowerCase()
    );
  }, [photos, activeCategory]);

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold uppercase tracking-wider mb-3">
            <Images className="w-3.5 h-3.5" />
            <span>Campus Life</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-light text-gray-900 tracking-tight">
            Photo Gallery
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-gray-500 font-light">
            Explore moments from our classrooms, library, seminars, and student celebrations at Atom Institute.
          </p>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs transition cursor-pointer border ${
                    activeCategory === cat
                      ? 'bg-red-600 border-red-600 text-white font-medium shadow-xs'
                      : 'bg-white border-gray-200 text-gray-600 hover:text-red-600 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square bg-gray-200 animate-pulse" />
            ))}
          </div>
        ) : displayedPhotos.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {displayedPhotos.map((item) => (
              <button
                key={item._id}
                type="button"
                onClick={() => setSelectedPhoto(item)}
                className="group relative aspect-square bg-gray-100 overflow-hidden border border-gray-200 hover:border-red-400 transition-all text-left cursor-pointer"
              >
                <img
                  src={item.image?.url}
                  alt={item.title || 'Atom Institute Gallery'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                  <div className="flex justify-end">
                    <span className="p-1.5 bg-white/20 backdrop-blur-sm text-white">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    {item.category && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-red-300 block">
                        {item.category}
                      </span>
                    )}
                    <p className="text-xs sm:text-sm font-medium text-white truncate">
                      {item.title || 'Campus Moment'}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center border border-gray-100 bg-gray-50/50">
            <Images className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-gray-500 font-light text-sm">
              No gallery photos uploaded yet.
            </p>
          </div>
        )}
      </main>

      <Footer />

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3 right-3 z-10 p-2 bg-black/60 hover:bg-black text-white transition cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[78vh]">
              <img
                src={selectedPhoto.image?.url}
                alt={selectedPhoto.title || 'Gallery photo'}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 flex items-center justify-between bg-white border-t border-gray-100">
              <div>
                <h3 className="text-sm sm:text-base font-medium text-gray-900">
                  {selectedPhoto.title || 'Campus Moment'}
                </h3>
                <p className="text-xs text-red-600 font-medium">
                  {selectedPhoto.category || 'Campus'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

