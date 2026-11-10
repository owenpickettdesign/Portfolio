import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Snowflake } from 'lucide-react';

const HERO_VIMEO_ID = '1240089356';

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full overflow-hidden bg-black" style={{ height: '100dvh' }}>
      <iframe
        src={`https://player.vimeo.com/video/${HERO_VIMEO_ID}?background=1&autoplay=1&loop=1&muted=1&mute=1&volume=0`}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 'max(100vw, calc(100dvh * 4 / 3))',
          height: 'max(100dvh, calc(100vw * 3 / 4))',
        }}
        frameBorder="0"
        allow="autoplay"
        title="Dancing Dogs"
        onLoad={() => setTimeout(() => setLoaded(true), 1500)}
      />

      {/* Subtle dark overlay */}
      <div className="absolute inset-0 bg-black/25" />

      {/* Loading overlay */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0 bg-black flex items-center justify-center z-10"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Snowflake className="w-7 h-7 text-white/60" strokeWidth={1.25} />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
