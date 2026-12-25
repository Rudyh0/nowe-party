// Bewegende beeldwand: zonnestralen, ringen en lichtpunten, in kleuren die meeleven met het spel.
export const WAND = `uniform float t, stand; uniform vec3 a, b, c; varying vec2 vU;
void main(){ vec2 p = vec2((vU.x - 0.5) * 3.4, vU.y - 0.34); float r = length(p), h = atan(p.y, p.x); float st = smoothstep(-0.06, 0.06, sin(h * 12.0 + t * 0.55)); vec3 k = mix(a, b, st * (0.35 + 0.65 * smoothstep(0.0, 1.5, r)));
 float ring = smoothstep(0.86, 1.0, sin(r * 13.0 - t * 3.2)); k += c * ring * 0.5 * smoothstep(1.9, 0.2, r); k += c * exp(-r * 2.6) * (0.75 + 0.25 * sin(t * 2.4));
 vec2 g = vU * vec2(84.0, 26.0); vec2 q = fract(g) - 0.5; float d = smoothstep(0.46, 0.3, length(q)); vec2 id = floor(g); float fl = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453); k += c * step(0.965, fl) * (0.5 + 0.5 * sin(t * 5.0 + fl * 90.0)) * 1.4 * d; k *= 0.34 + 0.85 * d;
 gl_FragColor = vec4(k, 1.0);
 #include <colorspace_fragment>
}`;
export const UV = 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
