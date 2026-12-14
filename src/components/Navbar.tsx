import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import MobileMenu from './MobileMenu';

const NAV_LINKS = ['Vault', 'Plans', 'Install', 'News', 'Help'];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div
        className="relative z-10 mx-auto flex items-center justify-between px-5 py-4 sm:px-8 sm:py-5"
        style={{ maxWidth: 1280 }}
      >
        <Logo />

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--color-text)' }}
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-shadow hover:shadow-lg active:scale-95"
            style={{ backgroundColor: '#7342E2' }}
          >
            Start For Free
          </button>
          <button
            className="rounded-full px-5 py-2.5 text-sm font-semibold transition-shadow hover:shadow-lg active:scale-95"
            style={{ backgroundColor: '#F2F2EE', color: 'var(--color-text)' }}
          >
            Sign In
          </button>
        </div>

        <button
          className="md:hidden flex items-center justify-center"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          {menuOpen ? <X size={24} color="#192837" /> : <Menu size={24} color="#192837" />}
        </button>
      </div>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Navbar;
