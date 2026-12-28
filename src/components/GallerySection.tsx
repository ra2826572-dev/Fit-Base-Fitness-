import React, { useState, useEffect } from 'react';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/gymData';

export const GallerySection: React.FC = () => {
  const [activeImage, setActiveImage] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    if (!activeImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeImage]);

  return (
    <section className="py-16 sm:py-24 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3.5 py-1 rounded-full bg-[#11141C] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase inline-block mb-3">
            FACILITY GALLERY
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            INSIDE <span className="text-[#08C9E8]">FIT BASE.</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base">
            Take a visual tour of our heavy-duty equipment, cardio bays, and training floor on Canal Road.
          </p>
        </div>

        {/* 6 Unique Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImage({ url: img.url, title: img.title })}
              className="relative h-64 rounded-2xl overflow-hidden bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/50 group cursor-pointer shadow-lg text-left transition-colors focus:outline-none focus:ring-2 focus:ring-[#08C9E8]"
              aria-label={`Expand ${img.title}`}
            >
              <img
                src={img.url}
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A10]/90 via-[#080A10]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  {img.title}
                </h4>
                <p className="text-xs text-zinc-300 mt-0.5">
                  {img.caption}
                </p>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#080A10]/80 backdrop-blur-md text-[#08C9E8] border border-zinc-700/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-4xl w-full">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-white font-heading">{activeImage.title}</span>
              <button
                onClick={() => setActiveImage(null)}
                className="text-white bg-[#11141C] hover:bg-zinc-800 border border-zinc-700 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
                aria-label="Close image preview"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
            <img
              src={activeImage.url}
              alt={activeImage.title}
              className="w-full max-h-[80vh] object-contain rounded-2xl border border-zinc-800 bg-[#080A10]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
};
