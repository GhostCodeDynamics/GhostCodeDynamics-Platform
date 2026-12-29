// Custom fragment shader for obsidian-chrome core with thin-film purple iridescence
// and subtle internal energy contour lines.
export const sculptureFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform vec3 uKeyLightDir;
  uniform vec3 uAccentColor;
  uniform float uDark;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vDisplacement;

  // Cosine iridescence curve tuned for GhostCode purple (#9187F2) + cool silver
  vec3 iridescence(float angle) {
    vec3 a = vec3(0.46, 0.44, 0.72);
    vec3 b = vec3(0.36, 0.34, 0.28);
    vec3 c = vec3(1.0, 0.92, 0.75);
    vec3 d = vec3(0.62, 0.56, 0.24);
    return a + b * cos(6.28318 * (c * angle + d));
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);
    vec3 L = normalize(uKeyLightDir);
    vec3 H = normalize(L + V);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float ndotl = max(dot(N, L), 0.0);

    // Schlick Fresnel for crisp metallic edge glow
    float fresnel = pow(1.0 - ndotv, 3.2);
    float sharpRim = pow(1.0 - ndotv, 6.0);

    // Dual specular highlights (tight metallic + broad satin)
    float specSharp = pow(max(dot(N, H), 0.0), 84.0);
    float specBroad = pow(max(dot(N, H), 0.0), 14.0);

    // Secondary cool-white fill light from upper-right
    vec3 L2 = normalize(vec3(0.65, 0.75, 0.45));
    vec3 H2 = normalize(L2 + V);
    float specFill = pow(max(dot(N, H2), 0.0), 42.0);

    // Subtle thin-film iridescent shift
    vec3 film = iridescence(ndotv * 0.75 + vDisplacement * 2.4 + uTime * 0.08);

    // Precision architectural contour pulse across the core
    float contourWave = sin(vWorldPos.y * 12.0 - uTime * 1.45 + vDisplacement * 14.0);
    float contour = smoothstep(0.92, 0.995, contourWave) * (0.28 + fresnel * 0.72);

    // Obsidian base (adapts slightly in light theme so core still feels sleek)
    vec3 darkObsidian = vec3(0.032, 0.032, 0.046);
    vec3 lightObsidian = vec3(0.10, 0.10, 0.145);
    vec3 baseColor = mix(lightObsidian, darkObsidian, uDark);

    vec3 col = baseColor;
    col += baseColor * ndotl * 0.65;
    col += uAccentColor * specBroad * 0.42;
    col += mix(vec3(1.0), film, 0.45) * specSharp * 1.15;
    col += vec3(0.92, 0.93, 1.0) * specFill * 0.55;
    col += mix(uAccentColor, film, 0.52) * fresnel * 0.85;
    col += vec3(0.95, 0.94, 1.0) * sharpRim * 0.58;
    col += uAccentColor * contour * 0.55;

    // Gentle reveal fade so Stage 2-3 feels cinematic
    float alpha = clamp(uReveal * 1.15, 0.0, 1.0);
    col *= mix(0.25, 1.0, alpha);

    gl_FragColor = vec4(col, alpha);
  }
`;
