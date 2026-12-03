import { useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_CARDS, type CardId } from '../data/portfolio';
import { InternSpheres } from './InternSpheres';

import aiAgentIcon from '../assets/icons/ai-agent.svg';
import mobilePhoneIcon from '../assets/icons/mobile-phone.svg';
import codeBlockIcon from '../assets/icons/code-block.svg';
import brandMonitorIcon from '../assets/icons/brand-monitor.svg';
import resumeDocIcon from '../assets/icons/resume-doc.svg';

const SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};

type MobileRect = {
  left: string;
  top: number;
  width: string;
  height: number;
};

function getMobileLayout(active: CardId | null): Record<CardId, MobileRect> {
  const leftW = 'calc(53.5% - 8px)';
  const rightL = 'calc(53.5% + 8px)';
  const rightW = 'calc(46.5% - 8px)';

  const base: Record<CardId, MobileRect> = {
    ai: { left: '0%', top: 0, width: leftW, height: 160 },
    code: { left: '0%', top: 176, width: leftW, height: 160 },
    mobile: { left: '0%', top: 352, width: leftW, height: 160 },
    brand: { left: '0%', top: 528, width: leftW, height: 160 },
    resume: { left: rightL, top: 0, width: rightW, height: 336 },
    intern: { left: rightL, top: 352, width: rightW, height: 336 },
  };

  switch (active) {
    case 'ai':
      return {
        ...base,
        ai: { left: '0%', top: 0, width: '100%', height: 160 },
        resume: { left: rightL, top: 176, width: rightW, height: 160 },
      };
    case 'code':
      return {
        ...base,
        code: { left: '0%', top: 176, width: '100%', height: 160 },
        resume: { left: rightL, top: 0, width: rightW, height: 160 },
      };
    case 'mobile':
      return {
        ...base,
        mobile: { left: '0%', top: 352, width: '100%', height: 160 },
        intern: { left: rightL, top: 528, width: rightW, height: 160 },
      };
    case 'brand':
      return {
        ...base,
        brand: { left: '0%', top: 528, width: '100%', height: 160 },
        intern: { left: rightL, top: 352, width: rightW, height: 160 },
      };
    default:
      return base;
  }
}

export function MobileBento() {
  const [active, setActive] = useState<CardId | null>(null);
  const navigate = useNavigate();
  const rects = getMobileLayout(active);

  const handleTap = (id: CardId) => (e: MouseEvent<HTMLAnchorElement>) => {
    const card = PORTFOLIO_CARDS[id];
    if (active !== id) {
      e.preventDefault();
      setActive(id);
      return;
    }
    if (card.to) {
      e.preventDefault();
      navigate(card.to);
    }
  };

  const renderCard = (
    id: CardId,
    art: React.ReactNode,
    useMobileBg = false
  ) => {
    const card = PORTFOLIO_CARDS[id];
    const isActive = active === id;
    const isInternal = Boolean(card.to);
    const bg = useMobileBg && card.mobileBackground ? card.mobileBackground : card.background;

    return (
      <motion.a
        key={id}
        href={card.to ?? card.href}
        target={isInternal ? undefined : '_blank'}
        rel={isInternal ? undefined : 'noopener noreferrer'}
        className="bento-card bento-card-mobile"
        style={{ background: bg, zIndex: isActive ? 5 : 1 }}
        animate={rects[id]}
        transition={SPRING}
        onClick={handleTap(id)}
      >
        {art}
        <div className="card-copy-mobile">
          <AnimatePresence initial={false}>
            {isActive && (
              <motion.p
                className="card-desc-mobile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 0.78, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.18 }}
              >
                {card.description}
              </motion.p>
            )}
          </AnimatePresence>
          <span className="card-title-mobile">{card.title}</span>
        </div>
      </motion.a>
    );
  };

  return (
    <div className="bento-mobile" aria-label="Portfolio projects grid">
      {renderCard(
        'ai',
        <img src={aiAgentIcon} alt="" aria-hidden="true" className="card-art-mobile art-ai" />
      )}
      {renderCard(
        'code',
        <img src={codeBlockIcon} alt="" aria-hidden="true" className="card-art-mobile art-code" />,
        true
      )}
      {renderCard(
        'mobile',
        <img
          src={mobilePhoneIcon}
          alt=""
          aria-hidden="true"
          className="card-art-mobile art-mobile"
        />,
        true
      )}
      {renderCard(
        'brand',
        <img
          src={brandMonitorIcon}
          alt=""
          aria-hidden="true"
          className="card-art-mobile art-brand"
        />
      )}
      {renderCard(
        'resume',
        <img
          src={resumeDocIcon}
          alt=""
          aria-hidden="true"
          className="card-art-mobile art-resume"
        />
      )}
      {renderCard('intern', <InternSpheres active={active === 'intern'} compact />)}
    </div>
  );
}
