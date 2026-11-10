import type { Page } from '../App';

interface SiteFooterProps {
  onNavigate: (page: Page) => void;
}

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/owentpickett' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/owen-pickett-48a280270/' },
  { label: 'Email', href: 'mailto:owentpickett@gmail.com' },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="border-t border-ink/10 px-5 py-8 sm:px-8 lg:px-10">
      <div className="grid gap-6 text-[10px] uppercase tracking-[0.14em] text-ink/55 sm:grid-cols-3 sm:items-center">
        <p>© {new Date().getFullYear()} Owen Pickett</p>
        <div className="flex gap-5 sm:justify-center">
          {socialLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-40"
            >
              {link.label}
            </a>
          ))}
        </div>
        <button
          onClick={() => onNavigate('contact')}
          className="w-fit uppercase tracking-[0.14em] transition-opacity hover:opacity-40 sm:justify-self-end"
        >
          Available for select projects
        </button>
      </div>
    </footer>
  );
}
