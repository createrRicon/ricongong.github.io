import { useEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PORTFOLIO_CARDS, SITE_META, type CardId } from '../data/portfolio';
import { InternSpheres } from './InternSpheres';

import aiAgentIcon from '../assets/icons/ai-agent.svg';
import mobilePhoneIcon from '../assets/icons/mobile-phone.svg';
import codeBlockIcon from '../assets/icons/code-block.svg';
import brandMonitorIcon from '../assets/icons/brand-monitor.svg';
import resumeDocIcon from '../assets/icons/resume-doc.svg';
import bannerBookIcon from '../assets/icons/banner-book.svg';

type HoverState = CardId | null;

const SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};

type Rect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

function getLayout(hovered: HoverState): Record<CardId | 'banner', Rect> {
  const base: Record<CardId | 'banner', Rect> = {
    ai: { left: 0, top: 0, width: 364, height: 262 },
    mobile: { left: 380, top: 0, width: 288, height: 262 },
    code: { left: 684, top: 0, width: 516, height: 262 },
    resume: { left: 0, top: 278, width: 364, height: 374 },
    banner: { left: 380, top: 278, width: 820, height: 151 },
    brand: { left: 380, top: 445, width: 288, height: 207 },
    intern: { left: 684, top: 445, width: 516, height: 207 },
  };

  switch (hovered) {
    case 'ai':
      return {
        ...base,
        ai: { left: 0, top: 0, width: 364, height: 429 },
        resume: { left: 0, top: 445, width: 364, height: 207 },
      };
    case 'mobile':
      return {
        ...base,
        mobile: { left: 380, top: 0, width: 288, height: 429 },
        banner: { left: 684, top: 278, width: 516, height: 151 },
      };
    case 'brand':
      return {
        ...base,
        brand: { left: 380, top: 278, width: 288, height: 374 },
        banner: { left: 684, top: 278, width: 516, height: 151 },
      };
    default:
      return base;
  }
}

