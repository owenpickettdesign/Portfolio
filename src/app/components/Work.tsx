import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { designCollections, type DesignCollection } from './DesignDetail';
import volleyballPhoto1 from '../../imports/Marymount_Volleyball_01.webp';
import volleyballPhoto2 from '../../imports/Marymount_Volleyball_02.webp';
import volleyballPhoto3 from '../../imports/Marymount_Volleyball_03.webp';
import volleyballPhoto4 from '../../imports/Marymount_Volleyball_04.webp';
import volleyballPhoto5 from '../../imports/Marymount_Volleyball_05.webp';
import volleyballPhoto6 from '../../imports/Marymount_Volleyball_06.webp';
import volleyballPhoto7 from '../../imports/Marymount_Volleyball_07.webp';
import volleyballPhoto8 from '../../imports/Marymount_Volleyball_08.webp';
import volleyballPhoto9 from '../../imports/Marymount_Volleyball_09.webp';
import glenstonePhoto1 from '../../imports/Glenstone_01.webp';

interface WorkProps {
  onNavigateProject?: (id: number) => void;
  onNavigatePhoto?: (id: number) => void;
  onNavigateVideo?: (id: number) => void;
  onNavigateDesign?: (id: number) => void;
  initialCategory?: 'all' | 'video' | 'photo' | 'design';
}

const sectionNames = {
  all: 'Work',
  video: 'Video',
  photo: 'Photo',
  design: 'Design',
};

const videos = [
  {
    title: 'Dancing Dogs',
    vimeoId: '1240089356',
    thumbnail: 'https://vumbnail.com/1240089356.jpg',
    playerAspectRatio: 'aspect-[4/3]',
    description:
      'A playful editing project inspired by recent Instagram trends, and a want to challenge myself with squeezing the most possible out of one small location.',
    role: 'Videographer | Editor | Actor',
  },
  {
    title: 'Sights & Sounds',
    vimeoId: '1240089441',
    thumbnail: 'https://vumbnail.com/1240089441.jpg',
    playerAspectRatio: 'aspect-video',
    description:
      'A visual edit created for the Marymount Men\'s Volleyball team. Inspired by recent popularization in "Sights & Sounds" videos being produced by Division 1 football programs. ',
    role: 'Videographer | Editor',
  },
  {
    title: 'Viral @justnowguy Edit',
    vimeoId: '1240322806',
    thumbnail: 'https://i.vimeocdn.com/video/2218103437-025da8c2d3c1d58c397ba8683a0c732e671ebef9de0ba79f3f19defa1c6f59a5-d_295x166?region=us',
    playerAspectRatio: 'aspect-[1218/576]',
    description:
      'Tiktok edit made for my account, @justasnowguy, that accumulated over 280k views & over 60k likes. ',
    role: 'Editing and motion graphics',
  },
  {
    title: 'Viral @justnowguy Edit',
    vimeoId: '1245268906',
    thumbnail: 'https://i.vimeocdn.com/video/2224330764-05a16bf362bf8bbc2ad6bf4c3e2e30e187d258e26ab287f88ada3729173c7163-d_295x166?region=us',
    playerAspectRatio: 'aspect-video',
    description: 'Tiktok edit made for my account, @justasnowguy, that accumulated over 590k views & 85k likes.',
    role: 'Editing',
  },
  {
    title: 'Viral @justnowguy Edit',
    vimeoId: '1240323551',
    thumbnail: 'https://vumbnail.com/1240323551.jpg',
    playerAspectRatio: 'aspect-[1806/1080]',
    description:
      'Tiktok edit made for my account, @justasnowguy, that accumulated over 360k views & 70k likes.',
    role: 'Editing',
  },
  {
    title: 'Free Capcut Challenge - LBMVB',
    vimeoId: '1148820470',
    thumbnail: 'https://vumbnail.com/1148820470.jpg',
    playerAspectRatio: 'aspect-[4/3]',
    description:
      'I often heard complaints about how expensive video editing has become, so I decided to test that narrative myself. I set a challenge to create a compelling edit for the Long Beach State volleyball team using only the free version of CapCut.\n\nThe goal was to see if I could produce “viral” quality work without a price tag, despite the software’s strict limitations. I had to navigate the absence of advanced features like full-screen masking, relying instead on basic rectangular and shape-based masking. I also had to work around the lack of professional color-grading tools and limited audio effects, forcing me to rely on creative timing, transitions, and sound design to keep the energy high.\n\nThe result exceeded expectations, garnering over 30k views and 3k likes, and proving that creativity matters more than the budget.',
    role: 'Editing and motion design',
  },
  {
    title: 'Free Capcut Challenge - Yuto Horigome',
    vimeoId: '1148819547',
    thumbnail: 'https://vumbnail.com/1148819547.jpg',
    playerAspectRatio: 'aspect-video',
    description:
      'I often heard complaints about how expensive professional video editing has become, so I set out to prove that high-impact storytelling doesn’t require a high budget. For this project, I created a dynamic edit of Yuto Horigone, one of the world’s top professional skateboarders, using only the free version of CapCut.\n\nThe challenge was to create an edit I was proud of while working without advanced features like full-screen masking, relying instead on basic rectangular and shape-based masking to create focus. I also had to compensate for the lack of professional color-grading tools and limited audio effects, forcing me to rely on creative timing, rhythmic cuts, and sound design to drive the energy of the video.\n\nWhile this edit didn’t aim for viral metrics, it stands as a successful demonstration of creative problem-solving. It proved that with the right approach, you can produce a video that does justice to elite athletic performance without spending a dime on software.',
    role: 'Editing and motion design',
  },
  {
    title: 'Short Hike',
    vimeoId: '1233082443',
    thumbnail: 'https://vumbnail.com/1233082443.jpg',
    playerAspectRatio: 'aspect-video',
    description:
      'This project was a personal exploration of cinematic storytelling through the medium of still photography. Created as a “hike show” featuring my girlfriend and me, the edit utilizes a series of carefully composed still shots to simulate the flow and pacing of a video. The primary goal was to test the capabilities of my new Sony ZV-E10, allowing me to practice applying the compositional rules and visual techniques I’ve learned in school to a real-world narrative. By translating the principles of video editing into a static format, this piece serves as a foundational step in my journey to master visual storytelling, bridging the gap between photography and motion design as I continue to refine my craft.',
    role: 'Videographer | Editor | Actor',
  },
];

