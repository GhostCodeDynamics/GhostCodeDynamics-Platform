import * as THREE from "three";
import { sculptureVertexShader } from "./shaders/sculpture.vert.js";
import { sculptureFragmentShader } from "./shaders/sculpture.frag.js";

/**
 * Generates a procedural studio lightbox environment via PMREMGenerator.
 * Gives black-chrome and brushed-metal surfaces sharp, authentic reflections
 * with zero external HDR downloads.
 */
function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#07070c");

  const makePanel = (color, intensity, size, position, rotation) => {
    const geo = new THREE.PlaneGeometry(size[0], size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(position[0], position[1], position[2]);
    if (rotation) mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
    envScene.add(mesh);
    return { geo, mat };
  };

  const tempDisposables = [
    // Overhead cool-white softbox strip
    makePanel("#ffffff", 4.2, [10, 2.2], [0, 6.5, 1.5], [Math.PI / 2, 0, 0]),
    // Primary GhostCode purple vertical rim light (left)
    makePanel("#9187f2", 5.2, [2.4, 9], [-6.5, 1.0, 2.5], [0, Math.PI / 2.6, 0]),
    // Secondary crisp ice-white rim bar (right)
    makePanel("#e8ecff", 3.6, [1.8, 8], [6.5, 1.5, 1.5], [0, -Math.PI / 2.4, 0]),
    // Rear lavender backlight for depth silhouette
    makePanel("#7c6ff0", 2.8, [9, 3], [0, -0.5, -7.5], [0, 0, 0]),
    // Subtle dark floor bounce strip
    makePanel("#232136", 1.2, [14, 14], [0, -6.5, 0], [-Math.PI / 2, 0, 0]),
  ];

  const envRT = pmrem.fromScene(envScene, 0.035);

  for (const item of tempDisposables) {
    item.geo.dispose();
    item.mat.dispose();
  }
  pmrem.dispose();

  return envRT;
}

/**
 * Determines rendering complexity tier based on viewport width.
 */
function getTier(width) {
  if (width < 768) {
    return { detail: 2, ringSegs: 72, blades: 8, maxDpr: 1.25, showLattice: true, mobile: true };
  }
  if (width < 1024) {
    return { detail: 3, ringSegs: 96, blades: 10, maxDpr: 1.5, showLattice: true, mobile: false };
  }
  return { detail: 4, ringSegs: 128, blades: 14, maxDpr: 1.75, showLattice: true, mobile: false };
}

/**
 * Initializes the native Three.js hero sculpture scene.
 * Completely independent from React state updates so frames stay buttery smooth.
 */
