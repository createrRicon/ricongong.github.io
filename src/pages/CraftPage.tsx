import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import codeBlockIcon from '../assets/icons/code-block.svg';
import aiAgentIcon from '../assets/icons/ai-agent.svg';
import mobilePhoneIcon from '../assets/icons/mobile-phone.svg';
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
   04. Interactive WebGL GLSL Fragment Shader (Zero-dependency fluid iridescence)
   ============================================================================ */
const VERTEX_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SRC = `
  precision mediump float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_hover;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    vec2 p = (gl_FragCoord.xy - 0.5 * u_res.xy) / min(u_res.x, u_res.y);

    vec2 m = (u_mouse - 0.5) * vec2(u_res.x / u_res.y, 1.0);
    float dist = length(p - m);
    float ripple = sin(dist * 14.0 - u_time * 3.6) * exp(-dist * 3.2) * u_hover * 0.22;

    float t = u_time * 0.28;
    vec2 q = vec2(fbm(p * 1.7 + vec2(t, -t * 0.6)), fbm(p * 1.7 + vec2(5.2, 1.3) - t * 0.5));
    float f = fbm(p * 2.1 + q * 2.2 + ripple);

    vec3 deepNavy = vec3(0.02, 0.04, 0.36);
    vec3 electricBlue = vec3(0.10, 0.42, 1.0);
    vec3 warmOrange = vec3(0.98, 0.44, 0.20);
    vec3 highlight = vec3(0.88, 0.95, 1.0);

    vec3 col = mix(deepNavy, electricBlue, smoothstep(0.18, 0.72, f));
    col = mix(col, warmOrange, smoothstep(0.56, 0.92, q.x + ripple * 1.6) * 0.78);

    float glow = exp(-dist * 3.6) * u_hover * 0.42;
    col += highlight * glow;

    float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.035;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function ShaderSpecimen() {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, hover: 0, targetHover: 0 });
  const [shaderActive, setShaderActive] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) {
      setShaderActive(false);
      return;
    }

    const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'low-power' });
    if (!gl) {
      setShaderActive(false);
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SRC);
    if (!vs || !fs) {
      setShaderActive(false);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setShaderActive(false);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    const resLoc = gl.getUniformLocation(prog, 'u_res');
    const timeLoc = gl.getUniformLocation(prog, 'u_time');
    const mouseLoc = gl.getUniformLocation(prog, 'u_mouse');
    const hoverLoc = gl.getUniformLocation(prog, 'u_hover');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) / 1000;
      const m = mouseRef.current;
      m.hover += (m.targetHover - m.hover) * 0.08;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, t);
      gl.uniform2f(mouseLoc, m.x, 1.0 - m.y);
      gl.uniform1f(hoverLoc, m.hover);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [prefersReduced]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.x = (e.clientX - rect.left) / rect.width;
    mouseRef.current.y = (e.clientY - rect.top) / rect.height;
  };

  return (
    <div
      className="craft-specimen-wrap craft-shader-wrap"
      onMouseEnter={() => {
        mouseRef.current.targetHover = 1;
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mouseRef.current.targetHover = 0;
      }}
      role="img"
      aria-label="Interactive GLSL Fluid Shader Card"
    >
      <canvas ref={canvasRef} className="craft-shader-canvas" />
      <span className="craft-shader-badge">{shaderActive ? 'WebGL · 60fps' : 'Static Fallback'}</span>
      <div className="craft-face-copy">
        <span className="craft-face-kicker">Fragment Shader · Cursor Ripple</span>
        <span className="craft-face-title">Fluid Lab</span>
      </div>
    </div>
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
            独立于作品集主线的动效与材质实验宫格——分别测试垂直翻转、水平镜面翻面、Z 轴多层景深与实时 GLSL 着色器。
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
              <ShaderSpecimen />
            </div>
            <div className="craft-meta">
              <div className="craft-meta-left">
                <span className="craft-num">04</span>
                <span className="craft-name">GLSL Fluid Shader</span>
              </div>
              <span className="craft-spec">WebGL · fBm + cursor ripple</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
