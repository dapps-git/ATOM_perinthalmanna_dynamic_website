'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, X, ZoomIn } from 'lucide-react';

export default function GallerySection() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://tweaki.pw/atom_institution/api';
    fetch(`${apiUrl}/gallery?publishedOnly=true&limit=8`)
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

  if (!loading && photos.length === 0) {
    return null;
  }

  return (
    <section id="gallery" className="py-10 sm:py-14 lg:py-16 bg-slate-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <span className="text-[11px] sm:text-xs font-semibold tracking-widest text-red-600 uppercase mb-1 block">
            Campus Life
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 tracking-tight">
            Gallery
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-gray-500 font-light max-w-xl mx-auto">
            Glimpses of our classrooms, library, academic sessions, and campus moments at Perinthalmanna.
          </p>
        </div>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="aspect-square bg-gray-200 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {photos.map((item) => (
              <button
                key={item._id}
                type="button"
                onClick={() => setSelectedPhoto(item)}
                className="group relative aspect-square bg-gray-100 overflow-hidden border border-gray-200/80 hover:border-red-400 transition-all text-left cursor-pointer"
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
        )}

        {/* View All Link */}
        {photos.length > 0 && (
          <div className="text-center mt-6 sm:mt-8">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-medium transition-all shadow-sm hover:shadow group rounded-none"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </div>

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
    </section>
  );
}

