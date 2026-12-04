import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type RibbonVariant = 'ai' | 'code' | 'mobile' | 'resume';

interface TapeRibbon3DProps {
  variant?: RibbonVariant;
}

/**
 * Control points intentionally weave across z = 0:
 * - z < 0 passes BEHIND frosted glass cards (background layer)
 * - z > 0 emerges IN FRONT of cards at margins/hero corners/section gaps (foreground layer)
 */
function getControlPoints(variant: RibbonVariant): THREE.Vector3[] {
  switch (variant) {
    case 'resume':
      return [
        new THREE.Vector3(4.6, 5.4, -1.6),
        new THREE.Vector3(6.4, 2.8, 1.6), // foreground top-right loop
        new THREE.Vector3(7.4, 0.6, 1.8), // foreground right edge
        new THREE.Vector3(5.6, -0.8, -1.4), // dives behind
        new THREE.Vector3(5.2, 0.8, -1.8),
        new THREE.Vector3(6.8, -1.6, 1.5), // emerges in front bottom-right
        new THREE.Vector3(7.2, -3.4, 1.2),
        new THREE.Vector3(4.4, -5.6, -1.8),
      ];
    case 'code':
      return [
        new THREE.Vector3(-4.2, 5.4, -1.6),
        new THREE.Vector3(-5.2, 2.6, 1.6), // foreground top-left corner of Hero
        new THREE.Vector3(-1.4, 0.2, -1.8), // dives behind Hero card
        new THREE.Vector3(4.8, -2.4, -1.2),
        new THREE.Vector3(5.8, -5.4, 1.6), // foreground right side
        new THREE.Vector3(1.2, -9.2, -2.0),
        new THREE.Vector3(-5.4, -12.6, 1.5), // foreground left side
        new THREE.Vector3(-1.2, -16.4, -2.0),
        new THREE.Vector3(4.8, -19.6, -0.8),
        new THREE.Vector3(5.8, -22.8, 1.6), // foreground right near retro
        new THREE.Vector3(1.0, -26.0, -1.8),
        new THREE.Vector3(-4.0, -29.0, -2.0),
      ];
    case 'mobile':
      return [
        new THREE.Vector3(3.6, 5.6, -1.6),
        new THREE.Vector3(5.0, 2.4, 1.6), // foreground top-right of Hero
        new THREE.Vector3(-1.0, -0.2, -1.8), // dives behind Hero
        new THREE.Vector3(-5.4, -3.2, 1.5), // foreground left sweep
        new THREE.Vector3(1.8, -6.6, -2.0),
        new THREE.Vector3(5.6, -10.2, 1.6), // foreground right sweep
        new THREE.Vector3(-2.0, -13.8, -2.0),
        new THREE.Vector3(-5.2, -17.4, 1.5),
        new THREE.Vector3(2.4, -20.8, -1.8),
        new THREE.Vector3(5.4, -24.0, 1.6),
        new THREE.Vector3(1.6, -26.6, -1.8),
        new THREE.Vector3(-4.2, -29.2, -2.0),
      ];
    case 'ai':
    default:
      return [
        new THREE.Vector3(-4.4, 5.8, -1.6),
        new THREE.Vector3(0.4, 3.2, -1.5), // behind Hero top
        new THREE.Vector3(5.6, 0.9, 1.6), // emerges in front at Hero right margin (clears text)
        new THREE.Vector3(5.0, -2.0, -1.6), // dives behind section 01
        new THREE.Vector3(6.4, -4.8, 1.5), // foreground right margin
        new THREE.Vector3(-1.2, -8.4, -2.0), // behind section 02
        new THREE.Vector3(-6.2, -12.0, 1.5), // foreground left margin
        new THREE.Vector3(1.0, -15.8, -2.0),
        new THREE.Vector3(6.2, -19.4, 1.6), // foreground right margin
        new THREE.Vector3(0.4, -23.0, -1.6), // behind retro cards
        new THREE.Vector3(-5.8, -26.0, 1.4), // foreground bottom-left margin
        new THREE.Vector3(4.8, -29.2, -1.8),
      ];
  }
}

