import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Linkedin, Mail, Menu, Pencil, X } from 'lucide-react';
import type { Page } from '../App';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (page: Page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  const onHero = currentPage === 'home';
  const navLinks: { id: Page; label: string }[] = [
    { id: 'events',      label: 'Event Coverage' },
    { id: 'video',       label: 'Video'  },
    { id: 'design',      label: 'Design' },
    { id: 'photography', label: 'Photo'  },
    { id: 'about',       label: 'About'  },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-400 ${
        onHero ? 'bg-transparent' : 'bg-paper'
      }`}>
        <div className="flex items-center justify-between px-5 py-7 sm:px-8 lg:px-10 lg:py-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => go('home')}
              className={`font-display text-2xl font-normal uppercase leading-none tracking-[0.04em] transition-colors duration-400 ${onHero ? 'text-white' : 'text-ink'}`}
            >
              Owen Pickett
            </button>
            <div className={`flex items-center gap-2 transition-colors duration-400 ${onHero ? 'text-white' : 'text-ink'}`}>
              <a
                href="mailto:owentpickett@gmail.com"
                aria-label="Email Owen Pickett"
                className="opacity-55 transition-opacity hover:opacity-100"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="https://www.linkedin.com/in/owen-pickett-48a280270/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Owen Pickett on LinkedIn"
                className="opacity-55 transition-opacity hover:opacity-100"
              >
                <Linkedin className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <button
                type="button"
                onClick={() => go('blog')}
                aria-label="Open blog"
                className="opacity-55 transition-opacity hover:opacity-100"
              >
                <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map(item => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`text-sm font-normal leading-none transition-opacity duration-300 hover:opacity-40 ${onHero ? 'text-white' : 'text-ink'} ${
                  currentPage === item.id ||
                  (item.id === 'video' && (currentPage === 'videodetail' || currentPage === 'whymarymount')) ||
                  (item.id === 'events' && currentPage === 'eventdetail') ||
                  (item.id === 'photography' && currentPage === 'photo') ||
                  (item.id === 'design' && currentPage === 'designdetail')
                    ? 'underline underline-offset-4 decoration-1'
                    : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className={`transition-colors duration-400 md:hidden ${onHero ? 'text-white' : 'text-ink'}`}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute right-5 top-7 text-ink sm:right-8"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => go(item.id)}
                  className={`font-display text-5xl font-normal text-ink transition-opacity hover:opacity-40 ${
                  currentPage === item.id ||
                  (item.id === 'video' && (currentPage === 'videodetail' || currentPage === 'whymarymount')) ||
                  (item.id === 'events' && currentPage === 'eventdetail') ||
                  (item.id === 'photography' && currentPage === 'photo') ||
                  (item.id === 'design' && currentPage === 'designdetail')
                    ? 'underline underline-offset-4 decoration-1'
                    : ''
                }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
