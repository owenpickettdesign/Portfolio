import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScrollCue } from './ScrollCue';
import dsc00952 from '../../imports/DSC00952.webp';
import dsc00968 from '../../imports/DSC00968.webp';
import dsc00049 from '../../imports/DSC00049.webp';
import dsc00146 from '../../imports/DSC00146.webp';
import dsc00257 from '../../imports/DSC00257.webp';
import dsc00867 from '../../imports/DSC00867.webp';
import dsc00731 from '../../imports/DSC00731.webp';
import dsc00836 from '../../imports/DSC00836.webp';
import dsc00751 from '../../imports/DSC00751.webp';

export interface PhotoEntry {
  src: string;
  alt: string;
}

export interface PhotoCollection {
  id: number;
  title: string;
  subtitle?: string;
  cover: string;
  photos: PhotoEntry[];
  info: {
    about?: string;
    date?: string;
    location?: string;
    camera?: string;
    contact?: string;
  };
}

export const photoCollections: PhotoCollection[] = [
  {
    id: 1,
    title: 'Volleyball',
    subtitle: 'Marymount Athletics',
    cover: dsc00952,
    photos: [
      { src: dsc00968,  alt: 'Jump serve with the full court in view' },
      { src: dsc00952,  alt: 'Player mid-air setting the ball' },
      { src: dsc00049,  alt: 'Team huddle during practice' },
      { src: dsc00146,  alt: 'Player in passing stance awaiting the ball' },
      { src: dsc00257,  alt: 'Player bumping the ball at the net' },
      { src: dsc00867,  alt: 'Wide-angle jump serve at Converse Family Fieldhouse' },
      { src: dsc00731,  alt: 'Coach drawing up a play with the team' },
      { src: dsc00836,  alt: 'Attacker hitting over the net against a blocker' },
      { src: dsc00751,  alt: 'Full team huddle viewed from behind' },
    ],
    info: {
      about:    "Media support for the Marymount University men's volleyball team — covering practice with photography, video, and social media content to help build the program's presence.",
      date:     'September 30, 2026',
      location: 'Lee Center, Marymount University',
      camera:   'Sony ZV-E10 · Sigma 16mm',
      contact:  'Msterk11@gmail.com',
    },
  },
];

// ─── Lightbox ─────────────────────────────────────────────────────────────────

function Lightbox({ photos, startIndex, onClose }: { photos: PhotoEntry[]; startIndex: number; onClose: () => void }) {
  const [index, setIndex] = useState(startIndex);
  const prev = useCallback(() => setIndex(i => (i - 1 + photos.length) % photos.length), [photos.length]);
  const next = useCallback(() => setIndex(i => (i + 1) % photos.length), [photos.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[200] bg-black/96 flex items-center justify-center"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-5 right-6 text-white/70 hover:text-white z-10" aria-label="Close">
        <X className="w-6 h-6" />
      </button>
      {photos.length > 1 && (
        <>
          <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-4 sm:left-8 text-white/50 hover:text-white z-10" aria-label="Previous">
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-4 sm:right-8 text-white/50 hover:text-white z-10" aria-label="Next">
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-4xl px-14 sm:px-24 flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        <img src={photos[index].src} alt={photos[index].alt} className="w-full h-auto max-h-[85vh] object-contain" />
        <p className="text-white/40 text-xs tracking-widest mt-4">{index + 1} / {photos.length}</p>
      </motion.div>
    </motion.div>
  );
}

// ─── PhotoDetail page ─────────────────────────────────────────────────────────

interface PhotoDetailProps {
  collectionId: number | null;
  onBack: () => void;
}

export function PhotoDetail({ collectionId, onBack }: PhotoDetailProps) {
  const collection = photoCollections.find(c => c.id === collectionId);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!collection) {
    return (
      <div className="px-6 sm:px-10 lg:px-16 pt-40 pb-24 min-h-screen">
        <button onClick={onBack} className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#111110]/50 hover:text-[#111110] transition-colors mb-8">
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        <p className="text-[#111110]/40">Collection not found.</p>
      </div>
    );
  }

  const { photos, info } = collection;
  if (!photos.length) return null;
  const [featured, ...thumbnails] = photos;

  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      <ScrollCue />
      <div className="px-6 sm:px-10 lg:px-16 pt-32 pb-24">

        {/* Two-column: photos left, info right */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-start">

          {/* ── Left: featured + thumbnail grid ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            {/* Featured photo */}
            <div
              className="relative cursor-pointer overflow-hidden group mb-2"
              onClick={() => setLightboxIndex(0)}
            >
              <img
                src={featured.src}
                alt={featured.alt}
                className="w-full block transition-transform duration-700 group-hover:scale-[1.02]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>

            {/* Thumbnail grid — 2 columns */}
            {thumbnails.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {thumbnails.map((photo, i) => (
                  <div
                    key={i}
                    className="relative cursor-pointer overflow-hidden group aspect-[4/3]"
                    onClick={() => setLightboxIndex(i + 1)}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* ── Right: info ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="lg:sticky lg:top-28 space-y-10"
          >
            {/* Back */}
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#111110]/40 hover:text-[#111110] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Photo
            </button>

            {/* Title */}
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#111110] leading-tight">
                {collection.title}
              </h1>
              {collection.subtitle && (
                <p className="text-[#111110]/50 mt-1.5 text-sm tracking-wide">{collection.subtitle}</p>
              )}
            </div>

            {/* About */}
            {info.about && (
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">About</p>
                <p className="text-[#111110]/60 leading-relaxed text-sm">{info.about}</p>
              </div>
            )}

            {/* Shoot details */}
            {(info.date || info.location || info.camera) && (
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">Shoot Details</p>
                <div className="space-y-2 text-sm">
                  {info.date && (
                    <p className="text-[#111110]/70">
                      <span className="text-[#111110]/40">Date&nbsp;&nbsp;</span>{info.date}
                    </p>
                  )}
                  {info.location && (
                    <p className="text-[#111110]/70">
                      <span className="text-[#111110]/40">Location&nbsp;&nbsp;</span>{info.location}
                    </p>
                  )}
                  {info.camera && (
                    <p className="text-[#111110]/70">
                      <span className="text-[#111110]/40">Camera&nbsp;&nbsp;</span>{info.camera}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Contact */}
            {info.contact && (
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">Contact</p>
                <p className="text-sm text-[#111110]/70">{info.contact}</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={photos}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
