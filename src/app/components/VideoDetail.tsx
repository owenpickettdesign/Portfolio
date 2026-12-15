import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Play } from 'lucide-react';
import { ScrollCue } from './ScrollCue';

export interface VideoEntry {
  vimeoId: string;
  title: string;
  thumbnail: string;
}

export interface VideoCollection {
  id: number;
  title: string;
  subtitle?: string;
  videos: VideoEntry[];
  info: {
    about?: string;
    date?: string;
    location?: string;
    role?: string;
    contact?: string;
  };
  /** Work item IDs that should link to this collection */
  workItemIds: number[];
}

export const videoCollections: VideoCollection[] = [
  {
    id: 1,
    title: 'Free CapCut Challenge',
    subtitle: 'Proving virality with the basics',
    workItemIds: [17, 19],
    videos: [
      {
        vimeoId: '1148820470',
        title: 'Long Beach State Volleyball',
        thumbnail: 'https://vumbnail.com/1148820470.jpg',
      },
      {
        vimeoId: '1148819547',
        title: 'Skate Edit',
        thumbnail: 'https://vumbnail.com/1148819547.jpg',
      },
    ],
    info: {
      about:    'A self-imposed challenge to test the limits of free CapCut — no direct masking tool, only shapes and other restricted features. The goal was simple: prove that a viral video is achievable with the basics.',
      role:     'Videographer / Editor',
      contact:  'owentpickett@gmail.com',
    },
  },
];

// ─── Inline video player ───────────────────────────────────────────────────────

function VideoPlayer({ video }: { video: VideoEntry }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="w-full">
      <div className="relative w-full overflow-hidden bg-black" style={{ paddingBottom: '56.25%' }}>
        {playing ? (
          <iframe
            src={`https://player.vimeo.com/video/${video.vimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={video.title}
          />
        ) : (
          <>
            <img
              src={video.thumbnail}
              alt={video.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 flex items-center justify-center group"
              aria-label={`Play ${video.title}`}
            >
              <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <Play className="w-5 h-5 text-[#111110] ml-0.5" fill="currentColor" />
              </div>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── VideoDetail page ──────────────────────────────────────────────────────────

interface VideoDetailProps {
  collectionId: number | null;
  onBack: () => void;
}

export function VideoDetail({ collectionId, onBack }: VideoDetailProps) {
  const collection = videoCollections.find(c => c.id === collectionId);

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

  const { videos, info } = collection;

  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      <ScrollCue />
      <div className="px-6 sm:px-10 lg:px-16 pt-32 pb-24">

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16 items-start">

          {/* ── Left: equal-size videos stacked ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="space-y-2"
          >
            {videos.map(video => (
              <VideoPlayer key={video.vimeoId} video={video} />
            ))}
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
              <ArrowLeft className="w-3.5 h-3.5" /> Video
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

            {/* Details */}
            {(info.date || info.location || info.role) && (
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">Details</p>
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
                  {info.role && (
                    <p className="text-[#111110]/70">
                      <span className="text-[#111110]/40">Role&nbsp;&nbsp;</span>{info.role}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Contact */}
            {info.contact && (
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">Contact</p>
                <a
                  href={`mailto:${info.contact}`}
                  className="text-sm text-[#111110]/70 underline decoration-[#111110]/20 underline-offset-4 transition-opacity hover:opacity-40"
                >
                  {info.contact}
                </a>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
