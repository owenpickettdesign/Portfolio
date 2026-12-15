import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import nickTurkeyTrotPhoto from '../../imports/Nicks_Turkey_Trot_01.jpg';
import nickTurkeyTrotPhoto2 from '../../imports/Nicks_Turkey_Trot/DSC03545.jpg';
import nickTurkeyTrotPhoto3 from '../../imports/Nicks_Turkey_Trot/DSC03490.jpg';
import nickTurkeyTrotPhoto4 from '../../imports/Nicks_Turkey_Trot/DSC03327.jpg';
import nickTurkeyTrotPhoto5 from '../../imports/Nicks_Turkey_Trot/DSC03484.jpg';
import nickTurkeyTrotPhoto6 from '../../imports/Nicks_Turkey_Trot/DSC03520.jpg';
import nickTurkeyTrotPhoto7 from '../../imports/Nicks_Turkey_Trot/DSC03715.jpg';
import nickTurkeyTrotPhoto8 from '../../imports/Nicks_Turkey_Trot/DSC03514.jpg';
import nickTurkeyTrotPhoto9 from '../../imports/Nicks_Turkey_Trot/DSC03106.jpg';
import { volleyballPhotos } from './Work';
import { ScrollCue } from './ScrollCue';

interface EventDetailProps {
  onBack: () => void;
  backLabel?: string;
}