const volleyballPhotos = [
  { src: volleyballPhoto1, alt: 'Marymount volleyball player jumping to serve', caption: "Brady Wiggers 29'" },
  { src: volleyballPhoto2, alt: 'Marymount volleyball practice at the net', caption: "Brady Wiggers 29'" },
  { src: volleyballPhoto3, alt: 'Marymount volleyball player approaching the ball', caption: "Jonny Pickering 27' " },
  { src: volleyballPhoto4, alt: 'Marymount volleyball player attacking near the net', caption: "Keenan Henry 29' " },
  { src: volleyballPhoto5, alt: 'Marymount volleyball player jumping during practice', caption: "Otis Yahn 30'" },
  { src: volleyballPhoto6, alt: 'Marymount volleyball player moving across the court', caption: "Gordon Campbell 30'" },
  { src: volleyballPhoto7, alt: 'Marymount volleyball player jumping to attack', caption: "Brady Wiggers 29' " },
  { src: volleyballPhoto8, alt: 'Marymount volleyball team gathered during practice', caption: "Marymount Men's Volleyball 26/27'" },
  { src: volleyballPhoto9, alt: 'Marymount volleyball players on the practice court', caption: "Sam Cook 29'" },
];

const photoFolders = [
  {
    title: 'Marymount Men’s Volleyball',
    photos: volleyballPhotos,
  },
  {
    title: 'Glenstone',
    photos: [
      {
        src: glenstonePhoto1,
        alt: 'Flower-covered sculpture at Glenstone beneath a clear blue sky',
        caption: 'Jeff Koons, Split-Rocker — Glenstone',
      },
    ],
  },
];

