import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';

export type EffectFilter = 'ascii' | 'dither';
export type EffectPaletteId = 'original' | 'meadow' | 'blue' | 'amber' | 'lavender' | 'mono';
export type InkTone = 'shadows' | 'highlights';

export interface EffectSettings {
  filter: EffectFilter;
  mask: number;
  palette: EffectPaletteId;
  inkTone: InkTone;
  strength: number;
  size: number;
  spacing: number;
}

export const RECOMMENDED_SETTINGS: Record<EffectFilter, EffectSettings> = {
  ascii: {
    filter: 'ascii',
    mask: 90,
    palette: 'original',
    inkTone: 'shadows',
    strength: 100,
    size: 37,
    spacing: 0,
  },
  dither: {
    filter: 'dither',
    mask: 88,
    palette: 'original',
    inkTone: 'shadows',
    strength: 100,
    size: 15,
    spacing: 0,
  },
};

interface PaletteDef {
  id: Exclude<EffectPaletteId, 'original'>;
  label: string;
  stops: [string, string, string, string];
}

export const EFFECT_PALETTES: PaletteDef[] = [
  { id: 'meadow', label: 'Meadow', stops: ['#2B361F', '#677D45', '#AEBA78', '#E5E1BD'] },
  { id: 'blue', label: 'Blue', stops: ['#192A4D', '#326AC5', '#A2C2F1', '#EDF3FC'] },
  { id: 'amber', label: 'Amber', stops: ['#3C200F', '#A74C15', '#EF9A46', '#F7E7CA'] },
  { id: 'lavender', label: 'Lavender', stops: ['#292144', '#6552AB', '#B3A5E4', '#F0ECFB'] },
  { id: 'mono', label: 'Mono', stops: ['#151515', '#575757', '#A6A6A6', '#ECECEC'] },
];

const ASCII_CHARS = '  .,:;-=+xX08S#&@';
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const PALETTE_POS = [0, 0.4, 0.74, 1] as const;

function range(v: number, a: number, b: number) {
  return a + ((b - a) * v) / 100;
}

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(x: number) {
  return x * x * (3 - 2 * x);
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const PALETTE_LUTS: Record<Exclude<EffectPaletteId, 'original'>, Uint8Array> = (() => {
  const map = {} as Record<Exclude<EffectPaletteId, 'original'>, Uint8Array>;
  for (const p of EFFECT_PALETTES) {
    const rgbStops = p.stops.map(hexToRgb);
    const lut = new Uint8Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const t = i / 255;
      let seg = 0;
      if (t >= PALETTE_POS[2]) seg = 2;
      else if (t >= PALETTE_POS[1]) seg = 1;
      const t0 = PALETTE_POS[seg];
      const t1 = PALETTE_POS[seg + 1];
      const f = clamp((t - t0) / (t1 - t0), 0, 1);
      const c0 = rgbStops[seg];
      const c1 = rgbStops[seg + 1];
      lut[i * 3] = Math.round(c0[0] + (c1[0] - c0[0]) * f);
      lut[i * 3 + 1] = Math.round(c0[1] + (c1[1] - c0[1]) * f);
      lut[i * 3 + 2] = Math.round(c0[2] + (c1[2] - c0[2]) * f);
    }
    map[p.id] = lut;
  }
  return map;
})();

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
    else if (max === gn) h = ((bn - rn) / d + 2) / 6;
    else h = ((rn - gn) / d + 4) / 6;
  }
  const s = max === 0 ? 0 : d / max;
  return [h, s, max];
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  let r = 0;
  let g = 0;
  let b = 0;
  switch (i % 6) {
    case 0:
      r = v;
      g = t;
      b = p;
      break;
    case 1:
      r = q;
      g = v;
      b = p;
      break;
    case 2:
      r = p;
      g = v;
      b = t;
      break;
    case 3:
      r = p;
      g = q;
      b = v;
      break;
    case 4:
      r = t;
      g = p;
      b = v;
      break;
    default:
      r = v;
      g = p;
      b = q;
      break;
  }
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

function computeMaskAlpha(base: number, v: number) {
  const pct =
    v <= 50
      ? base * Math.pow(v / 50, 1.08)
      : base + (100 - base) * Math.pow((v - 50) / 50, 1.08);
  return clamp(pct / 100, 0, 1);
}

