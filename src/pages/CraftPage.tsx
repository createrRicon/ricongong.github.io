import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import codeBlockIcon from '../assets/icons/code-block.svg';
import aiAgentIcon from '../assets/icons/ai-agent.svg';
import mobilePhoneIcon from '../assets/icons/mobile-phone.svg';
import portraitImg from '../assets/resume/portrait.png';
import { EffectLayer, type EffectSettings } from '../components/AsciiDitherEffect';
import '../craft.css';

/* ============================================================================
   01. Vertical Flip (Figma 40000020:4044 exact X-axis flip + 9px thickness)
   ============================================================================ */
function VerticalFlipSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const isFlipped = hovered || pinned;

  const targetAngle = useMotionValue(0);
  const rotateX = useSpring(targetAngle, { stiffness: 175, damping: 14, mass: 1.05 });

  useEffect(() => {
    targetAngle.set(isFlipped ? -180 : 0);
  }, [isFlipped, targetAngle]);

  const frontShadow = useTransform(rotateX, (deg) => {
    const tilt = Math.min(1, Math.abs(Math.sin((deg * Math.PI) / 180)) * 1.45);
    return `0 ${(tilt * 15).toFixed(1)}px ${(tilt * 20).toFixed(1)}px -3px rgba(0,0,125,${(
      tilt * 0.28
    ).toFixed(3)}), 0 ${(tilt * 9).toFixed(2)}px 0 0 #05053f`;
  });

  const backShadow = useTransform(rotateX, (deg) => {
    const tilt = Math.min(1, Math.abs(Math.sin((deg * Math.PI) / 180)) * 1.45);
    return `0 ${(tilt * 15).toFixed(1)}px ${(tilt * 20).toFixed(1)}px -3px rgba(97,36,15,${(
      tilt * 0.28
    ).toFixed(3)}), 0 ${(tilt * 9).toFixed(2)}px 0 0 #b03811`;
  });

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-vflip-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setPinned((v) => !v)}
      aria-pressed={isFlipped}
      aria-label="Vertical 3D Flip Specimen"
    >
      <motion.div
        className="craft-flip-inner"
        style={{ rotateX: prefersReduced ? 0 : rotateX }}
      >
        <motion.div
          className="craft-face craft-face-navy"
          style={{
            boxShadow: prefersReduced ? undefined : frontShadow,
            opacity: prefersReduced && isFlipped ? 0 : 1,
          }}
        >
          <div
            className="craft-inset-light"
            style={{ boxShadow: 'inset 0 1.2px 1.2px 0 rgba(151,195,244,0.22)' }}
          />
          <div className="craft-face-copy">
            <span className="craft-face-kicker">Side A · Hover / Click</span>
            <span className="craft-face-title">Case 2</span>
          </div>
        </motion.div>

        <motion.div
          className="craft-face craft-face-orange"
          style={{
            boxShadow: prefersReduced ? undefined : backShadow,
            transform: prefersReduced ? 'none' : 'rotateX(180deg)',
            opacity: prefersReduced ? (isFlipped ? 1 : 0) : 1,
          }}
        >
          <div
            className="craft-inset-light"
            style={{ boxShadow: 'inset 0 1.2px 1.2px 0 rgba(255,235,189,0.58)' }}
          />
          <img src={codeBlockIcon} alt="" aria-hidden="true" className="craft-vflip-art" />
          <div className="craft-face-copy">
            <span className="craft-face-kicker">Side B · Revealed</span>
            <span className="craft-face-title">Code Block</span>
          </div>
        </motion.div>
      </motion.div>
    </button>
  );
}

/* ============================================================================
   02. Horizontal Flip + Live Specular Glare (Y-axis 180° + pointer tilt)
   ============================================================================ */
function HorizontalFlipSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 50 });
  const isFlipped = hovered || pinned;

  const targetY = useMotionValue(0);
  const targetTiltX = useMotionValue(0);
  const rotateY = useSpring(targetY, { stiffness: 165, damping: 16, mass: 1 });
  const rotateX = useSpring(targetTiltX, { stiffness: 220, damping: 24 });

  useEffect(() => {
    targetY.set(isFlipped ? 180 : 0);
    if (!isFlipped) targetTiltX.set(0);
  }, [isFlipped, targetY, targetTiltX]);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setGlare({ x: px * 100, y: py * 100 });
    if (!prefersReduced) {
      targetTiltX.set((0.5 - py) * 14);
      targetY.set(180 + (px - 0.5) * 16);
    }
  };

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-hflip-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovered(false);
        targetTiltX.set(0);
      }}
      onClick={() => setPinned((v) => !v)}
      aria-pressed={isFlipped}
      aria-label="Horizontal 3D Flip Specimen"
    >
      <motion.div
        className="craft-flip-inner"
        style={{
          rotateY: prefersReduced ? 0 : rotateY,
          rotateX: prefersReduced ? 0 : rotateX,
        }}
      >
        <div
          className="craft-face craft-hflip-front"
          style={{ opacity: prefersReduced && isFlipped ? 0 : 1 }}
        >
          <div className="craft-hflip-grid" aria-hidden="true" />
          <div className="craft-face-copy">
            <span className="craft-face-kicker">Track 01 · Blueprint</span>
            <span className="craft-face-title">AI Agent</span>
          </div>
        </div>

        <div
          className="craft-face craft-hflip-back"
          style={{
            transform: prefersReduced ? 'none' : 'rotateY(180deg)',
            opacity: prefersReduced ? (isFlipped ? 1 : 0) : 1,
          }}
        >
          <div
            className="craft-glare"
            style={{
              opacity: hovered ? 0.65 : 0,
              background: `radial-gradient(circle 190px at ${100 - glare.x}% ${glare.y}%, rgba(255,255,255,0.75), transparent 70%)`,
            }}
          />
          <img src={aiAgentIcon} alt="" aria-hidden="true" className="craft-hflip-art" />
          <div className="craft-face-copy">
            <span className="craft-face-kicker">Side B · Specular Foil</span>
            <span className="craft-face-title">AI Agent</span>
          </div>
        </div>
      </motion.div>
    </button>
  );
}

/* ============================================================================
   03. Z-Depth Parallax Stack (Multi-layer translateZ separation on hover)
   ============================================================================ */
