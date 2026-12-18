import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { CITRAAHA_ICON_SVG } from '../data/citraahaLogoSvg';
import { computeRevealProgress } from '../utils/scrollytelling';
import {
  classifyLogoShapes,
  computeSvgNormalizationTransform,
  type SvgShapeMetrics,
} from '../utils/svgLogoGeometry';

interface HeroTeardrop3DProps {
  isDark: boolean;
  scrollProgress?: number;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return true;
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const gpu = String(probe.getParameter(param) || '');
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Converts a 2D SVGLoader THREE.Shape (+Y down) into centered, Y-up Three.js world space
 * while ensuring CCW outer contour winding and CW hole winding so FrontSide normals always face outward.
 */
function transformSvgShapeToWorld(
  svgShape: THREE.Shape,
  centerX: number,
  centerY: number,
  scale: number,
  curveSegments = 28,
): { shape: THREE.Shape; points: THREE.Vector2[] } {
  const extracted = svgShape.extractPoints(curveSegments);

  const mapPoint = (p: THREE.Vector2) =>
    new THREE.Vector2((p.x - centerX) * scale, -(p.y - centerY) * scale);

  const outerPts = extracted.shape.map(mapPoint);
  if (outerPts.length > 2 && THREE.ShapeUtils.isClockWise(outerPts)) {
    outerPts.reverse();
  }

  const worldShape = new THREE.Shape(outerPts);

  for (const hole of extracted.holes) {
    const holePts = hole.map(mapPoint);
    if (holePts.length > 2 && !THREE.ShapeUtils.isClockWise(holePts)) {
      holePts.reverse();
    }
    if (holePts.length > 2) {
      worldShape.holes.push(new THREE.Path(holePts));
    }
  }

  return { shape: worldShape, points: outerPts };
}

function translateShape(shape: THREE.Shape, dx: number, dy: number): THREE.Shape {
  const extracted = shape.extractPoints(24);
  const outer = extracted.shape.map((p) => new THREE.Vector2(p.x + dx, p.y + dy));
  const out = new THREE.Shape(outer);
  for (const h of extracted.holes) {
    out.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(p.x + dx, p.y + dy))));
  }
  return out;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 122);
    grad.addColorStop(0, 'rgba(244, 123, 22, 0.26)');
    grad.addColorStop(0.5, 'rgba(30, 90, 168, 0.12)');
    grad.addColorStop(1, 'rgba(13, 37, 63, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export const HeroTeardrop3D: React.FC<HeroTeardrop3DProps> = ({
  isDark,
  scrollProgress = 0,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isDarkRef = useRef(isDark);
  const scrollRef = useRef(scrollProgress);
  const [revealDone, setRevealDone] = useState(false);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 440;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 6.4);
    camera.lookAt(0, -0.04, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Studio environment reflections so crystal glass shell gleams crisply
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    // Three-point studio lighting: warm sunlit key + cool sky fill + crisp glass rim
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0xffedd5, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.55);
    keyLight.position.set(4.0, 5.4, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 1.45);
    rimLight.position.set(-4.6, 2.4, -3.2);
    scene.add(rimLight);

    const backWarmLight = new THREE.PointLight(0xff9e2c, 1.4, 10);
    backWarmLight.position.set(0, -0.2, -2.5);
    scene.add(backWarmLight);

    // Master sculptural SVG-Extruded Crystal Glass + Valencia Juice Group
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // Materials: Optical Crystal Glass Outer Shell + Luminous Cold-Pressed Valencia Juice
    const glassShellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      roughness: 0.04,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      ior: 1.52,
      envMapIntensity: 1.25,
      transparent: true,
      opacity: 0.17,
      depthWrite: false,
      side: THREE.FrontSide,
    });

    const juiceCoreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#DF4A00'),
      emissive: new THREE.Color('#C23F00'),
      emissiveIntensity: 0.52,
      roughness: 0.22,
      metalness: 0.0,
      clearcoat: 0.55,
      clearcoatRoughness: 0.16,
      envMapIntensity: 0.28,
      transparent: true,
      opacity: 0,
    });

    const juiceTopMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F25B00'),
      emissive: new THREE.Color('#CC4600'),
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.0,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
      envMapIntensity: 0.3,
      transparent: true,
      opacity: 0,
    });

    const glassRimEdgeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#FFFFFF'),
      transparent: true,
      depthWrite: false,
      opacity: 0.62,
    });

    const wireRevealMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#F47B16'),
      transparent: true,
      depthWrite: false,
      opacity: 1,
    });

    const cobaltGuideMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#1E5AA8'),
      transparent: true,
      depthWrite: false,
      opacity: 0.42,
    });

    // Track all dynamically extruded geometries for clean disposal on unmount
    const disposableGeos: THREE.BufferGeometry[] = [];
    const wireObjects: THREE.Object3D[] = [];
    const bottomJuiceMeshes: THREE.Mesh[] = [];
    const topJuiceMeshes: THREE.Mesh[] = [];

    // 1. Parse canonical Citraaha SVG directly via Three.js SVGLoader
    const svgLoader = new SVGLoader();
    const parsedSvg = svgLoader.parse(CITRAAHA_ICON_SVG);

    const rawShapes: THREE.Shape[] = [];
    for (const shapePath of parsedSvg.paths) {
      const created = shapePath.toShapes();
      for (const s of created) {
        rawShapes.push(s);
      }
    }

    // Measure raw SVG bounds across all parsed shapes
    let svgMinX = Infinity;
    let svgMaxX = -Infinity;
    let svgMinY = Infinity;
    let svgMaxY = -Infinity;

    for (const s of rawShapes) {
      const pts = s.extractPoints(24).shape;
      for (const p of pts) {
        if (p.x < svgMinX) svgMinX = p.x;
        if (p.x > svgMaxX) svgMaxX = p.x;
        if (p.y < svgMinY) svgMinY = p.y;
        if (p.y > svgMaxY) svgMaxY = p.y;
      }
    }

    const { scale, centerX, centerY } = computeSvgNormalizationTransform(
      {
        minX: Number.isFinite(svgMinX) ? svgMinX : 0,
        maxX: Number.isFinite(svgMaxX) ? svgMaxX : 100,
        minY: Number.isFinite(svgMinY) ? svgMinY : 0,
        maxY: Number.isFinite(svgMaxY) ? svgMaxY : 118,
      },
      3.24,
    );

    // Transform all shapes into Y-up centered world coordinates & gather metrics
    const worldShapes: THREE.Shape[] = [];
    const shapeMetrics: SvgShapeMetrics[] = [];
    let worldMinY = Infinity;
    let worldMaxY = -Infinity;
    let worldMaxAbsX = 0.8;

    rawShapes.forEach((rawShape, idx) => {
      const { shape, points } = transformSvgShapeToWorld(rawShape, centerX, centerY, scale, 32);
      worldShapes.push(shape);

      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const p of points) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
        worldMaxAbsX = Math.max(worldMaxAbsX, Math.abs(p.x));
      }
      worldMinY = Math.min(worldMinY, minY);
      worldMaxY = Math.max(worldMaxY, maxY);

      shapeMetrics.push({
        id: idx,
        minX,
        maxX,
        minY,
        maxY,
        area: Math.abs(THREE.ShapeUtils.area(points)),
      });
    });

    const classified = classifyLogoShapes(shapeMetrics);

    // Calibrated differential bevels preserve the exact curved-cut seam gap between Top A & Bottom C
    // while wrapping every curve cleanly in a uniform translucent crystal glass wall
    const glassExtrude: THREE.ExtrudeGeometryOptions = {
      depth: 0.4,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.024,
      bevelThickness: 0.068,
      curveSegments: 40,
    };

    const juiceExtrude: THREE.ExtrudeGeometryOptions = {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.002,
      bevelThickness: 0.032,
      curveSegments: 36,
    };

    const topShellGroup = new THREE.Group();
    const bottomShellGroup = new THREE.Group();
    const topDotGroup = new THREE.Group();
    const bottomDotGroup = new THREE.Group();
    heroGroup.add(topShellGroup, bottomShellGroup, topDotGroup, bottomDotGroup);

    const topDotBase = new THREE.Vector2(0, 0.05);
    const bottomDotBase = new THREE.Vector2(0, -0.62);
    let hasTopDot = false;
    let hasBottomDot = false;

    for (const part of classified) {
      const shape = worldShapes[part.id];
      if (!shape) continue;

      if (part.role === 'top-dot' || part.role === 'bottom-dot') {
        const targetGroup = part.role === 'top-dot' ? topDotGroup : bottomDotGroup;
        const juiceMat = part.role === 'top-dot' ? juiceTopMat : juiceCoreMat;
        if (part.role === 'top-dot') {
          topDotBase.set(part.centerX, part.centerY);
          hasTopDot = true;
        } else {
          bottomDotBase.set(part.centerX, part.centerY);
          hasBottomDot = true;
        }

        targetGroup.position.set(part.centerX, part.centerY, 0);

        if (part.isCircularDot) {
          const r = Math.max(part.radius, 0.11);
          const dotGlassGeo = new THREE.SphereGeometry(r * 1.18, 28, 28);
          const dotJuiceGeo = new THREE.SphereGeometry(r * 0.88, 24, 24);
          const dotWireGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(r * 1.2, 1));
          disposableGeos.push(dotGlassGeo, dotJuiceGeo, dotWireGeo);

          const dotJuice = new THREE.Mesh(dotJuiceGeo, juiceMat);
          dotJuice.renderOrder = 1;
          const dotGlass = new THREE.Mesh(dotGlassGeo, glassShellMat);
          dotGlass.renderOrder = 3;
          const dotWire = new THREE.LineSegments(dotWireGeo, wireRevealMat);

          targetGroup.add(dotJuice, dotGlass, dotWire);
          wireObjects.push(dotWire);
          if (part.role === 'top-dot') {
            topJuiceMeshes.push(dotJuice);
          } else {
            bottomJuiceMeshes.push(dotJuice);
          }
        } else {
          const localShape = translateShape(shape, -part.centerX, -part.centerY);
          const glassGeo = new THREE.ExtrudeGeometry(localShape, glassExtrude);
          glassGeo.translate(0, 0, -0.22);
          const juiceGeo = new THREE.ExtrudeGeometry(localShape, juiceExtrude);
          juiceGeo.translate(0, 0, -0.15);
          const edgesGeo = new THREE.EdgesGeometry(glassGeo, 22);
          disposableGeos.push(glassGeo, juiceGeo, edgesGeo);

          const juiceMesh = new THREE.Mesh(juiceGeo, juiceMat);
          juiceMesh.renderOrder = 1;
          const glassMesh = new THREE.Mesh(glassGeo, glassShellMat);
          glassMesh.renderOrder = 3;
          const rimLines = new THREE.LineSegments(edgesGeo, glassRimEdgeMat);
          rimLines.renderOrder = 4;
          const wireLines = new THREE.LineSegments(edgesGeo, wireRevealMat);

          targetGroup.add(juiceMesh, glassMesh, rimLines, wireLines);
          wireObjects.push(wireLines);
          if (part.role === 'top-dot') {
            topJuiceMeshes.push(juiceMesh);
          } else {
            bottomJuiceMeshes.push(juiceMesh);
          }
        }
      } else {
        const isTop = part.role === 'top-shell';
        const targetGroup = isTop ? topShellGroup : bottomShellGroup;
        const juiceMat = isTop ? juiceTopMat : juiceCoreMat;

        const glassGeo = new THREE.ExtrudeGeometry(shape, glassExtrude);
        glassGeo.translate(0, 0, -0.2);
        const juiceGeo = new THREE.ExtrudeGeometry(shape, juiceExtrude);
        juiceGeo.translate(0, 0, -0.14);
        const edgesGeo = new THREE.EdgesGeometry(glassGeo, 24);
        disposableGeos.push(glassGeo, juiceGeo, edgesGeo);

        const juiceMesh = new THREE.Mesh(juiceGeo, juiceMat);
        juiceMesh.renderOrder = 1;
        const glassMesh = new THREE.Mesh(glassGeo, glassShellMat);
        glassMesh.renderOrder = 3;
        const rimLines = new THREE.LineSegments(edgesGeo, glassRimEdgeMat);
        rimLines.renderOrder = 4;
        const wireLines = new THREE.LineSegments(edgesGeo, wireRevealMat);

        targetGroup.add(juiceMesh, glassMesh, rimLines, wireLines);
        wireObjects.push(wireLines);
        if (isTop) {
          topJuiceMeshes.push(juiceMesh);
        } else {
          bottomJuiceMeshes.push(juiceMesh);
        }
      }
    }

    // 2. Rising Golden Citrus Micro-Bubbles Suspended Inside the Juice (InstancedMesh)
    const bubbleCount = 18;
    const bubbleGeo = new THREE.SphereGeometry(0.03, 10, 10);
    disposableGeos.push(bubbleGeo);
    const bubbleMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FFE4B5'),
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    });
    const bubblesMesh = new THREE.InstancedMesh(bubbleGeo, bubbleMat, bubbleCount);
    bubblesMesh.frustumCulled = false;
    bubblesMesh.renderOrder = 2;
    const bubbleSeeds = Array.from({ length: bubbleCount }, (_, i) => ({
      phase: (i * 0.37) % 1,
      zOff: ((i % 5) - 2) * 0.032,
      scale: 0.65 + (i % 4) * 0.22,
    }));
    const _dummy = new THREE.Object3D();
    heroGroup.add(bubblesMesh);

    const safeMinY = Number.isFinite(worldMinY) ? worldMinY : -1.6;
    const safeMaxY = Number.isFinite(worldMaxY) ? worldMaxY : 1.6;
    const safeSpanY = Math.max(safeMaxY - safeMinY, 1.5);

    // 3. Delicate Architectural Orbital & Meridian Spline Rings
    const ringGeo = new THREE.RingGeometry(1.62, 1.645, 64);
    disposableGeos.push(ringGeo);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#1E5AA8'),
      transparent: true,
      depthWrite: false,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI * 0.42;
    orbitRing.position.y = -0.28;
    heroGroup.add(orbitRing);

    const arcCurve = new THREE.EllipseCurve(0, -0.04, 1.54, 1.78, 0, Math.PI * 2, false, 0);
    const arcPoints = arcCurve.getPoints(64).map((pt) => new THREE.Vector3(pt.x, pt.y, 0));
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
    disposableGeos.push(arcGeo);
    const meridianArc = new THREE.Line(arcGeo, cobaltGuideMat);
    meridianArc.rotation.y = Math.PI * 0.25;
    heroGroup.add(meridianArc);

    // Contact shadow grounding plane beneath floating glass emblem
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.CircleGeometry(1.5, 32);
    disposableGeos.push(shadowGeo);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0, -2.02, 0);
    scene.add(shadowDisc);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // WebGL context loss/restore guards
    let contextLost = false;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
      tick();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored, false);

    // Pointer interactivity (smooth damped tilt)
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    const handlePointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const startMs = performance.now();
    let lastMs = startMs;
    let frameId = 0;
    let disposed = false;
    let markedComplete = false;
    let tiltX = 0;
    let tiltZ = 0;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function afterDraw(cb: () => void) {
      if (disposed || contextLost) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || contextLost) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed || contextLost) return;
      const now = performance.now();
      const elapsedSec = reducedMotion ? 3.2 : (now - startMs) / 1000;
      const delta = Math.min((now - lastMs) / 1000, 0.1);
      lastMs = now;

      const reveal = computeRevealProgress(elapsedSec, 2.2);
      if (reveal >= 0.99 && !markedComplete) {
        markedComplete = true;
        setRevealDone(true);
      }

      const dark = isDarkRef.current;
      // Theme-tuned crystal glass rim & rich Valencia juice luminance
      glassRimEdgeMat.color.set(dark ? '#D8ECFF' : '#8EB8E5');
      glassRimEdgeMat.opacity = (dark ? 0.52 : 0.62) * THREE.MathUtils.smoothstep(reveal, 0.2, 0.85);
      glassShellMat.opacity = (dark ? 0.15 : 0.18) * THREE.MathUtils.smoothstep(reveal, 0.15, 0.85);

      juiceCoreMat.color.set(dark ? '#E85300' : '#DF4A00');
      juiceTopMat.color.set(dark ? '#FA6400' : '#F25B00');
      ringMat.color.set(dark ? '#4D94FF' : '#1E5AA8');
      cobaltGuideMat.color.set(dark ? '#4D94FF' : '#1E5AA8');
      shadowMat.opacity = dark ? 0.42 : 0.72;

      // 1. Scale up from geometric seed into full sculptural glass emblem
      const scaleVal = 0.28 + 0.72 * reveal;
      heroGroup.scale.setScalar(scaleVal);

      // 2. Unfold upper & lower SVG shells smoothly into exact interlock
      const seamOffset = (1 - reveal) * 0.42;
      topShellGroup.position.y = seamOffset;
      bottomShellGroup.position.y = -seamOffset;

      // 3. Progressive Orange Juice Fill (lower shell fills first, then rises into upper crown + colon dots)
      const bottomFill = THREE.MathUtils.smoothstep(reveal, 0.22, 0.74);
      const topFill = THREE.MathUtils.smoothstep(reveal, 0.42, 0.96);

      juiceCoreMat.opacity = bottomFill * 0.97;
      juiceTopMat.opacity = topFill * 0.96;

      for (const m of bottomJuiceMeshes) {
        m.scale.set(1, 0.35 + 0.65 * bottomFill, 1);
      }
      for (const m of topJuiceMeshes) {
        m.scale.set(1, 0.35 + 0.65 * topFill, 1);
      }

      // Fade construction wireframe cleanly once glass shell & juice fill settle
      const wireOp = Math.max(0, 1 - THREE.MathUtils.smoothstep(reveal, 0.25, 0.88));
      wireRevealMat.opacity = wireOp;
      const showWire = wireOp > 0.02;
      for (const w of wireObjects) {
        w.visible = showWire;
      }
      cobaltGuideMat.opacity = (1 - bottomFill * 0.5) * (dark ? 0.55 : 0.38);

      // 4. Animate rising citrus micro-bubbles inside the SVG juice cavity bounds
      bubbleMat.opacity = topFill * 0.66;
      for (let i = 0; i < bubbleCount; i++) {
        const b = bubbleSeeds[i];
        const cycle = (b.phase + elapsedSec * 0.14) % 1;
        const side = i % 2 === 0 ? -1 : 1;
        const yPos = safeMinY + 0.22 + cycle * (safeSpanY - 0.55);
        const normY = (yPos - safeMinY) / safeSpanY;
        const envelope = Math.sin(Math.min(Math.max(normY, 0.05), 0.95) * Math.PI);
        const xSpread = Math.max(0.18, worldMaxAbsX * 0.76 * Math.pow(envelope, 0.65));
        _dummy.position.set(side * xSpread, yPos, b.zOff);
        _dummy.scale.setScalar(b.scale * topFill);
        _dummy.updateMatrix();
        bubblesMesh.setMatrixAt(i, _dummy.matrix);
      }
      bubblesMesh.instanceMatrix.needsUpdate = true;

      // 5. Scroll-linked colon ":" dot separation foreshadowing Fold 2 (Egypt & South Africa)
      const scrollSep = Math.min(Math.max(scrollRef.current, 0), 1);
      if (hasTopDot) {
        topDotGroup.position.set(
          topDotBase.x - scrollSep * 0.48,
          topDotBase.y - scrollSep * 0.3,
          0,
        );
      }
      if (hasBottomDot) {
        bottomDotGroup.position.set(
          bottomDotBase.x + scrollSep * 0.48,
          bottomDotBase.y - scrollSep * 0.52,
          0,
        );
      }

      // 6. Hypnotic slow axial rotation + gentle float + pointer tilt
      const spinAngle = reducedMotion
        ? 0.28
        : reveal < 1
          ? (1 - reveal) * Math.PI * 1.45
          : (elapsedSec - 2.2) * 0.42;
      tiltX = THREE.MathUtils.damp(tiltX, pointer.y * 0.18, 4.5, delta);
      tiltZ = THREE.MathUtils.damp(tiltZ, -pointer.x * 0.14, 4.5, delta);
      heroGroup.rotation.set(tiltX, spinAngle + pointer.x * 0.24, tiltZ);
      heroGroup.position.y = Math.sin(elapsedSec * 1.35) * 0.055 * bottomFill;

      orbitRing.rotation.z = elapsedSec * 0.26;
      meridianArc.rotation.y = Math.PI * 0.25 - elapsedSec * 0.2;

      renderer.render(scene, camera);

      if (reducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      for (const geo of disposableGeos) {
        geo.dispose();
      }
      shadowTex.dispose();
      envTex.dispose();
      glassShellMat.dispose();
      juiceCoreMat.dispose();
      juiceTopMat.dispose();
      glassRimEdgeMat.dispose();
      wireRevealMat.dispose();
      cobaltGuideMat.dispose();
      bubbleMat.dispose();
      ringMat.dispose();
      shadowMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      data-reveal-complete={revealDone ? 'true' : 'false'}
      className="w-full h-[255px] sm:h-[300px] lg:h-[335px] relative select-none cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D glass-shell Citraaha emblem extruded directly from official SVG filled with cold-pressed Valencia orange juice"
      role="img"
    />
  );
};