function drawMask(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  maskValue: number,
  theme: 'dark' | 'light'
) {
  const bases = theme === 'dark' ? [44, 20, 50] : [54, 20, 38];
  const rgb = theme === 'dark' ? '0, 0, 0' : '255, 255, 255';
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, `rgba(${rgb}, ${computeMaskAlpha(bases[0], maskValue).toFixed(4)})`);
  grad.addColorStop(0.42, `rgba(${rgb}, ${computeMaskAlpha(bases[1], maskValue).toFixed(4)})`);
  grad.addColorStop(1, `rgba(${rgb}, ${computeMaskAlpha(bases[2], maskValue).toFixed(4)})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function coverFit(srcW: number, srcH: number, dstW: number, dstH: number) {
  const srcRatio = srcW / srcH;
  const dstRatio = dstW / dstH;
  let drawW = dstW;
  let drawH = dstH;
  let dx = 0;
  let dy = 0;
  if (srcRatio > dstRatio) {
    drawW = dstH * srcRatio;
    dx = (dstW - drawW) / 2;
  } else {
    drawH = dstW / srcRatio;
    dy = (dstH - drawH) / 2;
  }
  return { dx, dy, drawW, drawH };
}

/* ============================================================================
   EffectLayer: Renders ASCII or Ordered Bayer Dither in place over an image
   ============================================================================ */
interface EffectLayerProps {
  src: string;
  alt: string;
  settings: EffectSettings;
  theme?: 'dark' | 'light';
  className?: string;
  children?: React.ReactNode;
}

export function EffectLayer({
  src,
  alt,
  settings,
  theme = 'dark',
  className = '',
  children,
}: EffectLayerProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fadeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sampleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const ditherCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const prevTransitionKeyRef = useRef<string>(`${settings.filter}|${settings.palette}`);
  const fadeRafRef = useRef<number>(0);

  const [imgLoaded, setImgLoaded] = useState(false);
  const [boxSize, setBoxSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setBoxSize((prev) =>
        Math.abs(prev.w - rect.width) > 0.5 || Math.abs(prev.h - rect.height) > 0.5
          ? { w: rect.width, h: rect.height }
          : prev
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const renderFrame = useCallback(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas || !img.complete || img.naturalWidth === 0) return;
    if (boxSize.w < 4 || boxSize.h < 4) return;

    const boxW = boxSize.w;
    const boxH = boxSize.h;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    const scaleCap = Math.min(1, 2048 / Math.max(boxW * dpr, boxH * dpr));
    const pixelW = Math.max(1, Math.round(boxW * dpr * scaleCap));
    const pixelH = Math.max(1, Math.round(boxH * dpr * scaleCap));

    // Cross-fade snapshot when filter or palette changes
    const transKey = `${settings.filter}|${settings.palette}`;
    const shouldCrossFade =
      prevTransitionKeyRef.current !== transKey && canvas.width > 0 && canvas.height > 0;
    prevTransitionKeyRef.current = transKey;

    if (shouldCrossFade && fadeCanvasRef.current) {
      const fc = fadeCanvasRef.current;
      fc.width = canvas.width;
      fc.height = canvas.height;
      const fctx = fc.getContext('2d');
      if (fctx) {
        fctx.clearRect(0, 0, fc.width, fc.height);
        fctx.drawImage(canvas, 0, 0);
        fc.style.opacity = '1';
        cancelAnimationFrame(fadeRafRef.current);
        const start = performance.now();
        const step = (now: number) => {
          const p = clamp((now - start) / 150, 0, 1);
          fc.style.opacity = String(1 - p);
          if (p < 1) fadeRafRef.current = requestAnimationFrame(step);
        };
        fadeRafRef.current = requestAnimationFrame(step);
      }
    }

    if (canvas.width !== pixelW || canvas.height !== pixelH) {
      canvas.width = pixelW;
      canvas.height = pixelH;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Sampling canvas (~480px on long side, cover-fit over white)
    const longSide = Math.max(boxW, boxH);
    const sampleScale = Math.min(1, 480 / longSide);
    const sampW = Math.max(2, Math.round(boxW * sampleScale));
    const sampH = Math.max(2, Math.round(boxH * sampleScale));

    if (!sampleCanvasRef.current) {
      sampleCanvasRef.current = document.createElement('canvas');
    }
    const sc = sampleCanvasRef.current;
    if (sc.width !== sampW || sc.height !== sampH) {
      sc.width = sampW;
      sc.height = sampH;
    }
    const sctx = sc.getContext('2d', { willReadFrequently: true });
    if (!sctx) return;

    sctx.fillStyle = '#ffffff';
    sctx.fillRect(0, 0, sampW, sampH);
    const fit = coverFit(img.naturalWidth, img.naturalHeight, sampW, sampH);
    sctx.drawImage(img, fit.dx, fit.dy, fit.drawW, fit.drawH);

    const imgData = sctx.getImageData(0, 0, sampW, sampH);
    const data = imgData.data;

    // Recolor sampling canvas via 256-entry palette LUT if palette selected
    if (settings.palette !== 'original') {
      const lut = PALETTE_LUTS[settings.palette];
      for (let i = 0; i < data.length; i += 4) {
        const lIdx = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]);
        const o = lIdx * 3;
        data[i] = lut[o];
        data[i + 1] = lut[o + 1];
        data[i + 2] = lut[o + 2];
      }
      sctx.putImageData(imgData, 0, 0);
    }

    // 2. ~12,000 evenly spaced luminance samples -> 8th & 92nd percentiles
    const totalPixels = sampW * sampH;
    const stride = Math.max(1, Math.floor(totalPixels / 12000));
    const lumSamples: number[] = [];
    for (let idx = 0; idx < totalPixels; idx += stride) {
      const p = idx * 4;
      lumSamples.push((0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255);
    }
    lumSamples.sort((a, b) => a - b);
    const low = lumSamples[Math.floor(lumSamples.length * 0.08)] ?? 0;
    const high = lumSamples[Math.floor(lumSamples.length * 0.92)] ?? 1;

    const s = settings.strength / 100;

    ctx.save();
    ctx.setTransform(pixelW / boxW, 0, 0, pixelH / boxH, 0, 0);
    ctx.clearRect(0, 0, boxW, boxH);

    if (settings.filter === 'ascii') {
      // Draw (recolored) picture -> mask -> ASCII glyphs
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(sc, 0, 0, boxW, boxH);
      drawMask(ctx, boxW, boxH, settings.mask, theme);

      const maxFont = boxW < 720 ? 22 : 24;
      const fontSize = Math.round(range(settings.size, 7, maxFont));
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      let widest = fontSize * 0.6;
      for (const g of ['@', '#', '&', 'W', '0', '8']) {
        const w = ctx.measureText(g).width;
        if (w > widest) widest = w;
      }
      const atMetrics = ctx.measureText('@');
      const atHeight =
        atMetrics.actualBoundingBoxAscent + atMetrics.actualBoundingBoxDescent || fontSize;

      const xStep = Math.max(range(settings.spacing, 8, 24), widest * 1.08);
      const lineHeight = Math.max(range(settings.spacing, 9, 26), atHeight * 1.12, fontSize * 1.04);

      const darkInk = settings.inkTone === 'shadows';
      const mix = 0.72 + 0.14 * s;
      const black = 0.22 * s;
      const white = 1 - 0.08 * s;
      const span = high - low;

      for (let y = lineHeight / 2; y < boxH; y += lineHeight) {
        const sy = clamp(Math.floor((y / boxH) * sampH), 0, sampH - 1);
        for (let x = xStep / 2; x < boxW; x += xStep) {
          const sx = clamp(Math.floor((x / boxW) * sampW), 0, sampW - 1);
          const p = (sy * sampW + sx) * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const L = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          const raw = darkInk ? 1 - L : L;
          const normalized =
            span < 0.025
              ? raw
              : clamp(darkInk ? (high - L) / span : (L - low) / span, 0, 1);
          const t = raw * (1 - mix) + normalized * mix;
          const lev = clamp((t - black) / Math.max(0.001, white - black), 0, 1);
          const tone = lev * (1 - s) + smoothstep(lev) * s;

          if (tone <= 0.02) continue;
          const ch = ASCII_CHARS[Math.round(tone * 16)];
          if (!ch || ch === ' ') continue;

          const [h, sat, val] = rgbToHsv(r, g, b);
          const nextVal = clamp(val + (1 - val) * (0.24 + 0.18 * s + 0.24 * tone), 0, 1);
          const nextSat = clamp(sat * (1 + 0.16 + 0.2 * s), 0, 1);
          const [ir, ig, ib] = hsvToRgb(h, nextSat, nextVal);
          const alpha = clamp((0.12 + 0.7 * tone) * (0.72 + 0.28 * s), 0.06, 0.94);

          ctx.fillStyle = `rgba(${ir}, ${ig}, ${ib}, ${alpha.toFixed(3)})`;
          ctx.fillText(ch, x, y);
        }
      }
    } else {
      // Ordered Bayer 4x4 Dither -> mask on top
      const maxPixel = boxW < 720 ? 7 : 9;
      const pixelSize = Math.max(2, Math.round(range(settings.size, 2, maxPixel)));
      const patternScale = Math.max(1, Math.round(range(settings.spacing, 1, 4)));
      const levels = Math.max(2, Math.round(range(settings.strength, 8, 2)));
      const blend = range(settings.strength, 0.32, 1);
      const satBoost = 1 + 0.06 + 0.18 * s;

      const bw = Math.max(1, Math.round(boxW / pixelSize));
      const bh = Math.max(1, Math.round(boxH / pixelSize));

      if (!ditherCanvasRef.current) {
        ditherCanvasRef.current = document.createElement('canvas');
      }
      const dc = ditherCanvasRef.current;
      if (dc.width !== bw || dc.height !== bh) {
        dc.width = bw;
        dc.height = bh;
      }
      const dctx = dc.getContext('2d');
      if (dctx) {
        const outImg = dctx.createImageData(bw, bh);
        const out = outImg.data;
        const lvMinus1 = levels - 1;

        for (let by = 0; by < bh; by++) {
          const sy = clamp(Math.floor(((by + 0.5) / bh) * sampH), 0, sampH - 1);
          const my = Math.floor(by / patternScale) & 3;
          for (let bx = 0; bx < bw; bx++) {
            const sx = clamp(Math.floor(((bx + 0.5) / bw) * sampW), 0, sampW - 1);
            const mx = Math.floor(bx / patternScale) & 3;
            const threshold = (BAYER_4X4[my][mx] + 0.5) / 16;

            const sp = (sy * sampW + sx) * 4;
            const r0 = data[sp];
            const g0 = data[sp + 1];
            const b0 = data[sp + 2];
            const luma = 0.299 * r0 + 0.587 * g0 + 0.114 * b0;

            const dp = (by * bw + bx) * 4;
            const channels = [r0, g0, b0];
            for (let cIdx = 0; cIdx < 3; cIdx++) {
              const c = clamp(luma + (channels[cIdx] - luma) * satBoost, 0, 255);
              const scaled = (c / 255) * lvMinus1;
              const baseQ = Math.floor(scaled);
              const q = baseQ + (scaled - baseQ > threshold ? 1 : 0);
              const qVal = (q / lvMinus1) * 255;
              out[dp + cIdx] = clamp(Math.round(c + (qVal - c) * blend), 0, 255);
            }
            out[dp + 3] = 255;
          }
        }

        dctx.putImageData(outImg, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(dc, 0, 0, boxW, boxH);
      }

      drawMask(ctx, boxW, boxH, settings.mask, theme);
    }

    ctx.restore();
  }, [boxSize, settings, theme]);

  // Debounced 72ms redraw on setting / size / image load changes
  useEffect(() => {
    if (!imgLoaded) return;
    const timer = window.setTimeout(renderFrame, 72);
    return () => window.clearTimeout(timer);
  }, [imgLoaded, renderFrame]);

  useEffect(() => {
    return () => cancelAnimationFrame(fadeRafRef.current);
  }, []);

  return (
    <div ref={wrapRef} className={`fx-layer ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className="fx-layer-source"
        onLoad={() => setImgLoaded(true)}
      />
      <canvas ref={canvasRef} className="fx-layer-canvas" aria-hidden="true" />
      <canvas ref={fadeCanvasRef} className="fx-layer-fade" aria-hidden="true" />
      {children}
    </div>
  );
}

