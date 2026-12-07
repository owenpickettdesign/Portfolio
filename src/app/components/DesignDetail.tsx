import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import marymountVolleyballExcellence from '../../imports/Marymount_Volleyball_Excellence.jpg';
import marymountInfographic from '../../imports/Marymount_Infographic.jpg';
import sxswCover from "figma:asset/d259e0d8b34796c16f137f1632a5de8ea8eeb30a.webp";
import sxswSchedule from "figma:asset/e4f7d0fc490558d2cd07aef783d4f9a10320f410.webp";
import sxswMaracas from "figma:asset/fed9f1b4bd6a2be1c636e53589615c3092c01fbf.webp";
import sxswFAQ from "figma:asset/e8d626c541065a31c53c61755a2423de6fda4623.webp";
import sxswBack from "figma:asset/52536f434f941c180fe8600a72388f64b255ca97.webp";
import vitamixCover from '../../imports/Screenshot_2026-10-05_at_2.04.42_PM.webp';
import vitamixQuiet from '../../imports/Screenshot_2026-10-05_at_2.08.45_PM.webp';
import vitamixBonAppetit from '../../imports/Screenshot_2026-10-05_at_2.07.06_PM.webp';
import vitamixHospitalKitchens from '../../imports/Vitamix_Hospital_Kitchens.webp';
import marymountVolleyballFlyer from '../../imports/Marymount_Mens_Volleyball_Tournament.webp';
import lemonMockup1 from '../../imports/editorial-layout-series/Lemon_Miso_Tofu_Mockup_1.jpg';
import lemonMockup2 from '../../imports/editorial-layout-series/Lemon_Miso_Tofu_Mockup_2.jpg';
import lemonMockup3 from '../../imports/editorial-layout-series/Lemon_Miso_Tofu_Mockup_3.jpg';
import lemonSpread1 from '../../imports/editorial-layout-series/Lemon_Miso_Tofu_Spread_1.pdf';
import lemonSpread3 from '../../imports/editorial-layout-series/Lemon_Miso_Tofu_Spread_3.pdf';
import lemonSpread4 from '../../imports/editorial-layout-series/Lemon_Miso_Tofu_Spread_4.pdf';
import glenstoneMockupCover from '../../imports/Glenstone_Mockup_2.jpg';
import glenstoneMockup3 from '../../imports/Glenstone_Mockup_3.jpg';
import glenstoneMockup4 from '../../imports/Glenstone_Mockup_4.jpg';
import glenstoneMockup5 from '../../imports/Glenstone_Mockup_5.jpg';
import glenstoneMockup6 from '../../imports/Glenstone_Mockup_6.jpg';
import glenstoneMockup7 from '../../imports/Glenstone_Mockup_7.jpg';
import glenstoneMockup8 from '../../imports/Glenstone_Mockup_8.jpg';
import glenstoneMockupLast from '../../imports/Glenstone_Mockup_Last.jpg';
import glenstoneMagazineMockup from '../../imports/Glenstone_Magazine_Mockup.png';

export interface DesignEntry {
  type: 'image' | 'pdf';
  src: string;
  alt: string;
}

export interface DesignCollection {
  id: number;
  title: string;
  subtitle?: string;
  cover: string;
  coverType: 'image' | 'styled';
  coverStyle?: { bg: string; textColor: string };
  workItemIds: number[];
  entries: DesignEntry[];
  info: {
    about?: string;
    year?: string;
    client?: string;
    role?: string;
    highlights?: string[];
    contact?: string;
  };
}

