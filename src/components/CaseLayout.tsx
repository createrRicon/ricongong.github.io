import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Pause, Play } from 'kubai-icons-react/line';

export interface NextTrackInfo {
  label: string;
  title: string;
  subtitle: string;
  to?: string;
  href?: string;
}

interface CaseLayoutProps {
  trackLabel: string;
  title: string;
  nextTrack?: NextTrackInfo;
  children: ReactNode;
}

interface AutoPlayContextValue {
  isPlaying: boolean;
  progress: number;
  togglePlay: () => void;
  stopPlay: () => void;
  seekTo: (ratio: number) => void;
  replay: () => void;
}

const AutoPlayContext = createContext<AutoPlayContextValue>({
  isPlaying: false,
  progress: 0,
  togglePlay: () => {},
  stopPlay: () => {},
  seekTo: () => {},
  replay: () => {},
});

export function useAutoPlay() {
  return useContext(AutoPlayContext);
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  immediate?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
  immediate = false,
}: RevealProps) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

interface LineRevealProps {
  lines: ReactNode[];
  className?: string;
  baseDelay?: number;
  stepDelay?: number;
  as?: 'ul' | 'ol' | 'div';
}

export function LineReveal({
  lines,
  className,
  baseDelay = 0.04,
  stepDelay = 0.065,
  as = 'div',
}: LineRevealProps) {
  if (as === 'ul' || as === 'ol') {
    const ListTag = as;
    return (
      <ListTag className={className}>
        {lines.map((line, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.36,
              delay: baseDelay + i * stepDelay,
              ease: EASE_OUT,
            }}
          >
            {line}
          </motion.li>
        ))}
      </ListTag>
    );
  }

  return (
    <div className={className}>
      {lines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            duration: 0.36,
            delay: baseDelay + i * stepDelay,
            ease: EASE_OUT,
          }}
        >
          {line}
        </motion.div>
      ))}
    </div>
  );
}

export function CassetteIcon() {
  return (
    <svg
      className="cassette-icon"
      width="36"
      height="32"
      viewBox="0 0 36 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 10.5C4.8 9.2 5.7 8 7 7.8L27.5 4.8C28.8 4.6 30 5.5 30.2 6.8L31.8 18.2C32 19.5 31.1 20.7 29.8 20.9L9.3 23.9C8 24.1 6.8 23.2 6.6 21.9L5 10.5Z"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="14.2" cy="14.8" r="2.2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
      <circle cx="22.8" cy="13.5" r="2.2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
      <path
        d="M14.2 17L22.8 15.7"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M16 6.2C14.8 3.2 18.2 1.2 21 2.8C23.2 4.1 25.5 2.5 26.2 1.2"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface SectionHeadingProps {
  id: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function SectionHeading({ id, title, subtitle, rightSlot }: SectionHeadingProps) {
  return (
    <div id={id} className="case-section-head">
      <div className="case-section-head-main">
        <Reveal y={14}>
          <CassetteIcon />
        </Reveal>
        <Reveal delay={0.05} y={16}>
          <h2 className="case-h2">{title}</h2>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.11} y={14}>
            <p className="case-subtitle">{subtitle}</p>
          </Reveal>
        )}
      </div>
      {rightSlot && (
        <Reveal delay={0.15} y={16} className="case-section-head-right">
          {rightSlot}
        </Reveal>
      )}
    </div>
  );
}

interface LightboxImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
}