function CodeBlockFlipCard({
  rect,
  isFlipped,
  onEnter,
  onLeave,
  onNavigate,
}: {
  rect: Rect;
  isFlipped: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onNavigate: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const targetAngle = useMotionValue(0);
  const rotateX = useSpring(targetAngle, {
    stiffness: 175,
    damping: 14,
    mass: 1.05,
  });

  useEffect(() => {
    targetAngle.set(isFlipped ? -180 : 0);
  }, [isFlipped, targetAngle]);

  // Physical 9px card thickness edge & drop shadow peak during 3D tilt and settle flat at 0° / -180°
  const frontShadow = useTransform(rotateX, (deg) => {
    const tilt = Math.min(1, Math.abs(Math.sin((deg * Math.PI) / 180)) * 1.45);
    const edge = (tilt * 9).toFixed(2);
    const blur = (tilt * 20).toFixed(1);
    const dropY = (tilt * 15).toFixed(1);
    const alpha = (tilt * 0.28).toFixed(3);
    return `0 ${dropY}px ${blur}px -3px rgba(0, 0, 125, ${alpha}), 0 ${edge}px 0 0 #05053f`;
  });

  const backShadow = useTransform(rotateX, (deg) => {
    const tilt = Math.min(1, Math.abs(Math.sin((deg * Math.PI) / 180)) * 1.45);
    const edge = (tilt * 9).toFixed(2);
    const blur = (tilt * 20).toFixed(1);
    const dropY = (tilt * 15).toFixed(1);
    const alpha = (tilt * 0.28).toFixed(3);
    return `0 ${dropY}px ${blur}px -3px rgba(97, 36, 15, ${alpha}), 0 ${edge}px 0 0 #b03811`;
  });

  const card = PORTFOLIO_CARDS.code;

  return (
    <a
      href={card.to ?? card.href}
      className="bento-flip-shell"
      style={{
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        zIndex: isFlipped ? 8 : 2,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={(e) => {
        if (card.to) {
          e.preventDefault();
          onNavigate();
        }
      }}
      aria-label="Case 2 — Code Block"
    >
      <motion.div
        className="bento-flip-inner"
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
        }}
      >
        {/* Front Face (Resting): Deep Navy #00007d "Case 2" */}
        <motion.div
          className="bento-flip-face bento-flip-front"
          style={{
            boxShadow: prefersReduced ? undefined : frontShadow,
            opacity: prefersReduced && isFlipped ? 0 : 1,
          }}
        >
          <div className="bento-flip-inset bento-flip-inset-front" aria-hidden="true" />
          <div className="card-copy">
            <span className="card-title">Case 2</span>
          </div>
        </motion.div>

        {/* Back Face (Hover): Vivid Orange Gradient "Code Block" */}
        <motion.div
          className="bento-flip-face bento-flip-back"
          style={{
            background: card.background,
            boxShadow: prefersReduced ? undefined : backShadow,
            transform: prefersReduced ? 'none' : 'rotateX(180deg)',
            opacity: prefersReduced ? (isFlipped ? 1 : 0) : 1,
          }}
        >
          <div className="bento-flip-inset bento-flip-inset-back" aria-hidden="true" />
          <img
            src={codeBlockIcon}
            alt=""
            aria-hidden="true"
            className="card-art bento-flip-code-art"
          />
          <div className="card-copy">
            <span className="card-title">{card.title}</span>
          </div>
        </motion.div>
      </motion.div>
    </a>
  );
}

export function DesktopBento() {
  const [hovered, setHovered] = useState<HoverState>(null);
  const navigate = useNavigate();
  const rects = getLayout(hovered);

  const isBannerCompact = false;
  const isBannerNarrow = hovered === 'mobile' || hovered === 'brand';

  const renderCardWrapper = (id: CardId, children: ReactNode) => {
    const card = PORTFOLIO_CARDS[id];
    const isInternal = Boolean(card.to);

    return (
      <motion.a
        href={card.to ?? card.href}
        target={isInternal ? undefined : '_blank'}
        rel={isInternal ? undefined : 'noopener noreferrer'}
        className="bento-card"
        style={{
          background: card.background,
          zIndex: hovered === id ? 5 : 1,
        }}
        animate={rects[id]}
        transition={SPRING}
        onMouseEnter={() => setHovered(id)}
        onFocus={() => setHovered(id)}
        onBlur={() => setHovered(null)}
        onClick={(e) => {
          if (card.to) {
            e.preventDefault();
            navigate(card.to);
          }
        }}
      >
        {children}
      </motion.a>
    );
  };

  return (
    <div
      className="bento-desktop"
      onMouseLeave={() => setHovered(null)}
      aria-label="Portfolio projects grid"
    >
      {/* 1. AI Agent */}
      {renderCardWrapper(
        'ai',
        <>
          <motion.img
            src={aiAgentIcon}
            alt=""
            aria-hidden="true"
            className="card-art"
            animate={{
              width: hovered === 'ai' ? 256 : 196,
              right: hovered === 'ai' ? 14 : 20,
              top: hovered === 'ai' ? 28 : 22,
            }}
            transition={SPRING}
          />
          <div className="card-copy">
            <AnimatePresence initial={false}>
              {hovered === 'ai' && (
                <motion.p
                  className="card-desc"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.72, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.22 }}
                >
                  {PORTFOLIO_CARDS.ai.description}
                </motion.p>
              )}
            </AnimatePresence>
            <span className="card-title">{PORTFOLIO_CARDS.ai.title}</span>
          </div>
        </>
      )}

      {/* 2. Mobile */}
      {renderCardWrapper(
        'mobile',
        <>
          <motion.img
            src={mobilePhoneIcon}
            alt=""
            aria-hidden="true"
            className="card-art"
            animate={{
              width: hovered === 'mobile' ? 210 : 182,
              right: hovered === 'mobile' ? -18 : 16,
              top: hovered === 'mobile' ? 24 : 20,
            }}
            transition={SPRING}
          />
          <div className="card-copy">
            <AnimatePresence initial={false}>
              {hovered === 'mobile' && (
                <motion.p
                  className="card-desc"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.72, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.22 }}
                >
                  {PORTFOLIO_CARDS.mobile.description}
                </motion.p>
              )}
            </AnimatePresence>
            <span className="card-title">{PORTFOLIO_CARDS.mobile.title}</span>
          </div>
        </>
      )}

      {/* 3. Code Block (Figma 40000020:4044 3D X-axis flip: Case 2 -> Code Block) */}
      <CodeBlockFlipCard
        rect={rects.code}
        isFlipped={hovered === 'code'}
        onEnter={() => setHovered('code')}
        onLeave={() => setHovered((prev) => (prev === 'code' ? null : prev))}
        onNavigate={() => {
          if (PORTFOLIO_CARDS.code.to) navigate(PORTFOLIO_CARDS.code.to);
        }}
      />

      {/* 4. Résumé */}
      {renderCardWrapper(
        'resume',
        <>
          <motion.img
            src={resumeDocIcon}
            alt=""
            aria-hidden="true"
            className="card-art"
            animate={{
              width: hovered === 'resume' ? 345 : 390,
              right: hovered === 'resume' ? -80 : -118,
              top: hovered === 'resume' ? -55 : -78,
            }}
            transition={SPRING}
          />
          <motion.div
            className="card-copy card-copy-bottom"
            animate={{ y: hovered === 'resume' ? -6 : 0 }}
            transition={SPRING}
          >
            <span className="card-title">{PORTFOLIO_CARDS.resume.title}</span>
            <AnimatePresence initial={false}>
              {hovered === 'resume' && (
                <motion.p
                  className="card-desc card-desc-below"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 0.72, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  {PORTFOLIO_CARDS.resume.description}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      {/* 5. Center Banner (Decorative) */}
      <motion.div
        className="bento-card bento-banner"
        animate={rects.banner}
        transition={SPRING}
      >
        <motion.span
          className="banner-year"
          animate={{
            opacity: isBannerCompact || isBannerNarrow ? 0 : 0.85,
          }}
          transition={{ duration: 0.2 }}
        >
          {SITE_META.currentYear}
        </motion.span>
        <motion.img
          src={bannerBookIcon}
          alt=""
          aria-hidden="true"
          className="banner-art"
          animate={{
            opacity: isBannerCompact || isBannerNarrow ? 0 : 0.9,
            x: isBannerCompact || isBannerNarrow ? 60 : 0,
          }}
          transition={SPRING}
        />
        <div className="banner-copy">
          <span className="banner-title">
            {isBannerCompact ? SITE_META.shortTitle : SITE_META.title}
          </span>
          <span className="banner-subtitle">{SITE_META.subtitle}</span>
        </div>
      </motion.div>

      {/* 6. Brand */}
      {renderCardWrapper(
        'brand',
        <>
          <motion.img
            src={brandMonitorIcon}
            alt=""
            aria-hidden="true"
            className="card-art"
            animate={{
              width: hovered === 'brand' ? 210 : 146,
              right: hovered === 'brand' ? 22 : 18,
              top: hovered === 'brand' ? 24 : 8,
            }}
            transition={SPRING}
          />
          <div className="card-copy">
            <AnimatePresence initial={false}>
              {hovered === 'brand' && (
                <motion.p
                  className="card-desc"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.72, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.22 }}
                >
                  {PORTFOLIO_CARDS.brand.description}
                </motion.p>
              )}
            </AnimatePresence>
            <span className="card-title">{PORTFOLIO_CARDS.brand.title}</span>
          </div>
        </>
      )}

      {/* 7. Intern Projects */}
      {renderCardWrapper(
        'intern',
        <>
          <InternSpheres active={hovered === 'intern'} />
          <motion.div
            className="card-copy card-copy-bottom"
            animate={{ y: hovered === 'intern' ? -4 : 0 }}
            transition={SPRING}
          >
            <span className="card-title">{PORTFOLIO_CARDS.intern.title}</span>
            <AnimatePresence initial={false}>
              {hovered === 'intern' && (
                <motion.p
                  className="card-desc card-desc-below"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 0.72, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  {PORTFOLIO_CARDS.intern.description}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </div>
  );
}
