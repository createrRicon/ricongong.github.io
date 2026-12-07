import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import codeBlockIcon from '../assets/icons/code-block.svg';
import aiAgentIcon from '../assets/icons/ai-agent.svg';
import mobilePhoneIcon from '../assets/icons/mobile-phone.svg';
import brandMonitorIcon from '../assets/icons/brand-monitor.svg';
import resumeDocIcon from '../assets/icons/resume-doc.svg';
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
   03. Z-Depth Recess (Inward sunken shadow-box cavity, opposite of floating)
   ============================================================================ */
function ZDepthRecessSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const active = hovered || pinned;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 190, damping: 24 });
  const py = useSpring(rawY, { stiffness: 190, damping: 24 });

  // Window-box parallax: deeper layers shift opposite to viewing angle as if peering into a cavity
  const floorX = useTransform(px, (v) => v * -26);
  const floorY = useTransform(py, (v) => v * -20);
  const midX = useTransform(px, (v) => v * -14);
  const midY = useTransform(py, (v) => v * -11);
  const tiltX = useTransform(py, (v) => v * 9);
  const tiltY = useTransform(px, (v) => v * -11);

  // Dynamic inner wall cast shadow shifts with cursor to reinforce recessed cavity depth
  const cavityShadow = useTransform([px, py], ([x, y]: number[]) => {
    const sx = (-x * 16).toFixed(1);
    const sy = (10 - y * 14).toFixed(1);
    return `inset ${sx}px ${sy}px 30px rgba(0, 0, 0, 0.88), inset 0 2px 6px rgba(0, 0, 0, 0.72), inset 0 -1px 0 rgba(255, 255, 255, 0.14)`;
  });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-recess-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={() => setPinned((v) => !v)}
      aria-pressed={active}
      aria-label="Inward Recessed 3D Depth Specimen"
    >
      <motion.div
        className="craft-recess-shell"
        animate={{
          scale: active && !prefersReduced ? 0.985 : 1,
        }}
        style={{
          rotateX: prefersReduced ? 0 : tiltX,
          rotateY: prefersReduced ? 0 : tiltY,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      >
        {/* Deepest Sunken Floor (z < 0): dark navy perspective grid */}
        <motion.div
          className="craft-recess-floor"
          animate={{
            scale: active && !prefersReduced ? 0.9 : 1,
          }}
          style={{
            x: prefersReduced ? 0 : floorX,
            y: prefersReduced ? 0 : floorY,
          }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        >
          <div className="craft-recess-grid" aria-hidden="true" />
          <div className="craft-recess-glow" aria-hidden="true" />
        </motion.div>

        {/* Mid-Depth Sunken Layer: Mobile icon recessed inside the cavity */}
        <motion.div
          className="craft-recess-mid"
          animate={{
            scale: active && !prefersReduced ? 0.93 : 1,
          }}
          style={{
            x: prefersReduced ? 0 : midX,
            y: prefersReduced ? 0 : midY,
          }}
          transition={{ type: 'spring', stiffness: 230, damping: 24 }}
        >
          <img
            src={mobilePhoneIcon}
            alt=""
            aria-hidden="true"
            className="craft-recess-art"
          />
          <div className="craft-recess-copy">
            <span className="craft-face-kicker">
              {active ? 'Sunken Cavity · -48px Z' : 'Hover · Recessed Depth'}
            </span>
            <span className="craft-face-title">Mobile</span>
          </div>
        </motion.div>

        {/* Top Cutout Aperture Bezel: casts deep inner shadow over sunken layers */}
        <motion.div
          className="craft-recess-bezel"
          style={{
            boxShadow: prefersReduced
              ? 'inset 0 12px 28px rgba(0, 0, 0, 0.86), inset 0 -1px 0 rgba(255, 255, 255, 0.14)'
              : cavityShadow,
          }}
          animate={{
            opacity: active ? 1 : 0.72,
          }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
        />
      </motion.div>
    </button>
  );
}

/* ============================================================================
   04. Dynamic Animated ASCII Shader Wipe over Brand Icon Card (L -> R on hover)
   ============================================================================ */
const LIVE_ASCII_CHARS = '  .,:;-=+xX08S#&@';

function AsciiWipeCardSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const active = hovered || pinned;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, inside: false });
  const activeRef = useRef(active);
  activeRef.current = active;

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

  const scanLeft = useTransform(progress, (p) => `${(-12 + p * 124).toFixed(1)}%`);
  const scanOpacity = useTransform(progress, (p) => {
    const edge = Math.sin(Math.max(0, Math.min(1, p)) * Math.PI);
    return Number((edge * 0.92).toFixed(3));
  });

  // Live 60fps animated ASCII matrix sampled from the Brand gradient + monitor icon silhouette
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 400;
    const H = 214;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    // Pre-sample the Brand icon + gradient into an offscreen buffer
    const sampW = 100;
    const sampH = 54;
    const off = document.createElement('canvas');
    off.width = sampW;
    off.height = sampH;
    const octx = off.getContext('2d', { willReadFrequently: true });
    let iconPixels: Uint8ClampedArray | null = null;

    const iconImg = new Image();
    iconImg.src = brandMonitorIcon;
    const buildSample = () => {
      if (!octx) return;
      const g = octx.createLinearGradient(0, 0, sampW, sampH * 0.15);
      g.addColorStop(0, '#0c5c3e');
      g.addColorStop(1, '#228b3b');
      octx.fillStyle = g;
      octx.fillRect(0, 0, sampW, sampH);
      if (iconImg.complete && iconImg.naturalWidth > 0) {
        // Match .craft-wipe-icon placement (width: 146px, right: 20px, top: 14px in 400x214)
        const scaleX = sampW / W;
        const scaleY = sampH / H;
        const iw = 146 * scaleX;
        const ih = (146 * (iconImg.naturalHeight / iconImg.naturalWidth)) * scaleY;
        const ix = (W - 20 - 146) * scaleX;
        const iy = 14 * scaleY;
        octx.drawImage(iconImg, ix, iy, iw, ih);
      }
      iconPixels = octx.getImageData(0, 0, sampW, sampH).data;
    };

    iconImg.onload = buildSample;
    buildSample();

    const cols = 42;
    const rows = 20;
    const cellW = W / cols;
    const cellH = H / rows;

    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = prefersReduced ? 0 : (now - start) / 1000;
      const pVal = progress.get();

      if (pVal > 0.005 || activeRef.current) {
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Deep emerald-obsidian base with vertical veil
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, '#071b16');
        bg.addColorStop(0.55, '#0b2b20');
        bg.addColorStop(1, '#103b25');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const ptr = pointerRef.current;

        for (let r = 0; r < rows; r++) {
          const ny = (r + 0.5) / rows;
          const sy = Math.min(sampH - 1, Math.floor(ny * sampH));
          for (let c = 0; c < cols; c++) {
            const nx = (c + 0.5) / cols;
            const sx = Math.min(sampW - 1, Math.floor(nx * sampW));

            let baseLum = 0.25;
            if (iconPixels) {
              const idx = (sy * sampW + sx) * 4;
              baseLum =
                (0.299 * iconPixels[idx] +
                  0.587 * iconPixels[idx + 1] +
                  0.114 * iconPixels[idx + 2]) /
                255;
            }

            // Dynamic flowing wave + subtle shimmer across the grid
            const wave =
              Math.sin(c * 0.28 - t * 3.1 + Math.cos(r * 0.35 + t * 1.4)) * 0.16 +
              Math.cos((c - r) * 0.22 + t * 2.3) * 0.1;

            // Cursor energy boost
            let pointerBoost = 0;
            if (ptr.inside) {
              const dx = nx - ptr.x;
              const dy = (ny - ptr.y) * (H / W);
              const dist = Math.hypot(dx, dy);
              pointerBoost = Math.exp(-dist * 5.2) * 0.38;
            }

            const tone = Math.max(0, Math.min(1, baseLum * 1.15 - 0.12 + wave + pointerBoost));
            if (tone <= 0.06) continue;

            const charIdx = Math.min(
              LIVE_ASCII_CHARS.length - 1,
              Math.round(tone * (LIVE_ASCII_CHARS.length - 1))
            );
            const ch = LIVE_ASCII_CHARS[charIdx];
            if (!ch || ch === ' ') continue;

            // Emerald -> bright mint-lime highlights on high tone & icon edges
            const cr = Math.round(32 + tone * 145);
            const cg = Math.round(165 + tone * 90);
            const cb = Math.round(118 + tone * 85);
            const alpha = Math.min(0.95, 0.2 + tone * 0.78);

            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(2)})`;
            ctx.fillText(ch, (c + 0.5) * cellW, (r + 0.5) * cellH);
          }
        }

        ctx.restore();
      }

      if (!prefersReduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced, progress]);

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = (e.clientX - rect.left) / rect.width;
    pointerRef.current.y = (e.clientY - rect.top) / rect.height;
    pointerRef.current.inside = true;
  };

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-wipe-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovered(false);
        pointerRef.current.inside = false;
      }}
      onClick={() => setPinned((v) => !v)}
      aria-pressed={active}
      aria-label="Dynamic ASCII Shader Wipe Card"
    >
      {/* Resting Card: Brand emerald gradient + monitor icon (matches Cells 01-03) */}
      <div className="craft-wipe-brand-base">
        <span className="craft-brand-blob" aria-hidden="true" />
        <img
          src={brandMonitorIcon}
          alt=""
          aria-hidden="true"
          className="craft-wipe-icon"
        />
      </div>

      {/* Live animated ASCII layer revealed via feathered L -> R gradient mask */}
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
        <canvas ref={canvasRef} className="craft-wipe-canvas" aria-hidden="true" />
      </motion.div>

      {/* Traveling emerald-mint scanline along wipe edge */}
      {!prefersReduced && (
        <motion.div
          className="craft-wipe-scanline"
          style={{ left: scanLeft, opacity: scanOpacity }}
          aria-hidden="true"
        />
      )}

      <div className="craft-face-copy">
        <span className="craft-face-kicker">
          {active ? 'Live ASCII · Rippling' : 'Hover · Left → Right Wipe'}
        </span>
        <span className="craft-face-title">Brand</span>
      </div>
    </button>
  );
}

/* ============================================================================
   05. Shatter & Reassemble Card (12-shard airtight triangulation + magnetic snap)
   ============================================================================ */
interface ShardDef {
  id: number;
  clip: string;
  tx: number;
  ty: number;
  rz: number;
  rx: number;
  ry: number;
  delay: number;
}

const SHARDS: ShardDef[] = [
  { id: 1, clip: 'polygon(0% 0%, 48% 0%, 30% 34%)', tx: -28, ty: -24, rz: -11, rx: 14, ry: -12, delay: 0.01 },
  { id: 2, clip: 'polygon(48% 0%, 100% 0%, 66% 30%)', tx: 26, ty: -26, rz: 10, rx: 16, ry: 12, delay: 0.03 },
  { id: 3, clip: 'polygon(48% 0%, 66% 30%, 30% 34%)', tx: -2, ty: -20, rz: 6, rx: 18, ry: -6, delay: 0.0 },
  { id: 4, clip: 'polygon(0% 0%, 30% 34%, 0% 56%)', tx: -36, ty: -6, rz: -14, rx: -8, ry: -18, delay: 0.04 },
  { id: 5, clip: 'polygon(100% 0%, 100% 46%, 66% 30%)', tx: 36, ty: -8, rz: 13, rx: -10, ry: 18, delay: 0.02 },
  { id: 6, clip: 'polygon(30% 34%, 66% 30%, 52% 68%)', tx: 4, ty: -4, rz: -7, rx: 12, ry: 10, delay: 0.0 },
  { id: 7, clip: 'polygon(0% 56%, 30% 34%, 52% 68%)', tx: -26, ty: 10, rz: 9, rx: -14, ry: -12, delay: 0.03 },
  { id: 8, clip: 'polygon(66% 30%, 100% 46%, 52% 68%)', tx: 28, ty: 8, rz: -10, rx: -12, ry: 14, delay: 0.02 },
  { id: 9, clip: 'polygon(0% 56%, 52% 68%, 0% 100%)', tx: -32, ty: 24, rz: -12, rx: -16, ry: -14, delay: 0.05 },
  { id: 10, clip: 'polygon(0% 100%, 52% 68%, 54% 100%)', tx: -10, ty: 30, rz: 8, rx: -18, ry: -4, delay: 0.03 },
  { id: 11, clip: 'polygon(52% 68%, 100% 46%, 100% 100%)', tx: 34, ty: 22, rz: 12, rx: -14, ry: 16, delay: 0.04 },
  { id: 12, clip: 'polygon(52% 68%, 100% 100%, 54% 100%)', tx: 14, ty: 28, rz: -9, rx: -18, ry: 8, delay: 0.02 },
];

function ShatterCardSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pulseShatter, setPulseShatter] = useState(false);
  const timerRef = useRef<number | null>(null);
  const shattered = hovered || pulseShatter;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerPulse = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPulseShatter(true);
    timerRef.current = window.setTimeout(() => {
      setPulseShatter(false);
    }, 520);
  };

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-shatter-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={triggerPulse}
      aria-pressed={shattered}
      aria-label="Shatter and Reassemble Card"
    >
      {/* Underlying fracture glow revealed when shards separate */}
      <motion.div
        className="craft-shatter-core"
        animate={{
          opacity: shattered ? 1 : 0,
          scale: shattered ? 1 : 0.86,
        }}
        transition={{ duration: 0.25 }}
        aria-hidden="true"
      >
        <span className="craft-shatter-core-label">REASSEMBLE ON RELEASE</span>
      </motion.div>

      {/* Seamless intact surface at rest to prevent 0.5px clip-path hairline seams */}
      <motion.div
        className="craft-shard-surface craft-shatter-intact"
        animate={{ opacity: shattered ? 0 : 1 }}
        transition={{ duration: shattered ? 0.04 : 0.16, delay: shattered ? 0 : 0.22 }}
        aria-hidden="true"
      >
        <img src={resumeDocIcon} alt="" className="craft-shatter-icon" />
        <div className="craft-face-copy">
          <span className="craft-face-kicker">Hover · Shatter / Snap</span>
          <span className="craft-face-title">Résumé</span>
        </div>
      </motion.div>

      {/* 12 airtight polygonal shards */}
      {SHARDS.map((shard) => (
        <motion.div
          key={shard.id}
          className={`craft-shard ${shattered ? 'is-shattered' : ''}`}
          style={{ clipPath: shard.clip }}
          animate={
            shattered && !prefersReduced
              ? {
                  x: shard.tx,
                  y: shard.ty,
                  rotateZ: shard.rz,
                  rotateX: shard.rx,
                  rotateY: shard.ry,
                  scale: 0.94,
                }
              : {
                  x: 0,
                  y: 0,
                  rotateZ: 0,
                  rotateX: 0,
                  rotateY: 0,
                  scale: 1,
                }
          }
          transition={
            shattered
              ? {
                  type: 'spring',
                  stiffness: 220,
                  damping: 18,
                  mass: 0.85,
                  delay: shard.delay,
                }
              : {
                  type: 'spring',
                  stiffness: 320,
                  damping: 24,
                  mass: 0.9,
                  delay: (0.05 - shard.delay) * 0.6,
                }
          }
        >
          <div className="craft-shard-surface">
            <img
              src={resumeDocIcon}
              alt=""
              aria-hidden="true"
              className="craft-shatter-icon"
            />
            <div className="craft-face-copy">
              <span className="craft-face-kicker">Hover · Shatter / Snap</span>
              <span className="craft-face-title">Résumé</span>
            </div>
          </div>
        </motion.div>
      ))}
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
          <span className="craft-nav-tag">Craft · 05 Experiments</span>
        </nav>

        <header className="craft-hero">
          <h1 className="craft-title">Interaction Craft</h1>
          <p className="craft-subtitle">
            独立于作品集主线的动效与材质实验宫格——垂直翻转、水平镜面翻面、凹陷景深视窗、动态 ASCII 扫屏与碎片重组。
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
              <ZDepthRecessSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">03</span>
                <span className="craft-name">Z-Depth Recess</span>
              </div>
              <span className="craft-spec">inward cavity · inset shadow · parallax</span>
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
              <span className="craft-spec">L → R gradient mask · live ASCII</span>
            </div>
          </section>

          <section className="craft-cell craft-cell-wide">
            <div className="craft-stage">
              <ShatterCardSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">05</span>
                <span className="craft-name">Shatter &amp; Reassemble</span>
              </div>
              <span className="craft-spec">12-shard polygon burst · magnetic snap</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
