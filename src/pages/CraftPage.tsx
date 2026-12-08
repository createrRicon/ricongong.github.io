import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import codeBlockIcon from '../assets/icons/code-block.svg';
import aiAgentIcon from '../assets/icons/ai-agent.svg';
import mobilePhoneIcon from '../assets/icons/mobile-phone.svg';
import brandMonitorIcon from '../assets/icons/brand-monitor.svg';
import resumeDocIcon from '../assets/icons/resume-doc.svg';
import bannerBookIcon from '../assets/icons/banner-book.svg';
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
   05. Cinema Shatter & Reassemble Card
   - 28 irregular Voronoi shards with 3D thickness
   - Radial fracture wave from center (44%, 48%) outward
   - Main shards drop right onto the card's bottom baseline, triggering secondary
     impact splinters along the bottom edge, resting briefly then dissolving
   - 4 small upper/side shards cling briefly then drop late
   - 4 tiny corner/edge slivers stay clinging to the frame while hovered
   - Leave: all shards magnetically fly back and snap shut
   ============================================================================ */
type ShardBehavior = 'main' | 'delayed' | 'edge';

interface VoronoiShard {
  id: number;
  clip: string;
  cx: number;
  cy: number;
  behavior: ShardBehavior;
  tx: number;
  floorY: number;
  bounce: number;
  rz: number;
  rx: number;
  ry: number;
  delay: number;
}

interface MicroChip {
  id: number;
  leftPct: number;
  size: number;
  clip: string;
  dx: number;
  popY: number;
  rz: number;
  delay: number;
}

