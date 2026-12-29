import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Domain-warped iridescent liquid silk shader (Stripe / Raycast style)
// Zero textures, pure GPU math, smooth Dark <-> Light transition + cursor swirl + click ripple
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform vec2 uRipplePos;
  uniform float uRippleAge;
  uniform float uDark;

  // Smooth hash & 2D value noise
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  // Cosine palette for silky iridescent highlights
  vec3 sheen(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec2 res = max(uResolution, vec2(1.0));
    vec2 uv = gl_FragCoord.xy / res;
    float aspect = res.x / res.y;

    // Centered aspect-corrected coordinates
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);

    // Gentle cursor magnetic swirl / bend
    vec2 toPtr = p - ptr;
    float ptrDist = length(toPtr);
    float influence = exp(-ptrDist * ptrDist * 4.5) * uPointerActive;
    float angle = influence * 0.65;
    float ca = cos(angle);
    float sa = sin(angle);
    p = ptr + mat2(ca, -sa, sa, ca) * toPtr;
    p -= toPtr * influence * 0.14;

    // Click refractive ripple
    vec2 rip = (uRipplePos - 0.5) * vec2(aspect, 1.0);
    float rDist = length(p - rip);
    float rWave = sin((rDist - uRippleAge * 0.85) * 28.0);
    float rEnv = exp(-pow(rDist - uRippleAge * 0.85, 2.0) * 18.0) * exp(-uRippleAge * 1.45);
    float ripple = rWave * rEnv * 0.045;
    p += normalize(p - rip + vec2(0.0001)) * ripple;

    // Shift hero flow slightly right so the headline breathes on the left
    vec2 flow = p * 1.35 + vec2(-0.32, 0.0);
    float t = uTime * 0.16;

    // Double domain warp for silky liquid folds
    vec2 q = vec2(
      fbm(flow + vec2(0.0, t * 0.7)),
      fbm(flow + vec2(4.2, -t * 0.6))
    );
    vec2 r = vec2(
      fbm(flow + 2.4 * q + vec2(1.7, 8.2) + t * 0.45),
      fbm(flow + 2.4 * q + vec2(8.3, 2.8) - t * 0.4)
    );
    float f = fbm(flow + 2.1 * r + vec2(t * 0.25, -t * 0.2));

    // Specular ridge approximation (creates crisp 3D silk folds)
    float ridge = fbm(flow + 2.1 * r + vec2(0.035, 0.035) + vec2(t * 0.25, -t * 0.2));
    float spec = clamp((f - ridge) * 7.5 + 0.5, 0.0, 1.0);
    spec = pow(spec, 2.6);

    // Dark theme palette: Obsidian -> Indigo -> GhostCode Purple (#9187F2) -> Ice Cyan sheen
    vec3 darkBase = vec3(0.025, 0.025, 0.038);
    vec3 darkDeep = vec3(0.075, 0.062, 0.165);
    vec3 darkViolet = vec3(0.569, 0.529, 0.949); // #9187F2
    vec3 darkCyan = vec3(0.49, 0.79, 0.99);

    vec3 darkCol = mix(darkBase, darkDeep, smoothstep(0.18, 0.72, f));
    darkCol = mix(darkCol, darkViolet * 0.88, smoothstep(0.42, 0.88, length(q) * 0.75 + f * 0.35) * 0.72);
    darkCol += darkCyan * spec * 0.22;
    darkCol += darkViolet * pow(clamp(r.x, 0.0, 1.0), 3.0) * 0.28;
    // Soft cursor rim glow
    darkCol += mix(darkViolet, darkCyan, 0.35) * influence * 0.24;
    // Crisp specular ripple highlight
    darkCol += vec3(0.85, 0.84, 1.0) * max(ripple, 0.0) * 5.0;

    // Light theme palette: Pearl White -> Soft Lavender -> GhostCode Violet -> Airy Sky refraction
    vec3 lightBase = vec3(0.978, 0.978, 0.992);
    vec3 lightMist = vec3(0.915, 0.906, 0.985);
    vec3 lightViolet = vec3(0.615, 0.568, 0.955);
    vec3 lightCyan = vec3(0.65, 0.85, 0.99);

    vec3 lightCol = mix(lightBase, lightMist, smoothstep(0.2, 0.78, f));
    lightCol = mix(lightCol, lightViolet, smoothstep(0.48, 0.92, length(q) * 0.7 + f * 0.32) * 0.44);
    lightCol = mix(lightCol, lightCyan, smoothstep(0.55, 0.95, r.y) * 0.22);
    lightCol += vec3(1.0) * spec * 0.26;
    lightCol -= vec3(0.14, 0.17, 0.02) * pow(spec, 3.0) * 0.22;
    lightCol = mix(lightCol, lightViolet, influence * 0.16);
    lightCol += vec3(0.48, 0.42, 0.92) * max(ripple, 0.0) * 3.8;

    vec3 col = mix(lightCol, darkCol, uDark);

    // Subtle left-side calm zone so typography stays razor-sharp
    float textMask = smoothstep(0.05, 0.68, uv.x);
    vec3 calmBg = mix(lightBase, darkBase, uDark);
    col = mix(mix(calmBg, col, 0.52), col, textMask);

    // Subtle iridescent film grain (eliminates banding, adds studio finish)
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 120.0) - 0.5) * 0.022;
    col += grain;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HeroLiquidShader() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    // Full-screen quad
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uPointerActive = gl.getUniformLocation(program, "uPointerActive");
    const uRipplePos = gl.getUniformLocation(program, "uRipplePos");
    const uRippleAge = gl.getUniformLocation(program, "uRippleAge");
    const uDark = gl.getUniformLocation(program, "uDark");

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let width = 1;
    let height = 1;
    let start = performance.now();

    const targetPtr = { x: 0.72, y: 0.5 };
    const currentPtr = { x: 0.72, y: 0.5 };
    let targetActive = 0;
    let currentActive = 0;

    const ripplePos = { x: 0.5, y: 0.5 };
    let rippleStart = -10;

    let currentDark = document.documentElement.classList.contains("dark") ? 1 : 0;

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor((rect?.width || window.innerWidth) * dpr));
      height = Math.max(1, Math.floor((rect?.height || window.innerHeight) * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const parent = canvas.parentElement;

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      targetPtr.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
      targetPtr.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / Math.max(1, rect.height)));
      targetActive = 1;
    };

    const onLeave = () => {
      targetActive = 0;
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      ripplePos.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)));
      ripplePos.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / Math.max(1, rect.height)));
      rippleStart = (performance.now() - start) / 1000;
    };

    resize();
    window.addEventListener("resize", resize);
    parent?.addEventListener("pointermove", onMove);
    parent?.addEventListener("pointerleave", onLeave);
    parent?.addEventListener("pointerdown", onClick);

    const renderFrame = (now) => {
      const elapsed = prefersReduced ? 4.2 : (now - start) / 1000;
      const targetDark = document.documentElement.classList.contains("dark") ? 1 : 0;

      // Smooth damped interpolation
      currentPtr.x += (targetPtr.x - currentPtr.x) * 0.06;
      currentPtr.y += (targetPtr.y - currentPtr.y) * 0.06;
      currentActive += (targetActive - currentActive) * 0.06;
      currentDark += (targetDark - currentDark) * 0.08;

      gl.uniform2f(uResolution, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uPointer, currentPtr.x, currentPtr.y);
      gl.uniform1f(uPointerActive, currentActive);
      gl.uniform2f(uRipplePos, ripplePos.x, ripplePos.y);
      gl.uniform1f(uRippleAge, Math.max(0, (now - start) / 1000 - rippleStart));
      gl.uniform1f(uDark, currentDark);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReduced) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
      parent?.removeEventListener("pointerdown", onClick);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