/**
 * Builds a true 3D volumetric flat-bar ribbon (rounded-bevel rectangular cross-section)
 * swept along the spline with smooth twist so specular highlights catch the beveled edges.
 */
function buildVolumetricTapeGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  halfWidth: number,
  halfThickness: number,
  twistTurns: number
): THREE.BufferGeometry {
  // 8-point beveled rectangle profile in local (side, normal) coordinates
  const bevel = halfThickness * 0.45;
  const profile: Array<[number, number]> = [
    [-halfWidth + bevel, halfThickness],
    [halfWidth - bevel, halfThickness],
    [halfWidth, halfThickness - bevel],
    [halfWidth, -halfThickness + bevel],
    [halfWidth - bevel, -halfThickness],
    [-halfWidth + bevel, -halfThickness],
    [-halfWidth, -halfThickness + bevel],
    [-halfWidth, halfThickness - bevel],
  ];
  const ringCount = profile.length;

  const frames = curve.computeFrenetFrames(segments, false);
  const positions = new Float32Array((segments + 1) * ringCount * 3);
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const side = new THREE.Vector3();
  const up = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, pt);

    const N = frames.normals[i];
    const B = frames.binormals[i];
    const twist = t * Math.PI * 2 * twistTurns + Math.sin(t * Math.PI * 4) * 0.35;
    const cosA = Math.cos(twist);
    const sinA = Math.sin(twist);

    side.set(
      N.x * cosA + B.x * sinA,
      N.y * cosA + B.y * sinA,
      N.z * cosA + B.z * sinA
    ).normalize();
    up.set(
      -N.x * sinA + B.x * cosA,
      -N.y * sinA + B.y * cosA,
      -N.z * sinA + B.z * cosA
    ).normalize();

    const edgeFade = Math.min(1, Math.min(t * 20, (1 - t) * 20));
    const scale = 0.72 + 0.28 * edgeFade;

    for (let j = 0; j < ringCount; j++) {
      const px = profile[j][0] * scale;
      const py = profile[j][1] * scale;
      const vIdx = (i * ringCount + j) * 3;
      positions[vIdx] = pt.x + side.x * px + up.x * py;
      positions[vIdx + 1] = pt.y + side.y * px + up.y * py;
      positions[vIdx + 2] = pt.z + side.z * px + up.z * py;
    }

    if (i < segments) {
      const rowA = i * ringCount;
      const rowB = (i + 1) * ringCount;
      for (let j = 0; j < ringCount; j++) {
        const nextJ = (j + 1) % ringCount;
        const a = rowA + j;
        const b = rowA + nextJ;
        const c = rowB + j;
        const d = rowB + nextJ;
        indices.push(a, c, b, b, c, d);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createSceneLights(scene: THREE.Scene) {
  // Keep ambient low so shadows and folds have rich 3D depth
  const ambient = new THREE.AmbientLight(0x1e3a8a, 0.55);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
  keyLight.position.set(7, 11, 12);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x60a5fa, 2.4);
  rimLight.position.set(-9, 3, 5);
  scene.add(rimLight);

  const underLight = new THREE.DirectionalLight(0x0b2570, 1.4);
  underLight.position.set(0, -10, 6);
  scene.add(underLight);
}

export function TapeRibbon3D({ variant = 'ai' }: TapeRibbon3DProps) {
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backEl = backRef.current;
    const frontEl = frontRef.current;
    if (!backEl || !frontEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let backRenderer: THREE.WebGLRenderer;
    let frontRenderer: THREE.WebGLRenderer;
    try {
      const opts: THREE.WebGLRendererParameters = {
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      };
      backRenderer = new THREE.WebGLRenderer(opts);
      frontRenderer = new THREE.WebGLRenderer(opts);
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [backRenderer, frontRenderer].forEach((r) => {
      r.setPixelRatio(dpr);
      r.setSize(window.innerWidth, window.innerHeight);
      r.setClearColor(0x000000, 0);
      r.localClippingEnabled = true;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 1.08;
    });

    backEl.appendChild(backRenderer.domElement);
    frontEl.appendChild(frontRenderer.domElement);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.8, 13.5);

    // Clipping planes split the single 3D curve cleanly at z = 0
    // Back layer keeps z <= 0 (behind cards); Front layer keeps z >= 0 (in front of cards)
    const backClipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.02);
    const frontClipPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.02);

    const points = getControlPoints(variant);
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.55);
    const segments = isMobile ? 220 : 380;
    const halfWidth = isMobile ? 0.2 : 0.32;
    const halfThickness = isMobile ? 0.035 : 0.055;
    const twistTurns = variant === 'resume' ? 1.15 : 2.5;

    // Separate BufferGeometry instances per WebGLRenderer context (WebGL contexts cannot share GPU buffers)
    const backGeometry = buildVolumetricTapeGeometry(
      curve,
      segments,
      halfWidth,
      halfThickness,
      twistTurns
    );
    const frontGeometry = backGeometry.clone();

    const makeMaterial = (clipPlane: THREE.Plane) =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#1a6bff'),
        emissive: new THREE.Color('#071d68'),
        emissiveIntensity: 0.24,
        roughness: 0.22,
        metalness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.14,
        reflectivity: 0.9,
        clippingPlanes: [clipPlane],
        clipShadows: false,
      });

    const backScene = new THREE.Scene();
    const frontScene = new THREE.Scene();
    createSceneLights(backScene);
    createSceneLights(frontScene);

    const backMat = makeMaterial(backClipPlane);
    const frontMat = makeMaterial(frontClipPlane);

    const backMesh = new THREE.Mesh(backGeometry, backMat);
    const frontMesh = new THREE.Mesh(frontGeometry, frontMat);

    const backGroup = new THREE.Group();
    const frontGroup = new THREE.Group();
    backGroup.add(backMesh);
    frontGroup.add(frontMesh);
    backScene.add(backGroup);
    frontScene.add(frontGroup);

    const ringCount = 8;
    const indicesPerSegment = ringCount * 6;
    const totalIndices = segments * indicesPerSegment;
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
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      [backRenderer, frontRenderer].forEach((r) => {
        r.setPixelRatio(nextDpr);
        r.setSize(window.innerWidth, window.innerHeight);
      });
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

      const camY = THREE.MathUtils.lerp(yStart, yEnd, currentScroll);
      camera.position.y = camY;
      camera.position.x = reducedMotion ? 0 : currentMouseX * 0.4;
      camera.lookAt(0, camY - 0.35, 0);

      const revealRatio = Math.min(1, 0.42 + currentScroll * 0.65);
      const drawCount =
        Math.floor((totalIndices * revealRatio) / indicesPerSegment) * indicesPerSegment;
      backGeometry.setDrawRange(0, drawCount);
      frontGeometry.setDrawRange(0, drawCount);

      if (!reducedMotion) {
        const rotY = Math.sin(elapsed * 0.35) * 0.03 + currentMouseX * 0.035;
        const rotX = Math.cos(elapsed * 0.28) * 0.018 - currentMouseY * 0.025;
        backGroup.rotation.set(rotX, rotY, 0);
        frontGroup.rotation.set(rotX, rotY, 0);
      }

      backRenderer.render(backScene, camera);
      frontRenderer.render(frontScene, camera);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      backGeometry.dispose();
      frontGeometry.dispose();
      backMat.dispose();
      frontMat.dispose();
      backRenderer.dispose();
      frontRenderer.dispose();
      if (backRenderer.domElement.parentNode === backEl) {
        backEl.removeChild(backRenderer.domElement);
      }
      if (frontRenderer.domElement.parentNode === frontEl) {
        frontEl.removeChild(frontRenderer.domElement);
      }
    };
  }, [variant]);

  return (
    <>
      <div ref={backRef} className="tape-ribbon-canvas is-back" aria-hidden="true" />
      <div ref={frontRef} className="tape-ribbon-canvas is-front" aria-hidden="true" />
    </>
  );
}
