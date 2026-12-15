import { motion } from 'motion/react';
import { ScrollCue } from './ScrollCue';

const links = [
  { label: 'Email', href: 'mailto:owentpickett@gmail.com', display: 'owentpickett@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/owen-pickett-48a280270/', display: 'owen-pickett' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@justasnowguy', display: '@justasnowguy' },
  { label: 'Instagram', href: 'https://www.instagram.com/owentpickett', display: '@owentpickett' },
];

export function Contact() {
  return (
    <div className="min-h-screen bg-paper px-5 pb-32 pt-36 sm:px-8 lg:px-10 lg:pt-40">
      <ScrollCue />
      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-6 font-display text-6xl font-normal leading-none text-ink sm:text-7xl">
            Get in touch
          </h2>
          <p className="mb-24 text-sm font-normal text-ink/55">
            Open to full-time roles, freelance work, and creative collaborations.
          </p>
        </motion.div>

        <div>
          {links.map((link, i) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="flex items-baseline justify-between border-t border-ink/10 py-5"
            >
              <span className="text-[10px] uppercase tracking-[0.15em] text-ink/40">{link.label}</span>
              <a
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="text-sm text-ink transition-opacity hover:opacity-40 sm:text-base"
              >
                {link.display}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-[10px] uppercase tracking-[0.14em] text-ink/30"
        >
          © {new Date().getFullYear()} Owen Pickett
        </motion.p>
      </div>
    </div>
  );
}
