import { FaCode } from 'react-icons/fa6';
import { socialLinks } from '../data/socialLinks';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-8 sm:flex-row sm:justify-between">
        <a href="#home" className="flex items-center gap-2 text-xl font-extrabold text-accent">
          <FaCode /> Ishan
        </a>

        <p className="text-sm text-fg-muted">
          Designed &amp; built from scratch by <span className="text-fg-soft">Ishan Singh</span> · © 2026
        </p>

        <div className="flex gap-3">
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={name}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-fg-soft transition-all hover:border-accent hover:bg-accent hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
