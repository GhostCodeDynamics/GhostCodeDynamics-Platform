// Custom vertex shader for GhostCode Dynamics procedural intelligence core.
// Produces smooth, architectural harmonic breathing with crisp faceted ridges.
export const sculptureVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPointerEnergy;
  uniform float uReveal;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewDir;
  varying float vDisplacement;

  void main() {
    vec3 n = normalize(normal);
    float t = uTime * 0.55;

    // Layered harmonic waves for organic yet engineered precision
    float waveA = sin(n.x * 3.4 + t * 1.1) * cos(n.y * 3.1 - t * 0.8);
    float waveB = sin((n.z * 4.2 + n.y * 2.6) - t * 0.95) * 0.55;
    float waveC = cos((n.x * 5.0 - n.z * 3.8) + t * 0.65) * 0.25;

    // Soft ridge shaping gives metallic light catchers instead of blobby goo
    float combined = (waveA + waveB + waveC) / 1.8;
    float ridge = sign(combined) * pow(abs(combined), 0.78);

    float amp = mix(0.03, 0.135, uReveal) + uPointerEnergy * 0.035;
    float disp = ridge * amp;

    vec3 displaced = position + n * disp;
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);

    vDisplacement = disp;
    vNormal = normalize(mat3(modelMatrix) * n);
    vWorldPos = worldPosition.xyz;
    vViewDir = normalize(cameraPosition - worldPosition.xyz);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;
