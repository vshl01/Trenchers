precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2  uMouse;      // 0..1 NDC
uniform vec2  uRes;
uniform float uScroll;     // 0..1 page progress
uniform float uOpacity;    // fade when whale scene is active
uniform int   uReduced;

// Palette (sRGB)
const vec3 VIOLET = vec3(0.486, 0.361, 1.000); // #7C5CFF
const vec3 CYAN   = vec3(0.133, 0.827, 0.933); // #22D3EE
const vec3 MINT   = vec3(0.078, 0.945, 0.584); // #14F195
const vec3 VOID   = vec3(0.020, 0.024, 0.039); // #05060A

// ---------- 3D Simplex noise (Ashima) ----------
vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod(i, 289.0);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 1.0/7.0;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

// ---------- Oklab blend (perceptual) ----------
vec3 linearToOklab(vec3 c) {
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  float l_ = pow(max(l, 0.0), 1.0/3.0);
  float m_ = pow(max(m, 0.0), 1.0/3.0);
  float s_ = pow(max(s, 0.0), 1.0/3.0);
  return vec3(
    0.2104542553*l_ + 0.7936177850*m_ - 0.0040720468*s_,
    1.9779984951*l_ - 2.4285922050*m_ + 0.4505937099*s_,
    0.0259040371*l_ + 0.7827717662*m_ - 0.8086757660*s_
  );
}
vec3 oklabToLinear(vec3 c) {
  float l_ = c.x + 0.3963377774*c.y + 0.2158037573*c.z;
  float m_ = c.x - 0.1055613458*c.y - 0.0638541728*c.z;
  float s_ = c.x - 0.0894841775*c.y - 1.2914855480*c.z;
  float l = l_*l_*l_;
  float m = m_*m_*m_;
  float s = s_*s_*s_;
  return vec3(
     4.0767416621*l - 3.3077115913*m + 0.2309699292*s,
    -1.2684380046*l + 2.6097574011*m - 0.3413193965*s,
    -0.0041960863*l - 0.7034186147*m + 1.7076147010*s
  );
}
vec3 mixOklab(vec3 a, vec3 b, float t) {
  // Approximate srgb -> linear with gamma 2.2
  vec3 al = pow(a, vec3(2.2));
  vec3 bl = pow(b, vec3(2.2));
  vec3 ol = oklabToLinear(mix(linearToOklab(al), linearToOklab(bl), t));
  return pow(max(ol, 0.0), vec3(1.0/2.2));
}

void main() {
  vec2 uv = vUv;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 p = (uv - 0.5) * aspect;

  float t = uReduced == 1 ? 0.0 : uTime * 0.05;

  // Mouse offset, subtle
  vec2 mp = (uMouse - 0.5) * aspect;

  // Scroll bias: shift center of mass across the page
  float scrollShift = uScroll * 1.2;

  // Three blob fields — violet, cyan, mint
  float n1 = snoise(vec3(p * 1.2 + mp * 0.12, t + 0.0));
  float n2 = snoise(vec3(p * 0.9 - mp * 0.08 + vec2(1.7, -0.3), t * 0.7 + 10.0));
  float n3 = snoise(vec3(p * 1.4 + mp * 0.05 + vec2(-2.1, 1.1), t * 0.6 + 20.0));

  // Distance-from-center falloff to keep blobs coherent
  float r = length(p) * 0.9;

  float f1 = smoothstep(0.0, 1.0, 0.55 + 0.45 * n1 - r * 0.2);
  float f2 = smoothstep(0.0, 1.0, 0.50 + 0.50 * n2 - r * 0.25 + 0.2 * sin(scrollShift * 3.1));
  float f3 = smoothstep(0.0, 1.0, 0.45 + 0.55 * n3 - r * 0.3 + 0.3 * scrollShift);

  // Color accumulation via Oklab lerp (perceptually smooth)
  vec3 col = VOID;
  col = mixOklab(col, VIOLET, f1 * 0.85);
  col = mixOklab(col, CYAN,   f2 * (0.55 + uScroll * 0.35));
  col = mixOklab(col, MINT,   f3 * (0.25 + uScroll * 0.55));

  // Gentle saturation boost (luma-preserving)
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma), col, 1.06);

  // Radial vignette
  float vig = smoothstep(1.35, 0.2, length(p));
  col = mix(VOID, col, vig);

  // Mouse warm spot (very subtle)
  float spot = smoothstep(0.9, 0.0, length(p - mp)) * 0.08;
  col += VIOLET * spot;

  // Subtle hashed noise to break banding
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (grain - 0.5) * 0.008;

  gl_FragColor = vec4(col, uOpacity);
}