/* ============================================================================
   Custom 22px-track Slider with 9x30 thumb & snap mark at 50
   ============================================================================ */
function EffectSlider({
  label,
  value,
  suffix = '',
  onChange,
}: {
  label: string;
  value: number;
  suffix?: string;
  onChange: (next: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const raw = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    // Gentle magnetic snap at 50
    const snapped = Math.abs(raw - 50) <= 1.8 ? 50 : Math.round(raw);
    onChange(snapped);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="fx-slider-group">
      <div
        ref={trackRef}
        className="fx-slider-track"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 1;
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            onChange(clamp(value + step, 0, 100));
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            onChange(clamp(value - step, 0, 100));
          }
        }}
      >
        <div className="fx-slider-fill" style={{ width: `${value}%` }} />
        <span className="fx-slider-snap" aria-hidden="true" />
        <div className="fx-slider-thumb" style={{ left: `${value}%` }} />
      </div>
      <div className="fx-slider-value" aria-hidden="true">
        {value}
        {suffix}
      </div>
    </div>
  );
}

/* ============================================================================
   EffectPanel: Live 420px Control Panel (exact row order & 46px row height)
   ============================================================================ */
interface EffectPanelProps {
  settings: EffectSettings;
  previewSrc: string;
  onChange: (patch: Partial<EffectSettings>) => void;
  onSwitchFilter: (filter: EffectFilter) => void;
  onReset: () => void;
}