export function ZoomableImage({ src, alt, className, caption }: LightboxImageProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <figure className="zoomable-figure">
        <button
          type="button"
          className="zoomable-trigger"
          onClick={() => setOpen(true)}
          aria-label={`放大查看：${alt}`}
        >
          <img src={src} alt={alt} className={className} loading="lazy" />
          <span className="zoom-hint" aria-hidden="true">
            点击放大
          </span>
        </button>
        {caption && <figcaption className="zoomable-caption">{caption}</figcaption>}
      </figure>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setOpen(false)}
              aria-label="关闭大图预览"
            >
              ✕
            </button>
            <motion.img
              src={src}
              alt={alt}
              className="lightbox-img"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function CaseLayout({
  trackLabel,
  title,
  nextTrack,
  children,
}: CaseLayoutProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const { pathname } = useLocation();
  const [topbarHidden, setTopbarHidden] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const lastScrollY = useRef(0);

  // Stop auto-play whenever route changes
  useEffect(() => {
    setIsPlaying(false);
    setTopbarHidden(false);
    setProgress(0);
    lastScrollY.current = 0;
  }, [pathname]);

  // Hide topbar on scroll down, reveal on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.min(1, Math.max(0, y / maxScroll)));

      const delta = y - lastScrollY.current;
      if (y < 72) {
        setTopbarHidden(false);
      } else if (delta > 6) {
        setTopbarHidden(true);
      } else if (delta < -6) {
        setTopbarHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth auto-scroll playback when Play is active; user wheel/touch stops playback
  useEffect(() => {
    if (!isPlaying) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 95;

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setIsPlaying(false);
        return;
      }

      window.scrollBy(0, speedPxPerSec * dt);
      rafId = requestAnimationFrame(step);
    };

    const stopOnUserInput = () => setIsPlaying(false);
    window.addEventListener('wheel', stopOnUserInput, { passive: true });
    window.addEventListener('touchstart', stopOnUserInput, { passive: true });
    window.addEventListener('keydown', stopOnUserInput);

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
      window.removeEventListener('keydown', stopOnUserInput);
    };
  }, [isPlaying]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= maxScroll - 10) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
      return !prev;
    });
  }, []);

  const stopPlay = useCallback(() => setIsPlaying(false), []);

  const seekTo = useCallback((ratio: number) => {
    const clamped = Math.min(1, Math.max(0, ratio));
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo({ top: maxScroll * clamped, behavior: 'smooth' });
  }, []);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setIsPlaying(true), 450);
  }, []);

  return (
    <AutoPlayContext.Provider
      value={{ isPlaying, progress, togglePlay, stopPlay, seekTo, replay }}
    >
      <div className="case-shell">
        <motion.div className="reading-progress" style={{ scaleX }} aria-hidden="true" />

        <header className={`case-topbar ${topbarHidden ? 'is-hidden' : ''}`}>
          <div className="case-topbar-inner">
            <Link to="/" className="topbar-back">
              <span aria-hidden="true">←</span>
              <span>Ricon Portfolio</span>
            </Link>

            <div className="topbar-center">
              <span className="topbar-track">{trackLabel}</span>
              <span className="topbar-sep" aria-hidden="true">
                /
              </span>
              <span className="topbar-title">{title}</span>
            </div>

            <nav className="topbar-nav" aria-label="站内页面">
              <Link
                to="/case/ai-agent"
                className={`topbar-pill ${pathname === '/case/ai-agent' ? 'is-current' : ''}`}
              >
                AI Agent
              </Link>
              <Link
                to="/case/code-block"
                className={`topbar-pill ${pathname === '/case/code-block' ? 'is-current' : ''}`}
              >
                Code Block
              </Link>
              <Link
                to="/case/mobile"
                className={`topbar-pill ${pathname === '/case/mobile' ? 'is-current' : ''}`}
              >
                Mobile
              </Link>
              <Link
                to="/resume"
                className={`topbar-pill ${pathname === '/resume' ? 'is-current' : ''}`}
              >
                Résumé
              </Link>
            </nav>
          </div>
        </header>

        <div className="case-body-wrap">
          <main className="case-main">{children}</main>
        </div>

        {/* Floating Mini Player Pill when auto-scrolling down the page */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              className="floating-player-pill"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.94 }}
              transition={{ duration: 0.2 }}
            >
              <span className="floating-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="floating-track-name">
                {trackLabel} · {title}
              </span>
              <button
                type="button"
                className="floating-pause-btn"
                onClick={togglePlay}
                aria-label="暂停自动浏览"
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>暂停</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {nextTrack && (
          <footer className="case-footer">
            <div className="case-footer-inner">
              <Link to="/" className="footer-home-link">
                ← 返回首页 Bento
              </Link>
              {nextTrack.to ? (
                <Link to={nextTrack.to} className="next-track-card">
                  <span className="next-track-label">{nextTrack.label}</span>
                  <strong className="next-track-title">{nextTrack.title}</strong>
                  <span className="next-track-sub">{nextTrack.subtitle} →</span>
                </Link>
              ) : (
                <a
                  href={nextTrack.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="next-track-card"
                >
                  <span className="next-track-label">{nextTrack.label}</span>
                  <strong className="next-track-title">{nextTrack.title}</strong>
                  <span className="next-track-sub">{nextTrack.subtitle} ↗</span>
                </a>
              )}
            </div>
          </footer>
        )}
      </div>
    </AutoPlayContext.Provider>
  );
}
