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
    const update = () => {
      const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      if (dialog && !withinDialog) {
        setVisible(false);
        return;
      }

      const scrollContainer = withinDialog ? dialog : null;
      const scrollTop = scrollContainer ? scrollContainer.scrollTop : window.scrollY;
      const scrollRange = scrollContainer
        ? scrollContainer.scrollHeight - scrollContainer.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;

      setVisible(scrollRange > 80 && scrollTop < 80);
    };

    const frame = window.requestAnimationFrame(update);
    const settleTimer = window.setTimeout(update, 150);
    const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
    const observer = new MutationObserver(update);
    const resizeObserver = dialog ? new ResizeObserver(update) : null;
    window.addEventListener('scroll', update, true);
    dialog?.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    observer.observe(document.body, { childList: true, subtree: true });
    if (dialog) resizeObserver?.observe(dialog);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', update, true);
      dialog?.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
      resizeObserver?.disconnect();
    };
  }, [withinDialog]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[220] -translate-x-1/2 animate-[scroll-cue-in_0.6s_ease-out]">
      <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-paper/90 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-ink/45 shadow-sm backdrop-blur-sm">
        <span>{label}</span>
        <ArrowDown className="h-3 w-3 animate-[scroll-cue-bounce_1.8s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
