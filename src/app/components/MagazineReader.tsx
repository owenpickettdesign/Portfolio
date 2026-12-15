import { useCallback, useEffect, useState } from 'react';
import { motion, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface MagazinePage {
  type: 'image' | 'pdf';
  src: string;
  alt: string;
  aspectRatio?: 'portrait' | 'spread';
}

export function MagazineMockupGallery({
  pages,
  title = 'Product mockups',
}: {
  pages: MagazinePage[];
  title?: string;
}) {
  if (pages.length === 0) return null;

  return (
    <section className="mt-16 border-t border-ink/10 pt-10" aria-label={title}>
      <h2 className="text-xs uppercase tracking-[0.16em] text-ink/45">{title}</h2>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {pages.map(page => (
          <figure key={page.src} className="overflow-hidden bg-[#eceae4]">
            <img
              src={page.src}
              alt={page.alt}
              className="block h-full w-full object-cover"
              loading="lazy"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}

interface MagazineReaderProps {
  pages: MagazinePage[];
  pageKind?: 'page' | 'spread';
  fit?: 'cover' | 'contain';
}

const pageLabel = (index: number, count: number, pageKind: 'page' | 'spread') => {
  if (pageKind === 'spread') return `Spread ${index + 1}`;
  if (index === 0) return 'Cover';
  if (index === count - 1) return 'Back cover';
  return `Page ${index}`;
};

export function MagazineReader({ pages, pageKind = 'page', fit = 'cover' }: MagazineReaderProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [loadedPages, setLoadedPages] = useState<Set<string>>(() => new Set());
  const [failedPages, setFailedPages] = useState<Set<string>>(() => new Set());
  const canGoPrevious = pageIndex > 0;
  const canGoNext = pageIndex < pages.length - 1;

  const markPageLoaded = useCallback((src: string) => {
    setLoadedPages(current => {
      if (current.has(src)) return current;
      const next = new Set(current);
      next.add(src);
      return next;
    });
  }, []);

  const markPageFailed = useCallback((src: string) => {
    setFailedPages(current => {
      if (current.has(src)) return current;
      const next = new Set(current);
      next.add(src);
      return next;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;

    pages.forEach(page => {
      if (page.type !== 'image') {
        markPageLoaded(page.src);
        return;
      }

      const image = new Image();
      image.src = page.src;
      const loaded = () => {
        if (!cancelled) markPageLoaded(page.src);
      };
      const failed = () => {
        if (!cancelled) markPageFailed(page.src);
      };

      image.addEventListener('load', loaded, { once: true });
      image.addEventListener('error', failed, { once: true });
    });

    return () => {
      cancelled = true;
    };
  }, [markPageFailed, markPageLoaded, pages]);

  const goToPage = (nextIndex: number) => {
    setPageIndex(nextIndex);
  };

  const previousPage = useCallback(() => {
    setPageIndex(index => Math.max(0, index - 1));
  }, []);

  const nextPage = useCallback(() => {
    setPageIndex(index => Math.min(pages.length - 1, index + 1));
  }, [pages.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') previousPage();
      if (event.key === 'ArrowRight') nextPage();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextPage, previousPage]);

  const onDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -350) nextPage();
    if (info.offset.x > 45 || info.velocity.x > 350) previousPage();
  };

  const page = pages[pageIndex];
  const isSpread = page.type === 'pdf' || page.aspectRatio === 'spread';
  const isPageLoaded = loadedPages.has(page.src);
  const isPageFailed = failedPages.has(page.src);

  return (
    <div className="mx-auto w-full max-w-[920px]" aria-label="Magazine reader">
      <div
        className={`relative mx-auto flex items-center justify-center overflow-hidden ${
          isSpread ? 'min-h-[min(72svh,620px)] sm:min-h-[680px]' : 'min-h-[calc(68svh+2rem)] sm:min-h-[720px]'
        }`}
      >
        <motion.div
          key={page.src}
          initial={pageIndex === 0 ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={onDragEnd}
          className={`relative cursor-grab active:cursor-grabbing ${
            isSpread
              ? 'aspect-[16/10] w-[min(88vw,880px)]'
              : 'aspect-[11/17] h-[min(68svh,680px)] max-w-[78vw]'
          }`}
          style={{ perspective: 1400, touchAction: 'pan-y' }}
        >
          {page.type === 'image' ? (
            <>
              {!isPageLoaded && !isPageFailed && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-paper"
                  aria-live="polite"
                >
                  <span className="text-[9px] uppercase tracking-[0.16em] text-ink/35">
                    Loading page
                  </span>
                </div>
              )}
              {isPageFailed && (
                <div className="absolute inset-0 flex items-center justify-center bg-paper">
                  <span className="text-[9px] uppercase tracking-[0.16em] text-ink/45">
                    Unable to load page
                  </span>
                </div>
              )}
              <img
                src={page.src}
                alt={page.alt}
                className={`block h-full w-full bg-[#eceae4] ${
                  fit === 'contain' ? 'object-contain' : 'object-cover'
                } shadow-[0_18px_55px_rgba(17,17,16,0.16)] ${
                  isPageLoaded ? 'opacity-100' : 'opacity-0'
                } transition-opacity duration-150`}
                loading={pageIndex === 0 ? 'eager' : 'lazy'}
                onLoad={() => markPageLoaded(page.src)}
                onError={() => markPageFailed(page.src)}
                draggable={false}
              />
            </>
          ) : (
            <iframe
              src={`${page.src}#toolbar=0&navpanes=0&view=FitH`}
              title={page.alt}
              className="block h-full w-full border border-ink/10 bg-[#eceae4] shadow-[0_18px_55px_rgba(17,17,16,0.16)]"
            />
          )}
        </motion.div>

        <button
          type="button"
          onClick={previousPage}
          disabled={!canGoPrevious}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 border border-ink/15 bg-paper/95 p-2 text-ink/60 transition-colors hover:border-ink/30 hover:text-ink disabled:cursor-default disabled:opacity-20"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={nextPage}
          disabled={!canGoNext}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 border border-ink/15 bg-paper/95 p-2 text-ink/60 transition-colors hover:border-ink/30 hover:text-ink disabled:cursor-default disabled:opacity-20"
          aria-label="Next page"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4">
        <p className="text-[10px] uppercase tracking-[0.16em] text-ink/45" aria-live="polite">
          {pageLabel(pageIndex, pages.length, pageKind)} · {pageIndex + 1} / {pages.length}
        </p>
        <p className="hidden text-[10px] uppercase tracking-[0.14em] text-ink/35 sm:block">
          Swipe or use arrow keys
        </p>
      </div>

      <div className="mt-4 flex justify-center gap-1.5" aria-label="Choose a page">
        {pages.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => goToPage(index)}
            className={`h-1 transition-all duration-300 ${
              index === pageIndex ? 'w-8 bg-ink' : 'w-3 bg-ink/20 hover:bg-ink/40'
            }`}
            aria-label={`Open ${pageLabel(index, pages.length, pageKind)}`}
            aria-current={index === pageIndex ? 'page' : undefined}
          />
        ))}
      </div>
    </div>
  );
}
