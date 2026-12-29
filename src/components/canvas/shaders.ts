// Custom GLSL shaders for "The System Builder" — Ultra-high-end Cinematic Atmosphere with Light/Dark Mode

export const cyberNebulaVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

export const cyberNebulaFragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uProgress;
  uniform float uIsLight;
  varying vec2 vUv;

  mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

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
    mat2 r = rot(0.37);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = r * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 st = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
    st += uMouse * 0.04;
    float t = uTime * 0.04;

    vec2 q = vec2(fbm(st + vec2(t * 0.2, -t * 0.15)), fbm(st + vec2(-t * 0.15, t * 0.1)));
    vec2 r = vec2(fbm(st + 1.6 * q + vec2(1.7, 9.2) + 0.15 * t), fbm(st + 1.6 * q + vec2(8.3, 2.8) - 0.126 * t));
    float f = fbm(st + 2.2 * r);

    // Dark Mode Palette (Obsidian / Cosmic Sapphire)
    vec3 darkVoid    = vec3(0.008, 0.015, 0.032);
    vec3 darkSapphire= vec3(0.024, 0.075, 0.160);
    vec3 darkTwilight= vec3(0.060, 0.045, 0.140);
    vec3 darkCyan    = vec3(0.000, 0.850, 0.950);
    vec3 darkEmerald = vec3(0.000, 0.920, 0.550);

    // Light Mode Palette (Alabaster Titanium / Ethereal Sky)
    vec3 lightVoid    = vec3(0.957, 0.965, 0.984);
    vec3 lightSapphire= vec3(0.880, 0.935, 0.990);
    vec3 lightTwilight= vec3(0.930, 0.910, 0.975);
    vec3 lightCyan    = vec3(0.010, 0.520, 0.880);
    vec3 lightEmerald = vec3(0.020, 0.680, 0.440);

    vec3 baseVoid     = mix(darkVoid, lightVoid, uIsLight);
    vec3 baseSapphire = mix(darkSapphire, lightSapphire, uIsLight);
    vec3 baseTwilight = mix(darkTwilight, lightTwilight, uIsLight);
    vec3 baseCyan     = mix(darkCyan, lightCyan, uIsLight);
    vec3 baseEmerald  = mix(darkEmerald, lightEmerald, uIsLight);

    vec3 color = mix(baseVoid, baseSapphire, smoothstep(0.1, 0.7, f));
    color = mix(color, baseTwilight, smoothstep(0.35, 0.85, q.x * q.y * 2.0));
    
    float filament = pow(max(0.0, f - 0.25), 3.2);
    float glowMultiplier = mix(0.35, 0.18, uIsLight);
    color += baseCyan * filament * glowMultiplier;
    color += baseEmerald * pow(max(0.0, r.y - 0.3), 3.8) * (glowMultiplier * 0.65);

    float centerGlow = 1.0 - smoothstep(0.0, 1.25, length(st));
    color += baseCyan * centerGlow * mix(0.08, 0.04, uIsLight);

    // Stars / motes
    float starGrid = hash(floor(st * 180.0) + sin(t * 0.5));
    if (starGrid > 0.993) {
      float twinkle = sin(uTime * 2.0 + starGrid * 100.0) * 0.5 + 0.5;
      vec3 starCol = mix(vec3(0.9, 0.95, 1.0), vec3(0.2, 0.3, 0.45), uIsLight);
      color += starCol * twinkle * 0.35;
    }

    float dist = length(vUv - 0.5);
    float vignette = smoothstep(0.95, 0.25, dist);
    color = mix(color, color * vignette, mix(1.0, 0.7, uIsLight));

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const signalLineVertexShader = `
  uniform float uTime;
  uniform float uProgress;
  attribute float aSpeed;
  attribute float aOffset;
  varying vec2 vUv;
  varying float vSignal;

  void main() {
    vUv = uv;
    float phase = fract(uTime * aSpeed + aOffset);
    vSignal = smoothstep(0.0, 0.15, 1.0 - abs(uv.x - phase) * 8.0);
    
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const signalLineFragmentShader = `
  uniform vec3 uColor;
  varying vec2 vUv;
  varying float vSignal;

  void main() {
    vec3 base = uColor * 0.35;
    vec3 pulse = vec3(1.0) * vSignal;
    gl_FragColor = vec4(base + pulse, 0.85);
  }
`;

export const coreEnergyVertexShader = `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    
    float displacement = sin(position.x * 2.5 + uTime * 1.5) * 
                         cos(position.y * 2.5 + uTime * 1.5) * 
                         sin(position.z * 2.5 + uTime * 1.5) * 0.08;
                         
    vec3 newPos = position + normal * displacement;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
  }
