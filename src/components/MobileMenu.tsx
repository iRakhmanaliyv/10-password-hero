import { AnimatePresence, motion, type Easing } from 'framer-motion';
import { X } from 'lucide-react';
import Logo from './Logo';

const NAV_LINKS = ['Vault', 'Plans', 'Install', 'News', 'Help'];
const enterEase: Easing = [0.22, 1, 0.36, 1];
const exitEase: Easing = [0.55, 0, 1, 0.45];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{ backgroundColor: 'rgba(25,40,55,0.35)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed top-0 right-0 z-50 flex flex-col"
            style={{
              width: 'min(88vw, 360px)',
              height: '100dvh',
              backgroundColor: '#CFC8C5',
              boxShadow: '-12px 0 48px rgba(25,40,55,0.18)',
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={
              isOpen
                ? { duration: 0.45, ease: enterEase }
                : { duration: 0.35, ease: exitEase }
            }
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Logo />
              <motion.button
                onClick={onClose}
                whileTap={{ scale: 0.9 }}
                className="flex items-center justify-center rounded-full"
                style={{ width: 40, height: 40, backgroundColor: 'rgba(25,40,55,0.1)' }}
                aria-label="Close menu"
              >
                <X size={20} color="#192837" />
              </motion.button>
            </div>

            <div style={{ height: 1, margin: '0 24px', backgroundColor: 'rgba(25,40,55,0.12)' }} />

            <nav className="flex flex-col px-4 py-4 gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link}
                  href="#"
                  initial={{ x: 24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.18 + i * 0.07, duration: 0.4 }}
                  className="rounded-xl px-4 py-3 font-medium hover:bg-black/10 transition-colors"
                  style={{ fontSize: '1.1rem', color: 'var(--color-text)' }}
                >
                  {link}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3 px-6 py-6">
              <button
                className="w-full rounded-full font-semibold transition-transform active:scale-95"
                style={{
                  backgroundColor: '#7342E2',
                  color: '#fff',
                  padding: '14px 0',
                  fontSize: '0.95rem',
                }}
              >
                Start For Free
              </button>
              <button
                className="w-full rounded-full font-semibold transition-transform active:scale-95"
                style={{
                  backgroundColor: '#F2F2EE',
                  color: 'var(--color-text)',
                  padding: '14px 0',
                  fontSize: '0.95rem',
                }}
              >
                Sign In
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
