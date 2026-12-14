import { motion, type Variants, type Easing } from 'framer-motion';
import { ArrowRightCircle, Zap, LockKeyhole, Fingerprint } from 'lucide-react';

const easeOut: Easing = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: easeOut },
  }),
};

const iconStyle: React.CSSProperties = {
  color: '#192837',
  display: 'inline',
  verticalAlign: 'middle',
  position: 'relative',
  top: -2,
  margin: '0 4px',
};

const fingerprintStyle: React.CSSProperties = {
  color: '#192837',
  display: 'inline',
  verticalAlign: 'middle',
  position: 'relative',
  top: -2,
  marginLeft: 6,
};

const Hero = () => {
  return (
    <div
      className="relative z-10 mx-auto flex flex-col items-center"
      style={{ maxWidth: 1280, paddingTop: 'clamp(40px, 8vw, 72px)', paddingBottom: 48 }}
    >
      <div className="flex flex-col items-center" style={{ maxWidth: 660 }}>
        <motion.h1
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.65rem, 5vw, 3rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.01em',
            color: 'var(--color-text)',
          }}
        >
          <span style={{ whiteSpace: 'nowrap' }}>
            Lock
            <Zap size={24} style={iconStyle} />
            Down Your
            <LockKeyhole size={24} style={iconStyle} />
            Passwords
          </span>
          <br />
          with Ironclad Security
          <Fingerprint size={24} style={fingerprintStyle} />
        </motion.h1>

        <motion.p
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-center"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
            color: 'var(--color-text)',
            opacity: 0.8,
            maxWidth: 560,
            lineHeight: 1.65,
            marginTop: 20,
          }}
        >
          Zero stress, total control. Unbreakable storage, one-tap access, and pro-grade tools for
          your non-stop world.
        </motion.p>

        <motion.button
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          whileHover={{ scale: 1.04, filter: 'brightness(1.1)' }}
          whileTap={{ scale: 0.96 }}
          className="flex items-center justify-between text-white"
          style={{
            marginTop: 36,
            borderRadius: 50,
            backgroundColor: '#7342E2',
            fontSize: 'clamp(0.9rem, 2vw, 1rem)',
            padding: '17px 24px',
            minWidth: 210,
            boxShadow: '0 4px 24px rgba(115,66,226,0.28)',
            gap: 32,
            fontWeight: 600,
          }}
        >
          Get It Free
          <ArrowRightCircle size={20} />
        </motion.button>
      </div>
    </div>
  );
};

export default Hero;
