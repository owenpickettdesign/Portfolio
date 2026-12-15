import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Snowflake } from 'lucide-react';

const HERO_VIMEO_ID = '1253140897';

const HERO_MEDIA_STYLE = {
  width: 'max(100vw, calc(100dvh * 4 / 3))',
  height: 'max(100dvh, calc(100vw * 3 / 4))',
};

export function Hero() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [playerReady, setPlayerReady] = useState(false);
  const [showLoading, setShowLoading] = useState(true);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://player.vimeo.com') return;

      try {
        const message = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (message?.event === 'play' || message?.event === 'timeupdate') {
          setPlayerReady(true);
        }
      } catch {
        // Vimeo can send non-JSON messages; they do not affect player readiness.
      }
    };

    window.addEventListener('message', onMessage);
    const fallbackTimer = window.setTimeout(() => {
      setPlayerReady(true);
      setShowLoading(false);
    }, 5000);

    return () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const requestReadyEvent = () => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ method: 'addEventListener', value: 'play' }),
      'https://player.vimeo.com',
    );
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ method: 'addEventListener', value: 'timeupdate' }),
      'https://player.vimeo.com',
    );
  };

  return (
    <div
      className="relative min-h-[100svh] w-full overflow-hidden bg-black"
      style={{ height: '100dvh' }}
    >
      <iframe
        ref={iframeRef}
        src={`https://player.vimeo.com/video/${HERO_VIMEO_ID}?background=1&autoplay=1&loop=1&muted=1&mute=1&volume=0`}
        className={`absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none transition-opacity duration-700 ${
          playerReady ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        style={HERO_MEDIA_STYLE}
        frameBorder="0"
        allow="autoplay"
        title="Snoopy at Marymount"
        onLoad={requestReadyEvent}
        aria-hidden={!playerReady}
      />

      {/* Subtle dark overlay */}
      <div className="absolute inset-0 z-20 bg-black/25" />

      {/* Loading overlay */}
      <AnimatePresence>
        {showLoading && !playerReady && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-black"
          >
            <div className="flex items-center gap-3 text-white/80">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                <Snowflake className="h-6 w-6" strokeWidth={1.25} />
              </motion.div>
              <motion.p
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="text-[10px] uppercase tracking-[0.22em]"
              >
                Loading...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