export function Work({ initialCategory = 'all' }: WorkProps) {
  const [selectedVideo, setSelectedVideo] = useState<(typeof videos)[number] | null>(null);
  const [selectedPhotoFolder, setSelectedPhotoFolder] = useState<
    (typeof photoFolders)[number] | null
  >(null);
  const [selectedDesign, setSelectedDesign] = useState<DesignCollection | null>(null);

  useEffect(() => {
    if (!selectedVideo && !selectedPhotoFolder && !selectedDesign) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedVideo(null);
        setSelectedPhotoFolder(null);
        setSelectedDesign(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedVideo, selectedPhotoFolder, selectedDesign]);

  return (
    <>
      <main className="min-h-[calc(100vh-5rem)] px-5 pb-32 pt-36 sm:px-8 lg:px-10 lg:pt-40">
        <div className="border-t border-ink/10 pt-5">
          <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45">
            {sectionNames[initialCategory]}
          </p>

          {initialCategory === 'video' && (
            <div className="mt-10 grid grid-cols-1 gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map(video => (
                <button
                  key={video.vimeoId}
                  onClick={() => setSelectedVideo(video)}
                  className="group text-left"
                  aria-label={`View ${video.title}`}
                >
                  <div className="aspect-video overflow-hidden bg-black">
                    <img
                      src={video.thumbnail}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-3">
                    <h2 className="text-sm font-normal text-ink">{video.title}</h2>
                  </div>
                </button>
              ))}
            </div>
          )}

          {initialCategory === 'photo' && (
            <div className="mt-10 grid grid-cols-1 gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {photoFolders.map(folder => (
                <button
                  key={folder.title}
                  onClick={() => setSelectedPhotoFolder(folder)}
                  className="group text-left"
                  aria-label={`Open ${folder.title} photo folder`}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-black">
                    <img
                      src={folder.photos[0].src}
                      alt={folder.photos[0].alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <h2 className="mt-3 text-sm font-normal text-ink">{folder.title}</h2>
                </button>
              ))}
            </div>
          )}

          {initialCategory === 'design' && (
            <div className="mt-10 grid grid-cols-1 gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {designCollections.map(collection => (
                <button
                  key={collection.id}
                  onClick={() => setSelectedDesign(collection)}
                  className="group text-left"
                  aria-label={`Open ${collection.title}`}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-black">
                    <img
                      src={collection.cover}
                      alt={collection.title}
                      className={`h-full w-full object-cover object-center transition-transform duration-500 ${
                        collection.id === 2 ? '' : 'group-hover:scale-[1.02]'
                      }`}
                      style={
                        collection.id === 2
                          ? { transform: 'scale(1.08)', transformOrigin: 'left center' }
                          : undefined
                      }
                    />
                  </div>
                  <h2 className="mt-3 text-sm font-normal text-ink">{collection.title}</h2>
                  {collection.subtitle && (
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-ink/40">
                      {collection.subtitle}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-[200] overflow-y-auto bg-paper"
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
        >
          <div className="flex min-h-full flex-col px-5 py-6 sm:px-8 lg:px-10">
            <div className="flex items-center justify-between border-b border-ink/10 pb-5">
              <p className="text-sm text-ink">{selectedVideo.title}</p>
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-ink/55 transition-opacity hover:opacity-40"
                aria-label="Close video"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="my-auto grid gap-10 py-10 lg:grid-cols-[minmax(0,3fr)_minmax(16rem,1fr)] lg:items-center lg:gap-14">
              <div className={`relative w-full overflow-hidden bg-black ${selectedVideo.playerAspectRatio}`}>
                <iframe
                  src={`https://player.vimeo.com/video/${selectedVideo.vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1`}
                  className="absolute inset-0 h-full w-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  title={selectedVideo.title}
                />
              </div>

              <div className="max-w-md">
                <h2 className="text-xl font-normal text-ink">{selectedVideo.title}</h2>
                <p className="mt-5 whitespace-pre-line text-base leading-7 text-ink/65">
                  {selectedVideo.description}
                </p>
                <div className="mt-8 border-t border-ink/10 pt-5">
                  <p className="text-xs text-ink/40">Role</p>
                  <p className="mt-2 text-sm text-ink/65">{selectedVideo.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedPhotoFolder && (
        <div
          className="fixed inset-0 z-[200] overflow-y-auto bg-paper"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhotoFolder.title} photos`}
        >
          <div className="min-h-full px-5 py-6 sm:px-8 lg:px-10">
            <div className="flex items-center justify-between border-b border-ink/10 pb-5">
              <p className="text-sm text-ink">{selectedPhotoFolder.title}</p>
              <button
                onClick={() => setSelectedPhotoFolder(null)}
                className="text-ink/55 transition-opacity hover:opacity-40"
                aria-label="Close photo folder"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 py-10 sm:grid-cols-2 lg:grid-cols-3">
              {selectedPhotoFolder.photos.map(photo => (
                <figure key={photo.src}>
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-auto w-full"
                    loading="lazy"
                  />
                  <figcaption className="mt-2 min-h-4 text-[10px] leading-4 text-ink/40">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedDesign && (
        <div
          className="fixed inset-0 z-[200] overflow-y-auto bg-paper"
          role="dialog"
          aria-modal="true"
          aria-label={selectedDesign.title}
        >
          <div className="min-h-full px-5 py-6 sm:px-8 lg:px-10">
            <div className="flex items-center justify-between border-b border-ink/10 pb-5">
              <p className="text-sm text-ink">{selectedDesign.title}</p>
              <button
                onClick={() => setSelectedDesign(null)}
                className="text-ink/55 transition-opacity hover:opacity-40"
                aria-label="Close design project"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div
              className={`grid ${
                selectedDesign.entries.length === 1
                  ? 'items-center gap-6 py-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.75fr)] lg:gap-10 lg:py-8'
                  : 'gap-10 py-10 lg:grid-cols-[minmax(0,3fr)_minmax(16rem,1fr)] lg:items-start lg:gap-14'
              }`}
            >
              <div
                className={
                  selectedDesign.entries.length === 1
                    ? 'flex items-center justify-center'
                    : 'grid grid-cols-1 gap-3 sm:grid-cols-2'
                }
              >
                {selectedDesign.entries.map(entry => (
                  <figure key={entry.src}>
                    {entry.type === 'image' ? (
                      <img
                        src={entry.src}
                        alt={entry.alt}
                        className={
                          selectedDesign.entries.length === 1
                            ? 'max-h-[calc(100svh-14rem)] w-full object-contain'
                            : 'h-auto w-full'
                        }
                        loading={selectedDesign.entries.length === 1 ? 'eager' : 'lazy'}
                      />
                    ) : (
                      <iframe
                        src={entry.src}
                        title={entry.alt}
                        className="aspect-[3/4] w-full border-0"
                      />
                    )}
                    <figcaption className="mt-2 text-[10px] leading-4 text-ink/40">
                      {entry.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div
                className={`max-w-md ${
                  selectedDesign.entries.length === 1
                    ? 'space-y-0 lg:justify-self-start'
                    : 'lg:sticky lg:top-10'
                }`}
              >
                <h2 className="text-xl font-normal text-ink">{selectedDesign.title}</h2>
                {selectedDesign.subtitle && (
                  <p className="mt-1 text-sm text-ink/45">{selectedDesign.subtitle}</p>
                )}
                {selectedDesign.info.about && (
                  <p className={`whitespace-pre-line text-base leading-7 text-ink/65 ${selectedDesign.entries.length === 1 ? 'mt-4' : 'mt-5'}`}>
                    {selectedDesign.info.about}
                  </p>
                )}
                <div className={`${selectedDesign.entries.length === 1 ? 'mt-5 pt-4' : 'mt-8 pt-5'} space-y-4 border-t border-ink/10`}>
                  {selectedDesign.info.year && (
                    <div>
                      <p className="text-xs text-ink/40">Year</p>
                      <p className="mt-1 text-sm text-ink/65">{selectedDesign.info.year}</p>
                    </div>
                  )}
                  {selectedDesign.info.client && (
                    <div>
                      <p className="text-xs text-ink/40">Client</p>
                      <p className="mt-1 text-sm text-ink/65">{selectedDesign.info.client}</p>
                    </div>
                  )}
                  {selectedDesign.info.role && (
                    <div>
                      <p className="text-xs text-ink/40">Role</p>
                      <p className="mt-1 text-sm text-ink/65">{selectedDesign.info.role}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