const designCollectionsBase: DesignCollection[] = [
  {
    id: 11,
    title: 'Glenstone Sculpture Catalog',
    subtitle: 'Outdoor Sculpture Catalog',
    cover: glenstoneMagazineMockup,
    coverType: 'image',
    workItemIds: [],
    entries: [
      { type: 'image', src: glenstoneMockupLast, alt: 'Glenstone Outdoor Sculpture Catalog — Final spread' },
      { type: 'image', src: glenstoneMockupCover, alt: 'Glenstone Outdoor Sculpture Catalog — Cover spread' },
      { type: 'image', src: glenstoneMockup3, alt: 'Glenstone Outdoor Sculpture Catalog — Spread 1' },
      { type: 'image', src: glenstoneMockup4, alt: 'Glenstone Outdoor Sculpture Catalog — Spread 2' },
      { type: 'image', src: glenstoneMockup5, alt: 'Glenstone Outdoor Sculpture Catalog — Spread 3' },
      { type: 'image', src: glenstoneMockup6, alt: 'Glenstone Outdoor Sculpture Catalog — Spread 4' },
      { type: 'image', src: glenstoneMockup7, alt: 'Glenstone Outdoor Sculpture Catalog — Spread 5' },
      { type: 'image', src: glenstoneMockup8, alt: 'Glenstone Outdoor Sculpture Catalog — Spread 6' },
    ],
    info: {
      about: `Designed an 8-page catalog for Glenstone Museum’s outdoor sculpture collection as a practical trail guide for visitors. The piece uses a disciplined typographic hierarchy and generous spacing to create a calm, architectural visual system consistent with Glenstone’s restrained identity.

The catalog organizes sculpture entries, wayfinding, visitation practicalities, and original trail mapping across a compact 5.5 × 8.5-inch format.`,
      year: '2025',
      client: 'Glenstone Museum (Student Project)',
      role: 'Publication & Information Design',
      highlights: [
        'Developed an 8-page, self-cover 5.5 × 8.5-inch catalog.',
        'Built a consistent artist, title, year, location, and note hierarchy.',
        'Designed an original numbered trail map and wayfinding system.',
        'Included visitor practicalities such as hours, admission, and guided walks.',
        'Applied a clear grid and parent-page system throughout the catalog.',
      ],
    },
  },
  {
    id: 10,
    title: 'Editorial Layout Series',
    subtitle: 'Publication Design',
    cover: lemonMockup3,
    coverType: 'image',
    workItemIds: [],
    entries: [
      { type: 'image', src: lemonMockup3, alt: 'Lemon Miso Tofu With Broccoli — Editorial Layout 3 mockup' },
      { type: 'pdf', src: lemonSpread1, alt: 'Lemon Miso Tofu With Broccoli — Original Spread 1' },
      { type: 'image', src: lemonMockup2, alt: 'Lemon Miso Tofu With Broccoli — Editorial Layout 2 mockup' },
      { type: 'pdf', src: lemonSpread3, alt: 'Lemon Miso Tofu With Broccoli — Original Spread 2' },
      { type: 'image', src: lemonMockup1, alt: 'Lemon Miso Tofu With Broccoli — Editorial Layout 1 mockup' },
      { type: 'pdf', src: lemonSpread4, alt: 'Lemon Miso Tofu With Broccoli — Original Spread 3' },
    ],
    info: {
      about: `Designed a series of three unique editorial magazine spreads using the same source content while exploring different approaches to visual hierarchy, typography, and composition. Each spread was developed within a structured grid system and focused on creating a clear reading experience through scale, contrast, alignment, imagery, and white space.

The project began with concept development, research, and thumbnail sketches before progressing to full-size layout studies and digital production in Adobe InDesign. Each composition uses a limited typography palette and grid-based structure to create cohesive yet distinct visual systems.`,
      year: '2025',
      role: 'Editorial & Publication Design',
      highlights: [
        'Created three visually distinct two-page editorial layouts.',
        'Built each spread with a clear information hierarchy and reader flow.',
        'Explored typographic systems, visual hierarchy, and grid-based composition.',
        'Produced full-color print-ready spreads for publication.',
        'Prepared according to CMYK and 300 PPI print specifications.',
      ],
    },
  },
  {
    id: 3,
    title: 'Vitamix Commercial',
    subtitle: 'Advertising Design',
    cover: vitamixCover,
    coverType: 'image',
    workItemIds: [40],
    entries: [
      { type: 'image', src: vitamixQuiet,      alt: 'Quick & Quiet — Vitamix Commercial Ad' },
      { type: 'image', src: vitamixBonAppetit, alt: "Bon Appétit — Vitamix Placement" },
      { type: 'image', src: vitamixHospitalKitchens, alt: 'Hospital Kitchens — Vitamix Commercial' },
    ],
    info: {
      about: `During my internship at Vitamix Commercial, I served as the company's sole marketing intern, supporting social media, content development, and strategic marketing initiatives from the corporate headquarters. Reporting directly to Celia Moreland, I created digital campaign assets published across the brand's LinkedIn channels while helping maintain a consistent visual identity.

Beyond design execution, I conducted consumer trend research and social listening to identify emerging opportunities in wellness, product demonstrations, and value perception. The resulting recommendations were presented to the marketing team and contributed to future content planning and strategy discussions.`,
      year: 'Summer 2026',
      client: 'Vitamix Commercial',
      role: 'Brand Marketing Intern',
      highlights: [
        'Managed organic social content for Vitamix Commercial, developing posts from agency plans and scheduling through Sprout Social.',
        'Conducted market research and developed a two-week organic social and influencer plan for a product launch in a category new to Vitamix.',
        'Completed a full audit of the brand\'s YouTube channel and presented recommendations to leadership.',
        'Independently requested access to social reporting tools to track content performance and inform future strategy.',
        'Organized an intern lunch and launched an opportunity for interns to appear as talent in social media shoots.',
      ],
    },
  },
  {
    id: 9,
    title: 'Marymount Men’s Volleyball',
    subtitle: 'Sports Graphics',
    cover: marymountVolleyballFlyer,
    coverType: 'image',
    workItemIds: [2],
    entries: [
      { type: 'image', src: marymountVolleyballFlyer, alt: 'Marymount Men’s Volleyball Fall Tournament flyer' },
      { type: 'image', src: marymountVolleyballExcellence, alt: 'Marymount volleyball excellence feature' },
    ],
    info: {
      about: 'Game-day posters and program features for Marymount University Athletics, built around action photography, bold type, and a consistent team identity.',
      year: '2025',
      client: 'Marymount University Athletics',
      role: 'Graphic Design Intern',
    },
  },
  {
    id: 1,
    title: 'SXSW Event Guide',
    subtitle: 'Publication Design',
    cover: sxswCover,
    coverType: 'image',
    workItemIds: [9],
    entries: [
      { type: 'image', src: sxswCover, alt: 'SXSW Event Guide — Cover' },
      { type: 'image', src: sxswBack,  alt: 'SXSW Event Guide — Back Cover' },
    ],
    info: {
      about: 'This project was developed as part of a university publication design course, where the objective was to create a cohesive front and back cover concept for the SXSW festival. The assignment focused on ideation, requiring the design to capture the event’s high-energy visual identity while remaining functional as a standalone publication piece. By isolating the cover design, the project explored how to distill a complex festival experience into a compelling, functional visual identity that effectively communicates the brand’s core aesthetic.',
      year: '2024',
      client: 'SXSW (Spec Work)',
    },
  },
  {
    id: 8,
    title: 'Marymount Infographic',
    subtitle: 'Information Design',
    cover: marymountInfographic,
    coverType: 'image',
    workItemIds: [3],
    entries: [
      { type: 'image', src: marymountInfographic, alt: 'Marymount University infographic poster' },
    ],
    info: {
      about: 'A large-format informational poster for Marymount University, organizing statistics and demographics through a clear visual hierarchy.',
      year: '2024',
      client: 'Marymount University',
    },
  },
];

