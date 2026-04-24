precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2  uRes;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  float n = hash(uv * uRes + uTime * 60.0);
  // Vignette
  vec2 p = uv - 0.5;
  float vig = smoothstep(0.85, 0.15, length(p));
  float grain = (n - 0.5) * 0.035;
  gl_FragColor = vec4(vec3(grain), 1.0 - vig * 0.55);
}