`;

export const coreEnergyFragmentShader = `
  uniform float uTime;
  uniform vec3 uBaseColor;
  uniform vec3 uPulseColor;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 viewDir = normalize(-vPosition);
    float fresnel = pow(1.0 - max(0.0, dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.0);
    
    float pulse = sin(uTime * 2.0) * 0.5 + 0.5;
    vec3 color = mix(uBaseColor, uPulseColor, pulse * 0.5 + fresnel * 0.8);
    
    gl_FragColor = vec4(color, 0.75 + fresnel * 0.25);
  }
`;

export const particleGraphVertexShader = `
  uniform float uTime;
  uniform float uProgress;
  uniform float uIsLight;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aTargetPosition;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec3 pos = mix(position, aTargetPosition, uProgress);
    
    pos.x += sin(uTime * 0.6 + aPhase) * 0.12;
    pos.y += cos(uTime * 0.8 + aPhase) * 0.15;
    pos.z += sin(uTime * 0.5 + aPhase * 2.0) * 0.12;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    
    float pulse = sin(uTime * 1.8 + aPhase) * 0.5 + 0.5;
    vAlpha = 0.45 + pulse * 0.55;
    
    vec3 darkC = mix(vec3(0.0, 0.9, 1.0), vec3(0.0, 0.96, 0.62), pulse);
    vec3 lightC = mix(vec3(0.01, 0.52, 0.88), vec3(0.02, 0.68, 0.44), pulse);
    vColor = mix(darkC, lightC, uIsLight);

    gl_PointSize = (aSize * (0.9 + pulse * 0.4)) * (300.0 / -mvPos.z);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const particleGraphFragmentShader = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = 1.0 - smoothstep(0.0, 0.5, dist);
    gl_FragColor = vec4(vColor, vAlpha * glow);
  }
`;

export const starDustVertexShader = `
  uniform float uTime;
  uniform float uIsLight;
  attribute float aSize;
  attribute float aSpeed;
  attribute float aTwinkle;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.15 * aSpeed + aTwinkle * 6.28) * 1.8;
    pos.x += cos(uTime * 0.12 * aSpeed + aTwinkle * 3.14) * 1.2;
    pos.z += sin(uTime * 0.08 * aSpeed + aTwinkle * 4.71) * 1.4;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    
    float twinkle = sin(uTime * (1.2 + aTwinkle * 2.0) + aTwinkle * 10.0) * 0.5 + 0.5;
    vAlpha = 0.2 + twinkle * 0.65;
    
    vec3 darkTwinkle = mix(vec3(0.75, 0.85, 1.0), vec3(0.0, 0.94, 0.98), twinkle);
    vec3 lightTwinkle = mix(vec3(0.2, 0.35, 0.5), vec3(0.01, 0.55, 0.8), twinkle);
    vColor = mix(darkTwinkle, lightTwinkle, uIsLight);

    gl_PointSize = aSize * (320.0 / -mvPos.z);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const starDustFragmentShader = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vColor, vAlpha * glow);
  }
`;

export const gridFloorVertexShader = `
  varying vec3 vWorldPosition;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const gridFloorFragmentShader = `
  uniform float uTime;
  uniform vec3 uGridColor;
  uniform float uProgress;
  uniform float uIsLight;
  varying vec3 vWorldPosition;
  varying vec2 vUv;

  void main() {
    vec2 coord = vWorldPosition.xz * 0.2;
    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float line = min(grid.x, grid.y);
    float c = 1.0 - min(line, 1.0);

    vec2 subCoord = vWorldPosition.xz * 1.0;
    vec2 subGrid = abs(fract(subCoord - 0.5) - 0.5) / fwidth(subCoord);
    float subLine = min(subGrid.x, subGrid.y);
    float subC = 1.0 - min(subLine, 1.0);

    float dist = length(vWorldPosition.xz);
    float fade = smoothstep(65.0, 4.0, dist);

    float wave = fract(dist * 0.05 - uTime * 0.25);
    float pulse = smoothstep(0.94, 1.0, 1.0 - abs(wave - 0.5) * 2.0);

    vec3 activeGridColor = mix(uGridColor, vec3(0.01, 0.45, 0.75), uIsLight);
    vec3 baseColor = activeGridColor * (c * 0.35 + subC * 0.08 + pulse * 0.35);
    
    float intersection = c * subC;
    vec3 accentColor = mix(vec3(0.0, 0.95, 0.6), vec3(0.02, 0.65, 0.4), uIsLight);
    baseColor += accentColor * intersection * 0.4;

    float alpha = (c * 0.22 + subC * 0.06 + pulse * 0.25) * fade;
    gl_FragColor = vec4(baseColor, alpha);
  }
`;