function buildCinemaShards(): { shards: VoronoiShard[]; chips: MicroChip[] } {
  // 28 asymmetric seeds: denser near impact (44, 48), plus tiny corner/edge seeds
  const seeds: Array<[number, number]> = [
    // Tiny corner / rim seeds (candidates to cling to edges)
    [4, 8],
    [96, 9],
    [5, 92],
    [95, 91],
    // Outer ring
    [22, 8],
    [46, 7],
    [72, 10],
    [92, 34],
    [93, 66],
    [74, 91],
    [49, 93],
    [24, 90],
    [8, 66],
    [7, 34],
    // Mid ring
    [24, 28],
    [42, 24],
    [62, 26],
    [78, 32],
    [77, 56],
    [64, 74],
    [44, 75],
    [25, 70],
    [20, 49],
    // Dense impact core around (44, 48)
    [36, 44],
    [48, 43],
    [58, 47],
    [43, 56],
    [54, 59],
  ];

  const clipPolygon = (
    poly: Array<[number, number]>,
    ax: number,
    ay: number,
    bx: number,
    by: number
  ) => {
    const mx = (ax + bx) / 2;
    const my = (ay + by) / 2;
    const nx = bx - ax;
    const ny = by - ay;
    const inside = (p: [number, number]) => (p[0] - mx) * nx + (p[1] - my) * ny <= 0;
    const intersect = (p1: [number, number], p2: [number, number]): [number, number] => {
      const d1 = (p1[0] - mx) * nx + (p1[1] - my) * ny;
      const d2 = (p2[0] - mx) * nx + (p2[1] - my) * ny;
      const t = d1 / (d1 - d2);
      return [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
    };

    const out: Array<[number, number]> = [];
    for (let i = 0; i < poly.length; i++) {
      const cur = poly[i];
      const prev = poly[(i + poly.length - 1) % poly.length];
      const curIn = inside(cur);
      const prevIn = inside(prev);
      if (curIn) {
        if (!prevIn) out.push(intersect(prev, cur));
        out.push(cur);
      } else if (prevIn) {
        out.push(intersect(prev, cur));
      }
    }
    return out;
  };

  const CARD_H = 214;
  // All corner shards now drop cleanly (no clinging rim remnants)
  const edgeIds = new Set<number>();
  // 4 small upper/side shards that hang for a beat before dropping late
  const delayedIds = new Set([4, 6, 7, 13]);

  const shards: VoronoiShard[] = seeds.map(([sx, sy], idx) => {
    let poly: Array<[number, number]> = [
      [0, 0],
      [100, 0],
      [100, 100],
      [0, 100],
    ];
    for (let j = 0; j < seeds.length; j++) {
      if (j === idx) continue;
      poly = clipPolygon(poly, sx, sy, seeds[j][0], seeds[j][1]);
    }

    let cx = 0;
    let cy = 0;
    for (const [x, y] of poly) {
      cx += x;
      cy += y;
    }
    cx /= Math.max(1, poly.length);
    cy /= Math.max(1, poly.length);

    const h1 = Math.sin(idx * 17.13 + 3.17) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const h2 = Math.sin(idx * 63.71 + 1.91) * 19341.231;
    const r2 = h2 - Math.floor(h2);

    const distFromImpact = Math.hypot(cx - 44, cy - 48) / 68; // 0 (center) -> ~1 (outer)
    const behavior: ShardBehavior = edgeIds.has(idx)
      ? 'edge'
      : delayedIds.has(idx)
        ? 'delayed'
        : 'main';

    const tx = Math.round((cx - 44) * 0.65 + (r1 - 0.5) * 28);
    // Drop right onto the card's bottom baseline (y = CARD_H = 214px)
    const cyPx = (cy / 100) * CARD_H;
    const floorY = Math.max(12, Math.round(CARD_H - cyPx + 4 - r2 * 10));
    const bounce = Math.round(8 + r1 * 12);

    // Radial fracture propagation: center cracks first (0ms), ripples outward (~145ms)
    const delay =
      behavior === 'delayed'
        ? Number((0.46 + r1 * 0.24).toFixed(3))
        : Number((distFromImpact * 0.145 + r2 * 0.018).toFixed(3));

    const clip = `polygon(${poly
      .map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`)
      .join(', ')})`;

    return {
      id: idx + 1,
      clip,
      cx,
      cy,
      behavior,
      tx,
      floorY,
      bounce,
      rz: Math.round((r1 - 0.5) * 120),
      rx: Math.round(30 + r2 * 45),
      ry: Math.round((r2 - 0.5) * 75),
      delay,
    };
  });

  // 16 secondary micro-splinters bursting along the card's bottom baseline on impact
  const chipShapes = [
    'polygon(10% 0%, 100% 25%, 75% 100%, 0% 80%)',
    'polygon(50% 0%, 100% 70%, 15% 100%)',
    'polygon(0% 20%, 85% 0%, 100% 85%, 25% 100%)',
    'polygon(20% 0%, 100% 40%, 60% 100%, 0% 60%)',
  ];

  const chips: MicroChip[] = Array.from({ length: 16 }, (_, i) => {
    const h1 = Math.sin(i * 29.31 + 2.4) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const h2 = Math.sin(i * 81.17 + 0.8) * 19341.231;
    const r2 = h2 - Math.floor(h2);
    return {
      id: i + 1,
      leftPct: 10 + (i / 15) * 80 + (r1 - 0.5) * 4,
      size: Math.round(7 + r2 * 8),
      clip: chipShapes[i % chipShapes.length],
      dx: Math.round((r1 - 0.5) * 78),
      popY: -Math.round(16 + r2 * 28),
      rz: Math.round((r1 - 0.5) * 260),
      delay: Number((0.36 + r2 * 0.14).toFixed(3)),
    };
  });

  return { shards, chips };
}

const { shards: VORONOI_SHARDS, chips: IMPACT_CHIPS } = buildCinemaShards();

function ShatterCardSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const shattered = hovered || pinned;

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-shatter-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setPinned((v) => !v)}
      aria-pressed={shattered}
      aria-label="Gravity Shatter and Reassemble Card"
    >
      {/* Revealed Content Underneath (vivid Résumé card) */}
      <motion.div
        className="craft-shatter-revealed"
        animate={{
          scale: shattered ? 1 : 0.96,
          filter: shattered ? 'brightness(1)' : 'brightness(0.75)',
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <img
          src={resumeDocIcon}
          alt=""
          aria-hidden="true"
          className="craft-shatter-icon"
        />
        <div className="craft-face-copy">
          <span className="craft-face-kicker">Side B · Revealed</span>
          <span className="craft-face-title">Résumé</span>
        </div>
      </motion.div>

      {/* Seamless solid deep-navy cover at rest */}
      <motion.div
        className="craft-shard-cover craft-shatter-intact"
        animate={{ opacity: shattered ? 0 : 1 }}
        transition={{ duration: shattered ? 0.03 : 0.14, delay: shattered ? 0 : 0.36 }}
        aria-hidden="true"
      >
        <div className="craft-face-copy">
          <span className="craft-face-kicker">Hover · Radial Shatter</span>
          <span className="craft-face-title">Case 5</span>
        </div>
      </motion.div>

      {/* 28 irregular Voronoi 3D shards (main radial, delayed hanging, & clinging edge slivers) */}
      {VORONOI_SHARDS.map((shard) => {
        const isEdge = shard.behavior === 'edge';
        const isDelayed = shard.behavior === 'delayed';

        const activeAnimate =
          !shattered || prefersReduced
            ? {
                x: 0,
                y: 0,
                rotateZ: 0,
                rotateX: 0,
                rotateY: 0,
                scale: 1,
                opacity: prefersReduced && shattered ? 0 : 1,
              }
            : isEdge
              ? {
                  // Tiny corner slivers crack slightly and stay clinging to the card corners
                  x: shard.cx < 50 ? -2 : 2,
                  y: shard.cy < 50 ? -2 : 2,
                  rotateZ: shard.cx < 50 ? -3 : 3,
                  rotateX: 8,
                  rotateY: shard.cx < 50 ? -8 : 8,
                  scale: 1,
                  opacity: 1,
                }
              : isDelayed
                ? {
                    // Hang cracked for a beat, then lose grip and drop to card bottom baseline
                    x: [0, shard.tx * 0.08, shard.tx * 0.78, shard.tx, shard.tx * 1.04],
                    y: [0, 4, shard.floorY, shard.floorY - shard.bounce * 0.7, shard.floorY],
                    rotateZ: [0, shard.rz * 0.08, shard.rz * 0.85, shard.rz, shard.rz],
                    rotateX: [0, 10, shard.rx, shard.rx * 0.8, shard.rx * 0.85],
                    rotateY: [0, 6, shard.ry, shard.ry * 0.8, shard.ry * 0.85],
                    scale: [1, 1, 0.92, 0.9, 0.86],
                    opacity: [1, 1, 1, 1, 0],
                  }
                : {
                    // Radial center-outward shatter -> hit card bottom -> bounce -> rest -> dissolve
                    x: [0, shard.tx * 0.72, shard.tx, shard.tx * 1.05],
                    y: [0, shard.floorY, shard.floorY - shard.bounce, shard.floorY],
                    rotateZ: [0, shard.rz * 0.82, shard.rz, shard.rz * 1.05],
                    rotateX: [0, shard.rx, shard.rx * 0.75, shard.rx * 0.84],
                    rotateY: [0, shard.ry, shard.ry * 0.8, shard.ry * 0.85],
                    scale: [1, 0.94, 0.91, 0.86],
                    opacity: [1, 1, 1, 0],
                  };

        const activeTransition = !shattered
          ? {
              type: 'spring' as const,
              stiffness: 260,
              damping: 24,
              mass: 0.88,
              delay: isEdge ? 0 : Math.max(0, 0.14 - shard.delay * 0.25),
              opacity: { duration: 0.14, delay: 0.02 },
            }
          : isEdge
            ? {
                type: 'spring' as const,
                stiffness: 320,
                damping: 20,
                delay: 0.12,
              }
            : isDelayed
              ? {
                  duration: 1.65,
                  delay: 0.08,
                  times: [0, 0.34, 0.58, 0.68, 0.76],
                  ease: [0.34, 0, 0.78, 0.42] as [number, number, number, number],
                  opacity: {
                    duration: 1.65,
                    delay: 0.08,
                    times: [0, 0.34, 0.74, 0.9, 1],
                    ease: 'easeOut' as const,
                  },
                }
              : {
                  duration: 1.38,
                  delay: shard.delay,
                  times: [0, 0.32, 0.42, 0.52],
                  ease: [0.34, 0, 0.78, 0.42] as [number, number, number, number],
                  opacity: {
                    duration: 1.38,
                    delay: shard.delay,
                    times: [0, 0.52, 0.84, 1],
                    ease: 'easeOut' as const,
                  },
                };

        return (
          <motion.div
            key={shard.id}
            className={`craft-shard-3d ${shattered ? 'is-shattered' : ''}`}
            style={{
              transformOrigin: `${shard.cx.toFixed(1)}% ${shard.cy.toFixed(1)}%`,
              zIndex: isEdge ? 4 : 3,
            }}
            animate={activeAnimate}
            transition={activeTransition}
          >
            {/* 3D extruded thickness walls (-5.5px, -2.8px) + top face (0px) */}
            <div
              className="craft-shard-slice craft-shard-depth-3"
              style={{ clipPath: shard.clip }}
            />
            <div
              className="craft-shard-slice craft-shard-depth-1"
              style={{ clipPath: shard.clip }}
            />
            <div
              className="craft-shard-slice craft-shard-top"
              style={{ clipPath: shard.clip }}
            >
              <div className="craft-shard-cover">
                <div className="craft-face-copy">
                  <span className="craft-face-kicker">Hover · Radial Shatter</span>
                  <span className="craft-face-title">Case 5</span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Secondary impact micro-splinters popping along the card's bottom baseline */}
      {!prefersReduced &&
        IMPACT_CHIPS.map((chip) => (
          <motion.div
            key={chip.id}
            className="craft-impact-chip"
            style={{
              left: `${chip.leftPct.toFixed(1)}%`,
              width: chip.size,
              height: chip.size,
              clipPath: chip.clip,
            }}
            animate={
              shattered
                ? {
                    x: [0, chip.dx * 0.65, chip.dx, chip.dx * 1.12],
                    y: [0, chip.popY, 6, 8],
                    rotateZ: [0, chip.rz * 0.7, chip.rz, chip.rz],
                    opacity: [0, 1, 1, 0],
                    scale: [0.5, 1.05, 0.9, 0.6],
                  }
                : {
                    x: 0,
                    y: 0,
                    rotateZ: 0,
                    opacity: 0,
                    scale: 0.4,
                  }
            }
            transition={
              shattered
                ? {
                    duration: 0.95,
                    delay: chip.delay,
                    times: [0, 0.24, 0.54, 1],
                    ease: 'easeOut',
                  }
                : { duration: 0.14 }
            }
            aria-hidden="true"
          />
        ))}
    </button>
  );
}

/* ============================================================================
   06. Fine Fabric Over-Under Loom Weave (Artwork-Sliced, Top-Left -> Bottom-Right)
   Pre-renders the real finished Side A (Case 6) and Side B (Intern + Book Icon)
   artwork onto offscreen canvases, then weaves 24 vertical warp & 13 horizontal
   weft ribbons of the REAL artwork over/under each other diagonally from top-left
   to bottom-right at a deliberate, graceful pace.
   ============================================================================ */
function VerticalWeaveSpecimen() {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const woven = hovered || pinned;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const target = useMotionValue(0);
  // Slower, more graceful loom pacing so the top-left -> bottom-right weave reads clearly
  const progress = useSpring(target, { stiffness: 48, damping: 15, mass: 1.15 });

  useEffect(() => {
    target.set(woven ? 1 : 0);
  }, [woven, target]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 400;
    const H = 214;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pw = Math.round(W * dpr);
    const ph = Math.round(H * dpr);
    canvas.width = pw;
    canvas.height = ph;

    // Offscreen finished Side A artwork ("Case 6")
    const offA = document.createElement('canvas');
    offA.width = pw;
    offA.height = ph;
    const ctxA = offA.getContext('2d');
    if (ctxA) {
      ctxA.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctxA.fillStyle = '#00007d';
      ctxA.fillRect(0, 0, W, H);
      ctxA.fillStyle = 'rgba(255, 255, 255, 0.62)';
      ctxA.font = '500 11px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
      ctxA.fillText('HOVER · FABRIC WEAVE', 20, H - 56);
      ctxA.fillStyle = '#ffffff';
      ctxA.font = '400 28px "Krona One", sans-serif';
      ctxA.fillText('Case 6', 20, H - 22);
    }

    // Offscreen finished Side B artwork ("Intern" + Book Icon)
    const offB = document.createElement('canvas');
    offB.width = pw;
    offB.height = ph;
    const ctxB = offB.getContext('2d');
    const bookImg = new Image();
    bookImg.src = bannerBookIcon;

    const paintOffB = () => {
      if (!ctxB) return;
      ctxB.setTransform(dpr, 0, 0, dpr, 0, 0);
      const grad = ctxB.createLinearGradient(0, 0, W, H * 0.72);
      grad.addColorStop(0, '#db62ff');
      grad.addColorStop(0.52, '#8265ff');
      grad.addColorStop(1, '#4f46e5');
      ctxB.fillStyle = grad;
      ctxB.fillRect(0, 0, W, H);

      if (bookImg.complete && bookImg.naturalWidth > 0) {
        const iw = 184;
        const ih = (184 * bookImg.naturalHeight) / bookImg.naturalWidth;
        ctxB.save();
        ctxB.globalAlpha = 0.9;
        ctxB.drawImage(bookImg, W - 12 - iw, 22, iw, ih);
        ctxB.restore();
      }

      ctxB.fillStyle = 'rgba(255, 255, 255, 0.68)';
      ctxB.font = '500 11px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
      ctxB.fillText('SIDE B · INTERLACED', 20, H - 56);
      ctxB.fillStyle = '#ffffff';
      ctxB.font = '400 28px "Krona One", sans-serif';
      ctxB.fillText('Intern', 20, H - 22);
    };

    bookImg.onload = paintOffB;
    paintOffB();

    const COLS = 16;
    const ROWS = 9;
    const cellW = W / COLS;
    const cellH = H / ROWS;

    const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInOutCubic = (x: number) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

    // Gapless 3D over-under ribbon shading:
    // Full-width threads (0 black gaps!) with cylindrical arch highlights & deep
    // under-pass contact shadows so every crossing unmistakably reads as woven cloth.
    const drawWovenCell = (
      src: HTMLCanvasElement,
      x: number,
      y: number,
      w: number,
      h: number,
      isHorizontalOnTop: boolean,
      relief: number // 1 = strong 3D woven relief, 0 = flat settled card
    ) => {
      if (w <= 0.2 || h <= 0.2) return;
      // +0.5px bleed eliminates any subpixel seam between touching ribbons
      const bw = Math.min(W - x, w + 0.5);
      const bh = Math.min(H - y, h + 0.5);
      ctx.drawImage(src, x * dpr, y * dpr, bw * dpr, bh * dpr, x, y, bw, bh);

      if (relief <= 0.01) return;

      // Cylindrical arch shading along the ribbon's travel axis (dark where it dives under,
      // bright crest where it arches over the perpendicular thread)
      const grad = isHorizontalOnTop
        ? ctx.createLinearGradient(x, y, x + w, y)
        : ctx.createLinearGradient(x, y, x, y + h);
      const dark = (0.34 * relief).toFixed(3);
      const light = (0.18 * relief).toFixed(3);
      grad.addColorStop(0, `rgba(0, 0, 0, ${dark})`);
      grad.addColorStop(0.24, `rgba(255, 255, 255, ${(0.06 * relief).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(255, 255, 255, ${light})`);
      grad.addColorStop(0.76, `rgba(255, 255, 255, ${(0.06 * relief).toFixed(3)})`);
      grad.addColorStop(1, `rgba(0, 0, 0, ${dark})`);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, bw, bh);

      // Subtle perpendicular bevel along the ribbon's side edges
      const edgeGrad = isHorizontalOnTop
        ? ctx.createLinearGradient(x, y, x, y + h)
        : ctx.createLinearGradient(x, y, x + w, y);
      const edgeDark = (0.22 * relief).toFixed(3);
      edgeGrad.addColorStop(0, `rgba(0, 0, 0, ${edgeDark})`);
      edgeGrad.addColorStop(0.18, 'rgba(0, 0, 0, 0)');
      edgeGrad.addColorStop(0.82, 'rgba(0, 0, 0, 0)');
      edgeGrad.addColorStop(1, `rgba(0, 0, 0, ${edgeDark})`);
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(x, y, bw, bh);
    };

    const drawArtworkWeave = (
      p: number, // 0 = retracted, 1 = fully woven & relaxed flat
      src: HTMLCanvasElement,
      unravel: boolean
    ) => {
      if (p <= 0.002) return;

      // Keep rich 3D woven relief throughout the weave, relaxing smoothly to flat at p -> 1
      const relax = easeInOutCubic(clamp01((p - 0.84) / 0.16));
      const relief = 1 - relax;

      // Two-stage loom choreography (Top-Left -> Bottom-Right):
      // 1) Vertical warp threads string down first (staggered left -> right)
      // 2) Horizontal weft shuttles thread across second (staggered top -> bottom),
      //    visibly diving over & under the warp threads!
      const colExt: number[] = [];
      for (let c = 0; c < COLS; c++) {
        const order = unravel ? 1 - c / (COLS - 1) : c / (COLS - 1);
        const stagger = order * 0.28;
        colExt[c] = easeOutCubic(clamp01((p - stagger) / 0.42));
      }

      const rowExt: number[] = [];
      for (let r = 0; r < ROWS; r++) {
        const order = unravel ? 1 - r / (ROWS - 1) : r / (ROWS - 1);
        const stagger = 0.14 + order * 0.34;
        rowExt[r] = easeOutCubic(clamp01((p - stagger) / 0.44));
      }

      // Draw every (c, r) cell cleanly with ZERO gaps between threads
      for (let r = 0; r < ROWS; r++) {
        const rExt = rowExt[r];
        const rStart = unravel ? W - rExt * W : 0;
        const rEnd = unravel ? W : rExt * W;
        const y = r * cellH;

        for (let c = 0; c < COLS; c++) {
          const cExt = colExt[c];
          const cStart = unravel ? H - cExt * H : 0;
          const cEnd = unravel ? H : cExt * H;
          const x = c * cellW;

          // Visible vertical warp segment in this cell
          const wy0 = Math.max(y, cStart);
          const wy1 = Math.min(y + cellH, cEnd);
          const hasWarp = wy1 > wy0 + 0.2;

          // Visible horizontal weft segment in this cell
          const hx0 = Math.max(x, rStart);
          const hx1 = Math.min(x + cellW, rEnd);
          const hasWeft = hx1 > hx0 + 0.2;

          if (!hasWarp && !hasWeft) continue;

          const weftOver = (c + r) % 2 === 0;

          if (weftOver) {
            if (hasWarp) drawWovenCell(src, x, wy0, cellW, wy1 - wy0, false, relief);
            if (hasWeft) drawWovenCell(src, hx0, y, hx1 - hx0, cellH, true, relief);
          } else {
            if (hasWeft) drawWovenCell(src, hx0, y, hx1 - hx0, cellH, true, relief);
            if (hasWarp) drawWovenCell(src, x, wy0, cellW, wy1 - wy0, false, relief);
          }
        }
      }
    };

    let raf = 0;
    const render = () => {
      const p = clamp01(progress.get());

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = '#090b14';
      ctx.fillRect(0, 0, W, H);

      // Phase 1: Deep-navy Side A unravels diagonally from top-left -> bottom-right
      const sideAP = 1 - clamp01(p / 0.52);
      drawArtworkWeave(sideAP, offA, true);

      // Phase 2: Real Intern Side B artwork weaves in tightly (zero gaps!) from top-left -> bottom-right
      const sideBP = clamp01((p - 0.12) / 0.88);
      drawArtworkWeave(sideBP, offB, false);

      ctx.restore();
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [progress]);

  return (
    <button
      type="button"
      className="craft-specimen-wrap craft-weave-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setPinned((v) => !v)}
      aria-pressed={woven}
      aria-label="Fine Fabric Over-Under Loom Weave Card"
    >
      <div className="craft-weave-frame">
        {/* Live 60fps Over-Under Artwork Loom Canvas */}
        <canvas ref={canvasRef} className="craft-weave-canvas" aria-hidden="true" />

        {/* Seamless Side A intact surface at rest */}
        <motion.div
          className="craft-weave-surface-a craft-weave-cap"
          animate={{ opacity: woven ? 0 : 1 }}
          transition={{
            duration: prefersReduced ? 0.2 : woven ? 0.05 : 0.18,
            delay: prefersReduced ? 0 : woven ? 0 : 0.82,
          }}
          aria-hidden="true"
        >
          <div className="craft-face-copy">
            <span className="craft-face-kicker">Hover · Fabric Weave</span>
            <span className="craft-face-title">Case 6</span>
          </div>
        </motion.div>

        {/* Seamless Side B intact surface once diagonal weave finishes tightening */}
        <motion.div
          className="craft-weave-surface-b craft-weave-cap"
          animate={{ opacity: woven ? 1 : 0 }}
          transition={{
            duration: prefersReduced ? 0.2 : woven ? 0.22 : 0.05,
            delay: prefersReduced ? 0 : woven ? 0.86 : 0,
          }}
          aria-hidden="true"
        >
          <img src={bannerBookIcon} alt="" className="craft-weave-icon" />
          <div className="craft-face-copy">
            <span className="craft-face-kicker">Side B · Interlaced</span>
            <span className="craft-face-title">Intern</span>
          </div>
        </motion.div>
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
          <span className="craft-nav-tag">Craft · 06 Experiments</span>
        </nav>

        <header className="craft-hero">
          <h1 className="craft-title">Interaction Craft</h1>
          <p className="craft-subtitle">
            独立于作品集主线的动效与材质实验宫格——垂直翻转、水平镜面翻面、凹陷景深视窗、动态 ASCII 扫屏、径向碎裂重组与垂直编织。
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

          <section className="craft-cell">
            <div className="craft-stage">
              <ShatterCardSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">05</span>
                <span className="craft-name">Shatter &amp; Reassemble</span>
              </div>
              <span className="craft-spec">28 radial Voronoi shards · secondary burst</span>
            </div>
          </section>

          <section className="craft-cell">
            <div className="craft-stage">
              <VerticalWeaveSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">06</span>
                <span className="craft-name">Fabric Weave</span>
              </div>
              <span className="craft-spec">24×13 over-under loom · warp &amp; weft</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