function ZDepthStackSpecimen() {
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(rawY, { stiffness: 200, damping: 22 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 24);
    rawY.set(px * 26);
  };

  const reset = () => {
    setActive(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-zstack-wrap"
      onMouseEnter={() => setActive(true)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={() => setActive((v) => !v)}
      aria-pressed={active}
      aria-label="Z-Depth Parallax Stack Specimen"
    >
      <motion.div
        className="craft-zstack-stage"
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
        }}
      >
        <div className="craft-z-layer craft-z-base" />

        <motion.div
          className="craft-z-layer craft-z-mid"
          animate={{
            z: active && !prefersReduced ? 36 : 0,
            boxShadow: active
              ? '0 20px 34px rgba(0, 0, 0, 0.42)'
              : '0 4px 10px rgba(0, 0, 0, 0.15)',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        >
          <img src={mobilePhoneIcon} alt="" aria-hidden="true" className="craft-z-mid-art" />
        </motion.div>

        <motion.div
          className="craft-z-layer craft-z-top"
          animate={{ z: active && !prefersReduced ? 74 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        >
          <span className="craft-z-pill">Z-AXIS · 3 LAYERS</span>
          <div className="craft-z-copy">
            <span className="craft-face-kicker">Track 03 · Spatial</span>
            <span className="craft-face-title">Mobile</span>
          </div>
        </motion.div>
      </motion.div>
    </button>
  );
}

/* ============================================================================
   04. Left-to-Right Gradient Wipe into ASCII Shader Card (no control panel)
   ============================================================================ */
const ASCII_WIPE_SETTINGS: EffectSettings = {
  filter: 'ascii',
  mask: 88,
  palette: 'blue',
  inkTone: 'shadows',
  strength: 100,
  size: 28,
  spacing: 0,
};

function AsciiWipeCardSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const active = hovered || pinned;

  const target = useMotionValue(0);
  const progress = useSpring(target, { stiffness: 120, damping: 20, mass: 0.9 });

  useEffect(() => {
    target.set(active ? 1 : 0);
  }, [active, target]);

  // Feathered left-to-right wipe mask: -24% -> 102%
  const maskImage = useTransform(progress, (p) => {
    const lead = -24 + p * 126;
    const tail = lead + 24;
    return `linear-gradient(90deg, #000 ${lead.toFixed(1)}%, transparent ${tail.toFixed(1)}%)`;
  });

  // Subtle traveling scanline right along the wipe frontier
  const scanLeft = useTransform(progress, (p) => `${(-12 + p * 124).toFixed(1)}%`);
  const scanOpacity = useTransform(progress, (p) => {
    const edge = Math.sin(Math.max(0, Math.min(1, p)) * Math.PI);
    return Number((edge * 0.9).toFixed(3));
  });

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-wipe-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setPinned((v) => !v)}
      aria-pressed={active}
      aria-label="Left-to-right ASCII Shader Wipe Card"
    >
      {/* Base Original Image */}
      <img
        src={portraitImg}
        alt="Ricon portrait"
        className="craft-wipe-base"
      />
      <div className="craft-wipe-scrim" aria-hidden="true" />

      {/* ASCII Effect Layer revealed via feathered L->R gradient mask */}
      <motion.div
        className="craft-wipe-reveal"
        style={
          prefersReduced
            ? { opacity: active ? 1 : 0, transition: 'opacity 0.25s ease' }
            : {
                WebkitMaskImage: maskImage,
                maskImage,
              }
        }
      >
        <EffectLayer
          src={portraitImg}
          alt=""
          settings={ASCII_WIPE_SETTINGS}
          theme="dark"
          className="craft-wipe-fx"
        />
      </motion.div>

      {/* Traveling blue scanline accent along wipe edge */}
      {!prefersReduced && (
        <motion.div
          className="craft-wipe-scanline"
          style={{ left: scanLeft, opacity: scanOpacity }}
          aria-hidden="true"
        />
      )}

      <div className="craft-face-copy">
        <span className="craft-face-kicker">
          {active ? 'ASCII Shader · Active' : 'Hover · Left → Right Wipe'}
        </span>
        <span className="craft-face-title">ASCII Wipe</span>
      </div>
    </button>
  );
}

/* ============================================================================
   Main /craft Page
   ============================================================================ */
export function CraftPage() {
  return (
    <div className="craft-page">
      <div className="craft-inner">
        <nav className="craft-nav" aria-label="Craft navigation">
          <Link to="/" className="craft-back">
            ← Ricon Portfolio
          </Link>
          <span className="craft-nav-tag">Craft · 04 Experiments</span>
        </nav>

        <header className="craft-hero">
          <h1 className="craft-title">Interaction Craft</h1>
          <p className="craft-subtitle">
            独立于作品集主线的动效与材质实验宫格——垂直翻转、水平镜面翻面、Z 轴多层景深与左至右 ASCII 渐变扫屏。
          </p>
        </header>

        <main className="craft-grid">
          <section className="craft-cell">
            <div className="craft-stage">
              <VerticalFlipSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">01</span>
                <span className="craft-name">Vertical Flip</span>
              </div>
              <span className="craft-spec">rotateX · 9px edge · spring</span>
            </div>
          </section>

          <section className="craft-cell">
            <div className="craft-stage">
              <HorizontalFlipSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">02</span>
                <span className="craft-name">Horizontal Foil Flip</span>
              </div>
              <span className="craft-spec">rotateY · pointer glare</span>
            </div>
          </section>

          <section className="craft-cell">
            <div className="craft-stage">
              <ZDepthStackSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">03</span>
                <span className="craft-name">Z-Depth Stack</span>
              </div>
              <span className="craft-spec">translateZ · 3-layer parallax</span>
            </div>
          </section>

          <section className="craft-cell">
            <div className="craft-stage">
              <AsciiWipeCardSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">04</span>
                <span className="craft-name">ASCII Shader Wipe</span>
              </div>
              <span className="craft-spec">L → R gradient mask · ASCII</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
