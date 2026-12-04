import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type RibbonVariant = 'ai' | 'code' | 'mobile' | 'resume';

interface TapeRibbon3DProps {
  variant?: RibbonVariant;
}

function getControlPoints(variant: RibbonVariant): THREE.Vector3[] {
  switch (variant) {
    case 'resume':
      return [
        new THREE.Vector3(3.4, 6.2, -1.8),
        new THREE.Vector3(5.6, 3.2, -0.6),
        new THREE.Vector3(7.4, 1.0, 0.8),
        new THREE.Vector3(5.2, -0.8, 1.4),
        new THREE.Vector3(4.0, 0.8, 0.2),
        new THREE.Vector3(6.2, -1.8, -0.8),
        new THREE.Vector3(7.8, -4.6, -1.2),
        new THREE.Vector3(3.2, -7.2, -2.0),
      ];
    case 'code':
      return [
        new THREE.Vector3(-4.2, 6.4, -1.8),
        new THREE.Vector3(-5.8, 2.8, 0.4),
        new THREE.Vector3(-1.4, 0.2, 1.1),
        new THREE.Vector3(4.8, -2.6, -0.4),
        new THREE.Vector3(6.4, -6.2, 0.8),
        new THREE.Vector3(1.8, -9.8, -0.8),
        new THREE.Vector3(-4.6, -13.2, 0.6),
        new THREE.Vector3(-2.0, -16.8, -0.5),
        new THREE.Vector3(4.4, -19.6, 0.9),
        new THREE.Vector3(6.2, -22.8, -0.6),
        new THREE.Vector3(1.6, -26.0, 0.4),
        new THREE.Vector3(-3.8, -29.2, -1.4),
      ];
    case 'mobile':
      return [
        new THREE.Vector3(3.2, 6.6, -1.6),
        new THREE.Vector3(4.6, 2.4, 0.6),
        new THREE.Vector3(-1.8, -0.4, 1.2),
        new THREE.Vector3(-5.4, -3.4, -0.2),
        new THREE.Vector3(2.4, -6.8, 0.9),
        new THREE.Vector3(6.0, -10.4, -0.6),
        new THREE.Vector3(-2.6, -14.0, 0.8),
        new THREE.Vector3(-5.0, -17.6, -0.4),
        new THREE.Vector3(3.4, -21.0, 1.0),
        new THREE.Vector3(5.6, -24.2, 0.2),
        new THREE.Vector3(2.2, -26.8, -0.8),
        new THREE.Vector3(-4.2, -29.4, -1.6),
      ];
    case 'ai':
    default:
      return [
        new THREE.Vector3(-3.6, 6.5, -1.6),
        new THREE.Vector3(0.4, 3.2, 0.5),
        new THREE.Vector3(5.2, 0.6, 1.1),
        new THREE.Vector3(4.0, -2.4, -0.3),
        new THREE.Vector3(5.6, -5.2, 0.9),
        new THREE.Vector3(-1.8, -8.8, -0.6),
        new THREE.Vector3(-5.6, -12.4, 0.7),
        new THREE.Vector3(1.4, -16.2, -0.5),
        new THREE.Vector3(5.8, -19.8, 0.8),
        new THREE.Vector3(0.8, -23.4, 1.1),
        new THREE.Vector3(-3.4, -26.4, -0.3),
        new THREE.Vector3(4.6, -29.6, -1.2),
      ];
  }
}

/**
 * Builds a smooth flat twisted ribbon geometry along a 3D spline
 * to evoke a cassette magnetic tape floating behind frosted glass cards.
 */
function buildTapeRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  halfWidth: number,
  twistTurns: number
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(segments, false);
  const positions = new Float32Array((segments + 1) * 2 * 3);
  const normals = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const side = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, pt);

    const N = frames.normals[i];
    const B = frames.binormals[i];
    const twist = t * Math.PI * 2 * twistTurns + Math.sin(t * Math.PI * 5) * 0.45;
    const cosA = Math.cos(twist);
    const sinA = Math.sin(twist);

    // Width tapers gently only at the very tips
    const edgeFade = Math.min(1, Math.min(t * 24, (1 - t) * 24));
    const w = halfWidth * (0.65 + 0.35 * edgeFade);

    side.set(
      N.x * cosA + B.x * sinA,
      N.y * cosA + B.y * sinA,
      N.z * cosA + B.z * sinA
    );
    normal.set(
      -N.x * sinA + B.x * cosA,
      -N.y * sinA + B.y * cosA,
      -N.z * sinA + B.z * cosA
    ).normalize();

    const vIdx = i * 6;
    positions[vIdx] = pt.x - side.x * w;
    positions[vIdx + 1] = pt.y - side.y * w;
    positions[vIdx + 2] = pt.z - side.z * w;

    positions[vIdx + 3] = pt.x + side.x * w;
    positions[vIdx + 4] = pt.y + side.y * w;
    positions[vIdx + 5] = pt.z + side.z * w;

    normals[vIdx] = normal.x;
    normals[vIdx + 1] = normal.y;
    normals[vIdx + 2] = normal.z;
    normals[vIdx + 3] = normal.x;
    normals[vIdx + 4] = normal.y;
    normals[vIdx + 5] = normal.z;

    const uvIdx = i * 4;
    uvs[uvIdx] = 0;
    uvs[uvIdx + 1] = t;
    uvs[uvIdx + 2] = 1;
    uvs[uvIdx + 3] = t;

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

export function TapeRibbon3D({ variant = 'ai' }: TapeRibbon3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.8, 13.5);

    // Lighting tailored for electric blue ribbon depth
    const ambient = new THREE.AmbientLight(0x88b4ff, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 10, 10);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    rimLight.position.set(-8, -4, 6);
    scene.add(rimLight);

    // Build primary tape ribbon + subtle secondary glow ribbon
    const points = getControlPoints(variant);
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.55);
    const segments = isMobile ? 220 : 380;
    const ribbonHalfWidth = isMobile ? 0.22 : 0.34;
    const twistTurns = variant === 'resume' ? 1.1 : 2.6;

    const ribbonGeo = buildTapeRibbonGeometry(curve, segments, ribbonHalfWidth, twistTurns);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#1a6bff'),
      emissive: new THREE.Color('#0c38b8'),
      emissiveIntensity: 0.45,
      roughness: 0.28,
      metalness: 0.14,
      side: THREE.DoubleSide,
    });

    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);

    // Soft outer glow layer behind the main tape
    const glowGeo = buildTapeRibbonGeometry(curve, segments, ribbonHalfWidth * 1.45, twistTurns);
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#1a6bff'),
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    glowMesh.position.z = -0.18;

    const ribbonGroup = new THREE.Group();
    ribbonGroup.add(glowMesh);
    ribbonGroup.add(ribbonMesh);
    scene.add(ribbonGroup);

    const totalIndices = segments * 6;
    const yStart = 2.0;
    const yEnd = variant === 'resume' ? -3.4 : -24.5;

    let targetScroll = 0;
    let currentScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || isMobile) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateScrollTarget();
    };

    updateScrollTarget();
    currentScroll = targetScroll;

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    let paused = false;
    const startTime = performance.now();

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        rafId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const render = (now: number) => {
      if (paused) return;
      rafId = requestAnimationFrame(render);

      const elapsed = (now - startTime) * 0.001;
      const ease = reducedMotion ? 1 : 0.08;

      currentScroll += (targetScroll - currentScroll) * ease;
      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      // Smoothly move camera down along the tape path as the reader scrolls
      const camY = THREE.MathUtils.lerp(yStart, yEnd, currentScroll);
      camera.position.y = camY;
      camera.position.x = reducedMotion ? 0 : currentMouseX * 0.45;
      camera.lookAt(0, camY - 0.4, 0);

      // Reveal ribbon progressively ahead of the viewport while keeping initial hero loop visible
      const revealRatio = Math.min(1, 0.34 + currentScroll * 0.72);
      const drawCount = Math.floor((totalIndices * revealRatio) / 6) * 6;
      ribbonGeo.setDrawRange(0, drawCount);
      glowGeo.setDrawRange(0, drawCount);

      if (!reducedMotion) {
        ribbonGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.035 + currentMouseX * 0.04;
        ribbonGroup.rotation.x = Math.cos(elapsed * 0.28) * 0.02 - currentMouseY * 0.03;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      ribbonGeo.dispose();
      ribbonMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return <div ref={containerRef} className="tape-ribbon-canvas" aria-hidden="true" />;
}