export function EventCoverage({
  onNavigateEvent,
  onNavigateVolleyball,
}: {
  onNavigateEvent: () => void;
  onNavigateVolleyball: () => void;
}) {
  return (
    <main className="min-h-[calc(100vh-5rem)] px-5 pb-32 pt-36 sm:px-8 lg:px-10 lg:pt-40">
      <ScrollCue />
      <div className="w-full border-t border-ink/10 pt-5">
        <h1 className="font-display text-5xl font-normal text-ink sm:text-6xl">
          Event Coverage
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-ink/65">
          Recap films and edited photo galleries for events, shot and delivered as a complete package.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-x-3 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          <article className="w-full sm:max-w-[420px]">
            <button
              type="button"
              onClick={onNavigateEvent}
              className="group block w-full text-left"
              aria-label="Open Nick's Turkey Trot event coverage"
            >
              <div className="aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={nickTurkeyTrotPhoto}
                  alt="Event coverage from Nick's Turkey Trot"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <h2 className="mt-3 text-sm font-normal text-ink">Nick&apos;s Turkey Trot</h2>
            </button>
          </article>

          <article className="w-full sm:max-w-[420px]">
            <button
              type="button"
              onClick={onNavigateVolleyball}
              className="group block w-full text-left"
              aria-label="Open Marymount Men's Volleyball event coverage"
            >
              <div className="aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={volleyballPhotos[0].src}
                  alt={volleyballPhotos[0].alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <h2 className="mt-3 text-sm font-normal text-ink">
                Marymount Men&apos;s Volleyball
              </h2>
            </button>
          </article>
        </div>
      </div>
    </main>
  );
}

export function EventDetail({ onBack, backLabel = 'Event Coverage' }: EventDetailProps) {
  const photos = [
    nickTurkeyTrotPhoto,
    nickTurkeyTrotPhoto3,
    nickTurkeyTrotPhoto2,
    nickTurkeyTrotPhoto4,
    nickTurkeyTrotPhoto5,
    nickTurkeyTrotPhoto6,
    nickTurkeyTrotPhoto7,
    nickTurkeyTrotPhoto8,
    nickTurkeyTrotPhoto9,
  ];
  const photoColumns = [
    [photos[0], photos[2], photos[3], photos[8], photos[6]],
    [photos[1], photos[4], photos[5], photos[7]],
  ];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowLeft') {
        setLightboxIndex(index => index === null ? null : (index - 1 + photos.length) % photos.length);
      }
      if (event.key === 'ArrowRight') {
        setLightboxIndex(index => index === null ? null : (index + 1) % photos.length);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [lightboxIndex, photos.length]);

  return (
    <div className="min-h-screen bg-[#f7f6f3]">
      <ScrollCue />
      <div className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="space-y-2">
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src="https://player.vimeo.com/video/1252875064?autopause=0&player_id=0&app_id=58479"
                className="absolute inset-0 h-full w-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                title="Nick_Trot_Fuji"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {photoColumns.map((column, columnIndex) => (
                <div key={columnIndex} className="flex flex-col gap-2">
                  {column.map(photo => {
                    const index = photos.indexOf(photo);
                    return (
                      <button
                        type="button"
                        key={photo}
                        onClick={() => setLightboxIndex(index)}
                        className="group relative cursor-pointer overflow-hidden"
                        aria-label={`Open Nick's Turkey Trot photo ${index + 1}`}
                      >
                        <img
                          src={photo}
                          alt={`Nick's Turkey Trot photo coverage ${index + 1}`}
                          className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                        <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-28">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#111110]/40 transition-colors hover:text-[#111110]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> {backLabel}
            </button>

            <div>
              <h1 className="font-display text-4xl font-normal leading-tight text-[#111110] sm:text-5xl">
                Nick&apos;s Turkey Trot
              </h1>
              <p className="mt-1.5 text-sm tracking-wide text-[#111110]/50">November 2026 · <a href="https://www.instagram.com/nickarrington/" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-60">@nickarrington</a></p>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#111110]">About</p>
              <p className="text-sm leading-relaxed text-[#111110]/60">
                Nick&apos;s Turkey Trot + STJ Halfrox Challenge is a community run hosted by Nick Arrington at The St. James in Springfield, Virginia, featuring a 2-mile run/walk open to all levels. I photographed and filmed the event, delivering a recap film and a gallery of over 100 edited photos.
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#111110]">Details</p>
              <div className="space-y-2 text-sm">
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Role&nbsp;&nbsp;</span>Photography &amp; Video
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Client&nbsp;&nbsp;</span><a href="https://www.instagram.com/nickarrington/" target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-60">@nickarrington</a>
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Date&nbsp;&nbsp;</span>November 2026
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Location&nbsp;&nbsp;</span>Springfield, VA
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Deliverables&nbsp;&nbsp;</span>Recap film, over 100 edited photos
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/96"
          role="dialog"
          aria-modal="true"
          aria-label="Nick's Turkey Trot photo"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-6 top-5 z-10 text-white/70 hover:text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={event => {
                  event.stopPropagation();
                  setLightboxIndex(index => index === null ? null : (index - 1 + photos.length) % photos.length);
                }}
                className="absolute left-4 z-10 text-white/50 hover:text-white sm:left-8"
                aria-label="Previous"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <button
                type="button"
                onClick={event => {
                  event.stopPropagation();
                  setLightboxIndex(index => index === null ? null : (index + 1) % photos.length);
                }}
                className="absolute right-4 z-10 text-white/50 hover:text-white sm:right-8"
                aria-label="Next"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            </>
          )}
          <div
            className="flex max-w-4xl flex-col items-center px-14 sm:px-24"
            onClick={event => event.stopPropagation()}
          >
            <img
              src={photos[lightboxIndex]}
              alt={`Nick's Turkey Trot photo coverage ${lightboxIndex + 1}`}
              className="max-h-[85vh] w-full object-contain"
            />
            <p className="mt-4 text-xs tracking-widest text-white/40">
              {lightboxIndex + 1} / {photos.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function MarymountDetail({ onBack, backLabel = 'Event Coverage' }: EventDetailProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const photoColumns = [
    volleyballPhotos.filter((_, index) => index % 2 === 0),
    volleyballPhotos.filter((_, index) => index % 2 !== 0),
  ];

  useEffect(() => {
    if (lightboxIndex === null) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowLeft') {
        setLightboxIndex(index =>
          index === null ? null : (index - 1 + volleyballPhotos.length) % volleyballPhotos.length,
        );
      }
      if (event.key === 'ArrowRight') {
        setLightboxIndex(index =>
          index === null ? null : (index + 1) % volleyballPhotos.length,
        );
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [lightboxIndex]);

  return (
    <div className="min-h-screen bg-[#f7f6f3]">
      <ScrollCue />
      <div className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <div className="space-y-2">
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src="https://player.vimeo.com/video/1240089441?autopause=0&player_id=0&app_id=58479"
                className="absolute inset-0 h-full w-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                title="Marymount Men's Volleyball - Sights & Sounds"
              />
            </div>
            <p className="px-1 text-xs tracking-wide text-[#111110]/50">Sights &amp; Sounds</p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              {photoColumns.map((column, columnIndex) => (
                <div key={columnIndex} className="flex flex-col gap-2">
                  {column.map(photo => {
                    const index = volleyballPhotos.indexOf(photo);
                    return (
                      <button
                        type="button"
                        key={photo.src}
                        onClick={() => setLightboxIndex(index)}
                        className="group relative cursor-pointer overflow-hidden"
                        aria-label={`Open Marymount Men's Volleyball photo ${index + 1}`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                        <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-28">
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#111110]/40 transition-colors hover:text-[#111110]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> {backLabel}
            </button>

            <div>
              <h1 className="font-display text-4xl font-normal leading-tight text-[#111110] sm:text-5xl">
                Marymount Men&apos;s Volleyball
              </h1>
              <p className="mt-1.5 text-sm tracking-wide text-[#111110]/50">2026-27 Season</p>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#111110]">
                About
              </p>
              <p className="text-sm leading-relaxed text-[#111110]/60">
                I&apos;m covering the full 2026-27 season for the Marymount Men&apos;s Volleyball program, the team I played on for three years. I photograph and film games and team moments, including Sights &amp; Sounds, a behind-the-scenes series built from that inside access. The program regularly shares my work on its social media channels.
              </p>
            </div>

            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#111110]">
                Details
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Role&nbsp;&nbsp;</span>Photography &amp; Video
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Client&nbsp;&nbsp;</span>Marymount Men&apos;s Volleyball
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Season&nbsp;&nbsp;</span>2026-27
                </p>
                <p className="text-[#111110]/70">
                  <span className="text-[#111110]/40">Deliverables&nbsp;&nbsp;</span>Sights &amp; Sounds, game photography, social media content
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/96"
          role="dialog"
          aria-modal="true"
          aria-label="Marymount Men's Volleyball photo"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-6 top-5 z-10 text-white/70 hover:text-white"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          {volleyballPhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={event => {
                  event.stopPropagation();
                  setLightboxIndex(index =>
                    index === null
                      ? null
                      : (index - 1 + volleyballPhotos.length) % volleyballPhotos.length,
                  );
                }}
                className="absolute left-4 z-10 text-white/50 hover:text-white sm:left-8"
                aria-label="Previous"
              >
                <ChevronLeft className="h-8 w-8" />
              </button>
              <button
                type="button"
                onClick={event => {
                  event.stopPropagation();
                  setLightboxIndex(index =>
                    index === null ? null : (index + 1) % volleyballPhotos.length,
                  );
                }}
                className="absolute right-4 z-10 text-white/50 hover:text-white sm:right-8"
                aria-label="Next"
              >
                <ChevronRight className="h-8 w-8" />
              </button>
            </>
          )}
          <div
            className="flex max-w-4xl flex-col items-center px-14 sm:px-24"
            onClick={event => event.stopPropagation()}
          >
            <img
              src={volleyballPhotos[lightboxIndex].src}
              alt={volleyballPhotos[lightboxIndex].alt}
              className="max-h-[85vh] w-full object-contain"
            />
            <p className="mt-4 text-xs tracking-widest text-white/40">
              {lightboxIndex + 1} / {volleyballPhotos.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function Blog() {
  return (
    <main className="min-h-[calc(100vh-5rem)] px-5 pb-32 pt-36 sm:px-8 lg:px-10 lg:pt-40">
      <ScrollCue />
      <div className="mx-auto w-full max-w-[1200px] border-t border-ink/10 pt-5">
        <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45">COMM-315 Blog</p>
        <h1 className="mt-10 font-display text-5xl font-normal text-ink sm:text-6xl">
          Marymount Men&apos;s Volleyball
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-ink/65">
          This website serves as the home of my digital media campaign covering the Marymount Men&apos;s
          Volleyball team. As the program enters a new conference and pursues a national tournament
          appearance, I will be documenting the season through photography, video, and social media
          content that brings fans closer to the team.
        </p>

        <article className="mt-16 max-w-3xl border-t border-ink/10 pt-8">
          <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45">Blog Entry #1</p>
          <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl">
            Fall Tournament Invitational Preview
          </h2>
          <div className="mt-6 space-y-5 text-base leading-7 text-ink/65">
            <p>
              The Marymount Men&apos;s Volleyball team is set to open its fall competition schedule this
              weekend as the Saints travel to Randolph-Macon for the Fall Tournament Invitational. The
              event will provide an early test for a squad with high expectations entering its first
              season in a new conference.
            </p>
            <p>
              Throughout the tournament, Marymount will face strong competition from Randolph-Macon,
              Southern Virginia, Messiah, and VCU. Each matchup presents an opportunity for the Saints to
              measure themselves against talented programs while continuing to build chemistry and
              momentum for the season ahead.
            </p>
            <p>
              With a mix of returning talent, motivated newcomers, and growing excitement surrounding the
              program, this weekend offers a first glimpse of what the team is capable of accomplishing.
              As the Saints pursue their goals this season, every point, set, and match becomes another
              step in the journey.
            </p>
            <p>
              Follow along throughout the year as we bring you behind the scenes through photography,
              video content, player features, and match coverage documenting Marymount Men&apos;s
              Volleyball&apos;s pursuit of conference success and a potential national tournament run.
            </p>
          </div>
        </article>

        <article className="mt-16 max-w-3xl border-t border-ink/10 pt-8">
          <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45">Blog Entry #2</p>
          <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-ink sm:text-4xl">
            Fall Pre-season Concludes
          </h2>
          <div className="mt-6 space-y-5 text-base leading-7 text-ink/65">
            <p>
              Arguably more important than the actual season, the Fall Pre-Season plays a massively
              important role in the outcome of a collegiate volleyball season. While some teams spend
              their time endlessly drilling fundamentals, others focus on strengthening their team&apos;s
              bond. Regardless of each team&apos;s focus, the end of fall ball often provides an accurate
              picture of where teams stand against their rivals. For Marymount Men&apos;s Volleyball, the
              conclusion of the fall season acted as a wake-up call.
            </p>
            <p>
              The source of this wake-up call came at the conclusion of the Randolph-Macon Fall
              Tournament. Falling short against not only RMC, but also Southern Virginia and Messiah,
              two teams Marymount frequently competes with, the Saints finished the tournament with only
              one win to their name. While many teams would have been visibly broken, the same
              can&apos;t be said about the Saints.
            </p>
            <p>
              In the weeks following the tournament, the players of the Men&apos;s Volleyball team have
              been seen in the gym more than ever. Whether finding time for an extra workout or drilling
              fundamentals after practice, it is clear the team is determined to flip the script that
              fall ball has seemingly written.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