export const designCollections: DesignCollection[] = [
  ...designCollectionsBase.filter(collection => collection.id === 11),
  ...designCollectionsBase.filter(collection => collection.id === 3),
  ...designCollectionsBase.filter(collection => collection.id === 10),
  ...designCollectionsBase.filter(collection => ![11, 3, 10].includes(collection.id)),
];

// ─── Lightbox ─────────────────────────────────────────────────────────────────

function DesignLightbox({
  entries,
  startIndex,
  onClose,
}: {
  entries: DesignEntry[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const prev = useCallback(() => setIndex(i => (i - 1 + entries.length) % entries.length), [entries.length]);
  const next = useCallback(() => setIndex(i => (i + 1) % entries.length), [entries.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  const entry = entries[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[200] bg-black/96 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-5 right-6 text-white/70 hover:text-white z-10"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>
      {entries.length > 1 && (
        <>
          <button
            onClick={e => { e.stopPropagation(); prev(); }}
            className="absolute left-4 sm:left-8 text-white/50 hover:text-white z-10"
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={e => { e.stopPropagation(); next(); }}
            className="absolute right-4 sm:right-8 text-white/50 hover:text-white z-10"
            aria-label="Next"
          >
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
        {entry.type === 'image' ? (
          <img
            src={entry.src}
            alt={entry.alt}
            className="w-full h-auto max-h-[85vh] object-contain"
          />
        ) : (
          <iframe
            src={entry.src}
            title={entry.alt}
            className="w-full border-0 rounded"
            style={{ height: 'min(80vh, 60vw)' }}
          />
        )}
        <p className="text-white/40 text-xs tracking-widest mt-4">{index + 1} / {entries.length}</p>
      </motion.div>
    </motion.div>
  );
}

// ─── DesignDetail page ────────────────────────────────────────────────────────

interface DesignDetailProps {
  collectionId: number | null;
  onBack: () => void;
}

export function DesignDetail({ collectionId, onBack }: DesignDetailProps) {
  const collection = designCollections.find(c => c.id === collectionId);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [editorialPdfIndex, setEditorialPdfIndex] = useState(0);

  if (!collection) {
    return (
      <div className="px-6 sm:px-10 lg:px-16 pt-40 pb-24 min-h-screen">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#111110]/50 hover:text-[#111110] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        <p className="text-[#111110]/40">Collection not found.</p>
      </div>
    );
  }

  const { entries, info } = collection;
  if (!entries.length) return null;
  const [featured, ...rest] = entries;
  const isSingleEntry = entries.length === 1;
  const projectInfo = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.12 }}
      className={isSingleEntry ? 'mx-auto w-full max-w-3xl space-y-8' : 'lg:sticky lg:top-28 space-y-10'}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#111110]/40 hover:text-[#111110] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Design
      </button>

      <div>
        <h1 className="font-display text-4xl sm:text-5xl font-normal text-[#111110] leading-tight">
          {collection.title}
        </h1>
        {collection.subtitle && (
          <p className="text-[#111110]/50 mt-1.5 text-sm tracking-wide">{collection.subtitle}</p>
        )}
      </div>

      {info.about && (
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">About</p>
          <p className="text-[#111110]/60 leading-relaxed text-sm">{info.about}</p>
        </div>
      )}

      {(info.year || info.client || info.role) && (
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">Project Details</p>
          <div className="space-y-2 text-sm">
            {info.year && (
              <p className="text-[#111110]/70">
                <span className="text-[#111110]/40">Year&nbsp;&nbsp;</span>{info.year}
              </p>
            )}
            {info.client && (
              <p className="text-[#111110]/70">
                <span className="text-[#111110]/40">Client&nbsp;&nbsp;</span>{info.client}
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

      {info.highlights && info.highlights.length > 0 && (
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">Highlights</p>
          <ul className="space-y-2.5">
            {info.highlights.map((h, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-[#111110]/60 leading-relaxed">
                <span className="mt-1.5 w-1 h-1 rounded-full bg-[#111110]/30 flex-shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      )}

      {info.contact && (
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-[#111110] font-medium mb-3">Contact</p>
          <p className="text-sm text-[#111110]/70">{info.contact}</p>
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="bg-[#f7f6f3] min-h-screen">
      {collection.id === 11 ? (
        <div className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2"
            >
              {entries.map((entry, index) => (
                <button
                  key={entry.src}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="block w-full overflow-hidden bg-[#eceae4] text-left"
                  aria-label={`Open ${entry.alt}`}
                >
                  <img
                    src={entry.src}
                    alt={entry.alt}
                    className="block h-auto w-full"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </button>
              ))}
            </motion.div>
            {projectInfo}
          </div>
        </div>
      ) : collection.id === 10 ? (
        (() => {
          const pdfEntries = entries.filter(entry => entry.type === 'pdf');
          const mockupEntries = entries.filter(entry => entry.type === 'image');
          const activePdf = pdfEntries[editorialPdfIndex];

          return (
            <div className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 }}
                >
                  <div className="relative mb-10 overflow-hidden border border-[#111110]/10 bg-[#eceae4]">
                    <iframe
                      src={`${activePdf.src}#toolbar=0&navpanes=0&zoom=75`}
                      title={activePdf.alt}
                      className="block aspect-[16/10] w-full border-0"
                    />
                    {pdfEntries.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => setEditorialPdfIndex(index => (index - 1 + pdfEntries.length) % pdfEntries.length)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 border border-[#111110]/15 bg-[#f7f6f3]/95 p-2 text-[#111110]/60 transition-colors hover:text-[#111110]"
                          aria-label="Previous spread"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditorialPdfIndex(index => (index + 1) % pdfEntries.length)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 border border-[#111110]/15 bg-[#f7f6f3]/95 p-2 text-[#111110]/60 transition-colors hover:text-[#111110]"
                          aria-label="Next spread"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#f7f6f3]/95 px-3 py-1 text-[9px] tracking-[0.18em] uppercase text-[#111110]/50">
                      {collection.id === 11 ? 'Glenstone Catalog' : `Spread ${editorialPdfIndex + 1} / ${pdfEntries.length}`}
                    </div>
                  </div>

                  <div className="space-y-5">
                    {mockupEntries.map((entry, index) => (
                      <button
                        key={entry.src}
                        type="button"
                        onClick={() => setLightboxIndex(entries.indexOf(entry))}
                        className="group block w-full overflow-hidden bg-[#eceae4] text-left"
                        aria-label={`Open ${entry.alt}`}
                      >
                        <img
                          src={entry.src}
                          alt={entry.alt}
                          className="block w-full transition-transform duration-700 group-hover:scale-[1.01]"
                          loading={index === 0 ? 'eager' : 'lazy'}
                        />
                      </button>
                    ))}
                  </div>
                </motion.div>

                {projectInfo}
              </div>
            </div>
          );
        })()
      ) : isSingleEntry ? (
        <div className="px-6 pb-12 pt-32 sm:px-10 lg:px-12">
          <div className="mx-auto flex max-w-[1600px] flex-col items-center gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="flex w-full items-center justify-center"
            >
              <div className="flex w-full items-center justify-center">
                {featured.type === 'image' ? (
                  <img
                    src={featured.src}
                    alt={featured.alt}
                    className="block max-h-[calc(100svh-11rem)] w-full object-contain"
                    loading="eager"
                  />
                ) : (
                  <div className="relative flex aspect-[3/4] w-full items-center justify-center border border-[#111110]/10 bg-[#f1efe9] p-6 text-center">
                    <div className="space-y-4">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#111110]/45">PDF</p>
                      <p className="text-base font-medium text-[#111110]">{featured.alt}</p>
                      <a
                        href={featured.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center border border-[#111110]/20 px-4 py-2 text-[10px] tracking-[0.18em] uppercase text-[#111110] transition-colors hover:border-[#111110]/40"
                      >
                        Open PDF
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
            {projectInfo}
          </div>
        </div>
      ) : (
        <div className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
            >
              <div
                className={`relative group mb-2 overflow-hidden ${featured.type === 'image' ? 'cursor-pointer' : 'cursor-default'}`}
                onClick={featured.type === 'image' ? () => setLightboxIndex(0) : undefined}
              >
                {featured.type === 'image' ? (
                  <>
                    <img
                      src={featured.src}
                      alt={featured.alt}
                      className="block w-full transition-transform duration-700 group-hover:scale-[1.02]"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </>
                ) : (
                  <div className="relative flex aspect-[3/4] w-full items-center justify-center border border-[#111110]/10 bg-[#f1efe9] p-5 text-center">
                    <div className="space-y-3">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#111110]/45">PDF</p>
                      <p className="text-sm font-medium text-[#111110]">{featured.alt}</p>
                      <a
                        href={featured.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center border border-[#111110]/20 px-3 py-2 text-[10px] tracking-[0.18em] uppercase text-[#111110] transition-colors hover:border-[#111110]/40"
                      >
                        Open PDF
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {rest.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {rest.map((entry, i) => (
                    <div
                      key={i}
                      className={`relative overflow-hidden group aspect-[3/4] ${entry.type === 'image' ? 'cursor-pointer' : 'cursor-default'}`}
                      onClick={entry.type === 'image' ? () => setLightboxIndex(i + 1) : undefined}
                    >
                      {entry.type === 'image' ? (
                        <>
                          <img
                            src={entry.src}
                            alt={entry.alt}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                        </>
                      ) : (
                        <a
                          href={entry.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 flex items-center justify-center bg-[#f1efe9] p-3 text-center"
                        >
                          <div className="space-y-2">
                            <p className="text-[8px] tracking-[0.18em] uppercase text-[#111110]/45">PDF</p>
                            <p className="text-[10px] font-medium text-[#111110]">{entry.alt}</p>
                          </div>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {projectInfo}
          </div>
        </div>
      )}

      <AnimatePresence>
        {lightboxIndex !== null && (
          <DesignLightbox
            entries={entries}
            startIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
