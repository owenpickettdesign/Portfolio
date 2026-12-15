import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';

export function ScrollCue({
  label = 'Scroll to explore',
  withinDialog = false,
}: {
  label?: string;
  withinDialog?: boolean;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;

        const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
        if (dialog && !withinDialog) {
          setVisible(current => (current ? false : current));
          return;
        }

        const scrollContainer = withinDialog ? dialog : null;
        const scrollTop = scrollContainer ? scrollContainer.scrollTop : window.scrollY;
        const scrollRange = scrollContainer
          ? scrollContainer.scrollHeight - scrollContainer.clientHeight
          : document.documentElement.scrollHeight - window.innerHeight;

        const nextVisible = scrollRange > 80 && scrollTop < 80;
        setVisible(current => (current === nextVisible ? current : nextVisible));
      });
    };

    const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
    const scrollContainer = withinDialog ? dialog : null;
    const resizeObserver = new ResizeObserver(update);
    let dialogPresent = Boolean(dialog);
    const mutationObserver = new MutationObserver(() => {
      const nextDialogPresent = Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
      if (nextDialogPresent !== dialogPresent) {
        dialogPresent = nextDialogPresent;
        update();
      }
    });
    window.addEventListener('scroll', update, true);
    scrollContainer?.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    resizeObserver.observe(scrollContainer ?? document.body);
    mutationObserver.observe(document.body, { childList: true });
    update();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update, true);
      scrollContainer?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [withinDialog]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed bottom-5 left-0 right-0 z-[220] mx-auto w-fit animate-[scroll-cue-in_0.6s_ease-out]">
      <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-paper/90 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-ink/45 shadow-sm backdrop-blur-sm">
        <span>{label}</span>
        <ArrowDown className="h-3 w-3 animate-[scroll-cue-bounce_1.8s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