export function createHeroScene(container, options = {}) {
  const { onReady, onError, reducedMotion = false } = options;

  let width = Math.max(1, container.clientWidth || 640);
  let height = Math.max(1, container.clientHeight || 640);
  const tier = getTier(window.innerWidth);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !tier.mobile,
      alpha: true,
      powerPreference: "high-performance",
      stencil: false,
    });
  } catch (err) {
    onError?.(err);
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tier.maxDpr));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
  camera.position.set(0, 0.12, tier.mobile ? 7.6 : 6.4);

  // Bake procedural studio reflections once
  const envRT = createStudioEnvironment(renderer);
  scene.environment = envRT.texture;

  // Lighting rig — subtle, directional, high-contrast
  const ambientLight = new THREE.AmbientLight("#1c1a2e", 0.75);
  scene.add(ambientLight);

  const keyLight = new THREE.PointLight("#9187f2", 26, 22, 1.8);
  keyLight.position.set(-3.4, 2.2, 3.8);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight("#f4f5ff", 2.4);
  rimLight.position.set(4.5, 4.0, 2.8);
  scene.add(rimLight);

  const backLight = new THREE.PointLight("#b6afff", 14, 18, 2.0);
  backLight.position.set(1.2, -2.8, -3.5);
  scene.add(backLight);

  // Root group for smooth pointer/scroll choreography
  const root = new THREE.Group();
  scene.add(root);

  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };

  // --- Layer 1: Central Generative Obsidian-Iridescent Core ---
  const coreGeo = track(new THREE.IcosahedronGeometry(1.02, tier.detail));
  const coreUniforms = {
    uTime: { value: 0 },
    uPointerEnergy: { value: 0 },
    uReveal: { value: reducedMotion ? 1 : 0 },
    uKeyLightDir: { value: new THREE.Vector3(-0.6, 0.45, 0.7).normalize() },
    uAccentColor: { value: new THREE.Color("#9187f2") },
    uDark: { value: document.documentElement.classList.contains("dark") ? 1 : 0 },
  };

  const coreMat = track(
    new THREE.ShaderMaterial({
      vertexShader: sculptureVertexShader,
      fragmentShader: sculptureFragmentShader,
      uniforms: coreUniforms,
      transparent: true,
    })
  );
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  root.add(coreMesh);

  // --- Layer 2: Machined Black-Chrome Architectural Armature ---
  const blackChromeMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b0b11"),
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.55,
      iridescenceIOR: 1.38,
      envMapIntensity: 1.8,
    })
  );

  const brushedVioletMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c9c4ff"),
      metalness: 0.92,
      roughness: 0.22,
      emissive: new THREE.Color("#4f43cc"),
      emissiveIntensity: 0.22,
      envMapIntensity: 1.4,
    })
  );

  const outerGroup = new THREE.Group();
  const midGroup = new THREE.Group();
  const innerGroup = new THREE.Group();
  root.add(outerGroup, midGroup, innerGroup);

  // Outer machined gimbal ring (flattened elliptical profile)
  const outerRingGeo = track(new THREE.TorusGeometry(1.78, 0.042, 24, tier.ringSegs));
  const outerRing = new THREE.Mesh(outerRingGeo, blackChromeMat);
  outerRing.scale.set(1.06, 0.96, 1.4);
  outerGroup.add(outerRing);

  // Precision radial titanium blades mounted around the outer gimbal
  const bladeGeo = track(new THREE.BoxGeometry(0.16, 0.032, 0.085));
  for (let i = 0; i < tier.blades; i++) {
    const angle = (i / tier.blades) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, i % 3 === 0 ? brushedVioletMat : blackChromeMat);
    const rx = Math.cos(angle) * 1.88;
    const ry = Math.sin(angle) * 1.71;
    blade.position.set(rx, ry, 0);
    blade.rotation.z = angle;
    blade.rotation.y = 0.28;
    outerGroup.add(blade);
  }

  outerGroup.rotation.set(0.46, 0.28, -0.34);

  // Mid counter-angled black chrome rail + paired fine silver halo
  const midRingGeo = track(new THREE.TorusGeometry(1.5, 0.028, 20, tier.ringSegs));
  const midRing = new THREE.Mesh(midRingGeo, blackChromeMat);
  midRing.scale.set(1.0, 1.04, 1.6);
  midGroup.add(midRing);

  const midHairlineGeo = track(new THREE.TorusGeometry(1.56, 0.008, 12, tier.ringSegs));
  const midHairline = new THREE.Mesh(midHairlineGeo, brushedVioletMat);
  midGroup.add(midHairline);
  midGroup.rotation.set(-0.62, 0.58, 0.22);

  // Inner precision ring
  const innerRingGeo = track(new THREE.TorusGeometry(1.28, 0.016, 16, tier.ringSegs));
  const innerRing = new THREE.Mesh(innerRingGeo, brushedVioletMat);
  innerGroup.add(innerRing);
  innerGroup.rotation.set(1.12, -0.38, 0.65);

  // --- Layer 3: Geodesic Interconnected Lattice + Micro-Beacons ---
  let latticeGroup = null;
  const beaconMeshes = [];
  if (tier.showLattice) {
    latticeGroup = new THREE.Group();
    const latticeSourceGeo = track(new THREE.IcosahedronGeometry(1.42, 1));
    const edgesGeo = track(new THREE.EdgesGeometry(latticeSourceGeo));
    const lineMat = track(
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#9187f2"),
        transparent: true,
        opacity: 0.22,
      })
    );
    const latticeLines = new THREE.LineSegments(edgesGeo, lineMat);
    latticeGroup.add(latticeLines);

    // Extract unique vertices for precision octahedral signal nodes
    const posAttr = latticeSourceGeo.attributes.position;
    const seen = new Set();
    const nodeGeo = track(new THREE.OctahedronGeometry(0.032, 0));

    for (let i = 0; i < posAttr.count && beaconMeshes.length < 18; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const nodeMat = track(
        new THREE.MeshBasicMaterial({
          color: beaconMeshes.length % 3 === 0 ? "#ffffff" : "#9187f2",
          transparent: true,
          opacity: 0.55,
        })
      );
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(vx, vy, vz);
      node.userData.phase = beaconMeshes.length * 0.65;
      latticeGroup.add(node);
      beaconMeshes.push(node);
    }

    root.add(latticeGroup);
  }

  // Interactive & lifecycle state
  const pointerTarget = { x: 0, y: 0 };
  const pointerSmooth = { x: 0, y: 0 };
  let scrollProgress = 0;
  let revealProgress = reducedMotion ? 1 : 0;
  let isVisible = true;
  let isTabVisible = !document.hidden;
  let rafId = 0;
  let disposed = false;
  const startTime = performance.now();

  const onPointerMove = (e) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    pointerTarget.x = Math.max(-1, Math.min(1, nx));
    pointerTarget.y = Math.max(-1, Math.min(1, ny));
  };

  const onScroll = () => {
    const max = Math.max(1, window.innerHeight);
    scrollProgress = Math.max(0, Math.min(1.4, window.scrollY / max));
  };

  const onVisibilityChange = () => {
    isTabVisible = !document.hidden;
    if (isTabVisible && isVisible && !rafId && !disposed && !reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const onContextLost = (e) => {
    e.preventDefault();
    cancelAnimationFrame(rafId);
    rafId = 0;
    onError?.(new Error("WebGL context lost"));
  };

  const resize = () => {
    if (disposed) return;
    width = Math.max(1, container.clientWidth || 1);
    height = Math.max(1, container.clientHeight || 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    if (reducedMotion) renderSingle(2.4);
  };

  const renderSingle = (elapsed) => {
    const isDark = document.documentElement.classList.contains("dark") ? 1 : 0;

    // Smooth cinematic reveal (0 -> 1 over ~1.4s)
    if (!reducedMotion && revealProgress < 1) {
      revealProgress = Math.min(1, revealProgress + 0.016);
    }
    const easedReveal = 1 - Math.pow(1 - revealProgress, 3);

    // Smooth physical damping for pointer response
    pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.045;
    pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.045;
    const energy = Math.min(1, Math.hypot(pointerSmooth.x, pointerSmooth.y));

    // Update core shader uniforms
    coreUniforms.uTime.value = elapsed;
    coreUniforms.uReveal.value = easedReveal;
    coreUniforms.uPointerEnergy.value = energy * easedReveal;
    coreUniforms.uDark.value += (isDark - coreUniforms.uDark.value) * 0.08;

    // Interactive key light follows cursor gently across chrome edges
    keyLight.position.x = -2.2 + pointerSmooth.x * 3.8;
    keyLight.position.y = 1.6 - pointerSmooth.y * 2.6;
    coreUniforms.uKeyLightDir.value.copy(keyLight.position).normalize();

    // Scale-in during Stage 2–3 reveal
    const s = 0.84 + easedReveal * 0.16;
    root.scale.setScalar(s);

    // Calm, deliberate motion + subtle pointer tilt + scroll elevation
    root.rotation.y = elapsed * 0.09 + pointerSmooth.x * 0.34 * easedReveal;
    root.rotation.x = pointerSmooth.y * 0.22 * easedReveal - scrollProgress * 0.25;
    root.position.y = Math.sin(elapsed * 0.45) * 0.065 + scrollProgress * 0.42;

    // Counter-rotating machined orbital layers + subtle scroll expansion
    const spread = 1 + scrollProgress * 0.12;
    outerGroup.scale.setScalar(spread);
    outerGroup.rotation.z = -0.34 + elapsed * 0.06;
    outerGroup.rotation.y = 0.28 - elapsed * 0.04;

    midGroup.rotation.x = -0.62 - elapsed * 0.08;
    midGroup.rotation.z = 0.22 + elapsed * 0.05;

    innerGroup.rotation.y = -0.38 + elapsed * 0.12;
    innerGroup.rotation.x = 1.12 + elapsed * 0.05;

    if (latticeGroup) {
      latticeGroup.rotation.y = -elapsed * 0.075;
      latticeGroup.rotation.z = elapsed * 0.03;
      for (const node of beaconMeshes) {
        const pulse = 0.35 + 0.65 * Math.pow(Math.sin(elapsed * 1.4 + node.userData.phase) * 0.5 + 0.5, 2);
        node.material.opacity = pulse * 0.82 * easedReveal;
        const ns = 0.82 + pulse * 0.48;
        node.scale.setScalar(ns);
      }
    }

    // Controlled camera depth parallax on scroll
    camera.position.z = (tier.mobile ? 7.6 : 6.4) + scrollProgress * 1.15;
    camera.position.x = pointerSmooth.x * 0.22 * easedReveal;
    camera.position.y = 0.12 - pointerSmooth.y * 0.15 * easedReveal;
    camera.lookAt(0, root.position.y * 0.35, 0);

    renderer.render(scene, camera);
  };

  const tick = (now) => {
    if (disposed || !isVisible || !isTabVisible) {
      rafId = 0;
      return;
    }
    const elapsed = (now - startTime) / 1000;
    renderSingle(elapsed);
    rafId = requestAnimationFrame(tick);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && isTabVisible && !rafId && !disposed && !reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    },
    { threshold: 0.02 }
  );
  intersectionObserver.observe(container);

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  renderer.domElement.addEventListener("webglcontextlost", onContextLost);

  // Render first frame immediately and notify ready
  renderSingle(reducedMotion ? 2.4 : 0);
  onReady?.();

  if (!reducedMotion) {
    rafId = requestAnimationFrame(tick);
  }

  return {
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      for (const item of disposables) {
        if (item && typeof item.dispose === "function") item.dispose();
      }
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
