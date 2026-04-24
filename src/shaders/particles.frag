precision highp float;

varying float vAlpha;
varying float vProximity;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  float disc = smoothstep(0.5, 0.0, d);
  disc *= disc;

  vec3 baseCol = vec3(0.486, 0.361, 1.000);      // violet
  vec3 hotCol  = vec3(0.402, 0.906, 0.976);      // cyan-hi
  vec3 col = mix(baseCol, hotCol, vProximity);

  gl_FragColor = vec4(col * disc, disc * vAlpha);
}