export function EffectPanel({
  settings,
  previewSrc,
  onChange,
  onSwitchFilter,
  onReset,
}: EffectPanelProps) {
  const isDefault = useMemo(() => {
    const rec = RECOMMENDED_SETTINGS[settings.filter];
    return (
      settings.mask === rec.mask &&
      settings.palette === rec.palette &&
      settings.inkTone === rec.inkTone &&
      settings.strength === rec.strength &&
      settings.size === rec.size &&
      settings.spacing === rec.spacing
    );
  }, [settings]);

  return (
    <div className="fx-panel" role="region" aria-label="ASCII and Dither effect controls">
      {/* Row 1: Mask effect */}
      <div className="fx-row">
        <span className="fx-row-label">Mask effect</span>
        <div className="fx-row-control">
          <EffectSlider
            label="Mask effect"
            value={settings.mask}
            onChange={(mask) => onChange({ mask })}
          />
        </div>
      </div>

      {/* Row 2: Filter */}
      <div className="fx-row">
        <span className="fx-row-label">Filter</span>
        <div className="fx-row-control">
          <div className="fx-segmented" role="tablist" aria-label="Filter mode">
            <button
              type="button"
              role="tab"
              aria-selected={settings.filter === 'ascii'}
              className={`fx-seg-btn ${settings.filter === 'ascii' ? 'is-active' : ''}`}
              onClick={() => onSwitchFilter('ascii')}
            >
              ASCII
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={settings.filter === 'dither'}
              className={`fx-seg-btn ${settings.filter === 'dither' ? 'is-active' : ''}`}
              onClick={() => onSwitchFilter('dither')}
            >
              Dither
            </button>
          </div>
        </div>
      </div>

      {/* Row 3: Color */}
      <div className="fx-row">
        <span className="fx-row-label">Color</span>
        <div className="fx-row-control">
          <div className="fx-swatches" role="radiogroup" aria-label="Color palette">
            <button
              type="button"
              role="radio"
              aria-checked={settings.palette === 'original'}
              aria-label="Original color"
              title="Original"
              className={`fx-swatch ${settings.palette === 'original' ? 'is-selected' : ''}`}
              style={{ backgroundImage: `url(${previewSrc})` }}
              onClick={() => onChange({ palette: 'original' })}
            />
            {EFFECT_PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={settings.palette === p.id}
                aria-label={p.label}
                title={p.label}
                className={`fx-swatch ${settings.palette === p.id ? 'is-selected' : ''}`}
                style={{
                  background: `linear-gradient(135deg, ${p.stops[1]} 0%, ${p.stops[2]} 100%)`,
                }}
                onClick={() => onChange({ palette: p.id })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Sample tones (ASCII only) */}
      {settings.filter === 'ascii' && (
        <div className="fx-row">
          <span className="fx-row-label">Sample tones</span>
          <div className="fx-row-control">
            <div className="fx-segmented" role="radiogroup" aria-label="Sample tones">
              <button
                type="button"
                role="radio"
                aria-checked={settings.inkTone === 'shadows'}
                className={`fx-seg-btn ${settings.inkTone === 'shadows' ? 'is-active' : ''}`}
                onClick={() => onChange({ inkTone: 'shadows' })}
              >
                Shadows
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={settings.inkTone === 'highlights'}
                className={`fx-seg-btn ${settings.inkTone === 'highlights' ? 'is-active' : ''}`}
                onClick={() => onChange({ inkTone: 'highlights' })}
              >
                Highlights
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Row 5: Sampling strength */}
      <div className="fx-row">
        <span className="fx-row-label">Sampling strength</span>
        <div className="fx-row-control">
          <EffectSlider
            label="Sampling strength"
            value={settings.strength}
            onChange={(strength) => onChange({ strength })}
          />
        </div>
      </div>

      {/* Row 6: Size */}
      <div className="fx-row">
        <span className="fx-row-label">Size</span>
        <div className="fx-row-control">
          <EffectSlider
            label="Size"
            value={settings.size}
            onChange={(size) => onChange({ size })}
          />
        </div>
      </div>

      {/* Row 7: Spacing */}
      <div className="fx-row">
        <span className="fx-row-label">Spacing</span>
        <div className="fx-row-control">
          <EffectSlider
            label="Spacing"
            value={settings.spacing}
            suffix="%"
            onChange={(spacing) => onChange({ spacing })}
          />
        </div>
      </div>

      <div className="fx-panel-foot">
        <button
          type="button"
          className="fx-reset-btn"
          onClick={onReset}
          disabled={isDefault}
        >
          Reset to recommended
        </button>
      </div>
    </div>
  );
}
