import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { ScrollCue } from './ScrollCue';

// ─── Project data ─────────────────────────────────────────────────────────────
// Fill in your real content — every field marked "TODO" is a placeholder.

interface VideoEntry {
  vimeoId: string;
  title: string;
  likes?: string;
}

interface ProjectData {
  id: number;
  title: string;
  tagline: string;
  heroVimeoId: string;
  story: string[];
  details: { label: string; value: string }[];
  videos: VideoEntry[];
  externalLink?: string;
}

const projects: ProjectData[] = [
  {
    id: 99,
    title: '@justasnowguy',
    tagline: 'A self-started snow sports brand built from zero to 65k+ followers.',
    heroVimeoId: '1149461113',
    story: [
      '@justasnowguy started in April 2024 as a way to test whether I could grow a brand around something I actually cared about — skiing, snowboarding, and time in the mountains.',
      'I shoot, edit, and publish the work myself: short-form edits, sound design, color, and a posting rhythm built around what the community actually watches. The account now sits at 65k+ followers, with individual videos crossing 70k likes.',
      'The project is still the place I go to try new visual ideas first. It taught me how to market a brand from nothing, and it continues to shape how I think about pacing, identity, and audience.',
    ],
    details: [
      { label: 'Platform',    value: 'TikTok / Instagram' },
      { label: 'Founded',     value: '2024'               },
      { label: 'Followers',   value: '65k+'               },
      { label: 'Top Post',    value: '73.1k likes'        },
      { label: 'Role',        value: 'Creator / Editor'   },
    ],
    videos: [
      { vimeoId: '1149461113', title: 'Winter sports edit', likes: '73.1k likes' },
      { vimeoId: '1149464708', title: 'Viral winter sports cut', likes: '69.3k likes' },
    ],
    externalLink: 'https://www.tiktok.com/@justasnowguy',
  },
];

// ─── Video player ─────────────────────────────────────────────────────────────

function VideoPlayer({ vimeoId, title }: { vimeoId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative w-full overflow-hidden bg-black" style={{ paddingBottom: '56.25%' }}>
      {playing ? (
        <iframe
          src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
          className="absolute inset-0 w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={title}
        />
      ) : (
        <>
          <img
            src={`https://vumbnail.com/${vimeoId}.jpg`}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center group"
            aria-label={`Play ${title}`}
          >
            <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <svg className="w-5 h-5 text-[#111110] ml-1" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        </>
      )}
    </div>
  );
}

// ─── ProjectDetail page ───────────────────────────────────────────────────────

interface ProjectDetailProps {
  projectId: number | null;
  onBack: () => void;
}

export function ProjectDetail({ projectId, onBack }: ProjectDetailProps) {
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="px-6 sm:px-10 lg:px-16 pt-40 pb-24 min-h-screen">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#111110]/50 hover:text-[#111110] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Work
        </button>
        <p className="text-[#111110]/40">Project not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      <ScrollCue />

      {/* Hero video — full width, sits below the fixed nav */}
      <div className="pt-[72px]">
        <VideoPlayer vimeoId={project.heroVimeoId} title={project.title} />
      </div>

      <div className="px-6 sm:px-10 lg:px-16 pt-14 pb-24">

        {/* Back link */}
        <motion.button
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onBack}
          className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#111110]/40 hover:text-[#111110] transition-colors mb-12"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Work
        </motion.button>

        {/* Title + details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 lg:gap-20 mb-20">

          {/* Left — title + story */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <h1 className="font-display text-5xl sm:text-6xl font-normal text-[#111110] mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-[#111110]/60 mb-10 font-normal">{project.tagline}</p>

            <div className="space-y-5 text-[#111110]/70 leading-relaxed">
              {project.story.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {project.externalLink && (
              <a
                href={project.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-10 text-xs tracking-[0.15em] uppercase text-[#111110] border-b border-[#111110]/30 hover:border-[#111110] transition-colors pb-0.5"
              >
                Visit {project.title}
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </motion.div>

          {/* Right — details sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="space-y-6 lg:pt-2"
          >
            {project.details.map(d => (
              <div key={d.label} className="border-b border-[#111110]/10 pb-5">
                <p className="text-xs tracking-[0.15em] uppercase text-[#111110]/40 mb-1">{d.label}</p>
                <p className="text-[#111110]">{d.value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Video gallery */}
        {project.videos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <p className="text-xs tracking-[0.15em] uppercase text-[#111110]/40 mb-8">Selected Videos</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {project.videos.map((v, i) => (
                <motion.div
                  key={v.vimeoId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.25 + i * 0.07 }}
                >
                  <VideoPlayer vimeoId={v.vimeoId} title={v.title} />
                  <div className="mt-3">
                    <p className="text-sm text-[#111110]">{v.title}</p>
                    {v.likes && (
                      <p className="text-xs text-[#111110]/40 mt-0.5">{v.likes}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
