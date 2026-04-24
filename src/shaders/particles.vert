precision highp float;

attribute vec3 aOffset;
attribute float aSeed;

uniform float uTime;
uniform vec2  uMouse;     // NDC -1..1
uniform float uShock;     // 0..1 ripple strength
uniform vec2  uShockOrigin;

varying float vAlpha;
varying float vProximity;

void main() {
  vec3 pos = aOffset;

  // Slow drift
  float t = uTime * 0.05;
  pos.x += sin(t + aSeed * 6.283) * 0.08;
  pos.y += cos(t * 0.8 + aSeed * 6.283) * 0.06;
  pos.z += sin(t * 0.6 + aSeed * 3.1) * 0.12;

  // Cursor gentle repel
  vec2 toMouse = pos.xy - uMouse;
  float d = length(toMouse);
  float rep = smoothstep(0.9, 0.0, d) * 0.18;
  pos.xy += normalize(toMouse + 0.0001) * rep;

  // Shockwave ripple
  float dShock = distance(pos.xy, uShockOrigin);
  float wave = sin(dShock * 6.0 - uTime * 3.0) * exp(-dShock * 1.2);
  pos.xy += normalize(pos.xy - uShockOrigin + 0.0001) * wave * uShock * 0.1;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Size by depth, slight boost near cursor
  float depthScale = 120.0 / max(-mvPosition.z, 0.5);
  float mouseBoost = smoothstep(0.5, 0.0, d) * 1.4;
  gl_PointSize = (0.6 + mouseBoost) * depthScale * (0.8 + 0.4 * aSeed);

  vAlpha = 0.35 + 0.4 * aSeed + mouseBoost * 0.4;
  vProximity = mouseBoost;
}
