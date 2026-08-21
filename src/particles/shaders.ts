/**
 * Particle shaders — one draw call morphs between formations entirely on GPU.
 * position  = formation A · aPositionB = formation B · uMorph blends them.
 * Behaviour overlays (flow / rise / orbit / swirl) are blended by their own
 * uniforms so the same population can become streams, trajectories, swarms…
 */

const SIMPLEX = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(
      i.z+vec4(0.0,i1.z,i2.z,1.0))
      +i.y+vec4(0.0,i1.y,i2.y,1.0))
      +i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

export const PARTICLE_VERT = /* glsl */ `
uniform float uTime;
uniform float uMorph;
uniform float uTurbulence;
uniform float uNoiseScale;
uniform float uSpeed;
uniform float uSize;
uniform float uPixelRatio;
uniform float uRise;
uniform float uFlow;
uniform float uSwirl;
uniform float uOrbit;
uniform float uScatter;
uniform float uVelocity;
uniform float uEnergy;
uniform float uFocusStrength;
uniform float uPointerStrength;
uniform float uPointerMode;
uniform float uSwarmHi;
uniform float uSwarmHiAmt;
uniform float uBloom;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uSecondary;
uniform vec3 uPointer;
uniform vec3 uFocus;
uniform vec3 uAttractors[6];

attribute vec3 aPositionB;
attribute vec3 aSeed;
attribute float aSize;
attribute float aGroup;

varying vec3 vColor;
varying float vAlpha;
varying float vGlow;

${SIMPLEX}

const float TAU = 6.28318530718;

void main() {
  vec3 p = mix(position, aPositionB, uMorph);
  float g = floor(aGroup + 0.5);

  // -- ambient curl drift -------------------------------------------------
  float t = uTime * 0.055 * uSpeed;
  vec3 np = p * uNoiseScale;
  vec3 curl = vec3(
    snoise(np + vec3(t, 0.0, 0.0)),
    snoise(np + vec3(0.0, t + 31.7, 8.3)),
    snoise(np + vec3(-14.2, 4.9, t))
  );
  p += curl * uTurbulence;

  // -- experience: vertical trajectory ------------------------------------
  if (uRise > 0.001) {
    float riseY = mod(p.y + 5.5 + uTime * uSpeed * 0.85 * uRise + aSeed.y * 11.0, 11.0) - 5.5;
    p.y = mix(p.y, riseY, uRise);
  }

  // -- pipeline: directional data streams ----------------------------------
  if (uFlow > 0.001) {
    float lane = floor(aGroup + 0.5);
    float phase = fract(aGroup);
    float span = 21.0;
    float laneSpeed = 2.6 + lane * 0.45;
    float fx = mod(phase * span + uTime * laneSpeed * uSpeed, span) - span * 0.5;
    float fy = -2.1 + lane * 1.4 + sin(fx * 0.55 + uTime * 0.6) * 0.22 + curl.y * 0.25;
    vec3 fp = vec3(fx, fy, p.z);
    p = mix(p, fp, uFlow);
  }

  // -- skills: orbital swarm -----------------------------------------------
  if (uOrbit > 0.001) {
    float orbPhase = fract(aGroup) * TAU + uTime * uSpeed * (0.55 + g * 0.07);
    int gi = int(g);
    vec3 att = uAttractors[gi];
    float ringR = 0.9 + 0.55 * sin(uTime * 0.4 + aSeed.x * TAU) + aSeed.y * 0.9;
    vec3 orb = att + vec3(cos(orbPhase) * ringR * 1.25, sin(orbPhase) * ringR * 0.8, sin(orbPhase * 0.7) * 0.6);
    p = mix(p, orb, uOrbit);
  }

  // -- contact: slow vortex convergence -------------------------------------
  if (uSwirl > 0.001) {
    float rad = length(p.xy) + 0.0001;
    float ang = uTime * uSpeed * 0.22 * uSwirl * (3.4 / max(rad, 1.2));
    float c = cos(ang), s = sin(ang);
    vec3 sp = vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
    sp.xy *= 1.0 - 0.045 * uSwirl * sin(uTime * 0.35);
    p = mix(p, sp, uSwirl);
  }

  // -- projects: focus attraction on hovered row -----------------------------
  vec3 toFocus = uFocus - p;
  float fd = length(toFocus);
  float ff = exp(-fd * fd * 0.10);
  p += toFocus * ff * uFocusStrength;

  // -- pointer force ---------------------------------------------------------
  vec2 toP = uPointer.xy - p.xy;
  float pr2 = dot(toP, toP);
  float pf = exp(-pr2 * 0.42);
  vec2 pdir = normalize(toP + 0.0001);
  float repel = step(uPointerMode, 0.5);
  float attract = step(0.5, uPointerMode) * step(uPointerMode, 1.5);
  p.xy -= pdir * pf * uPointerStrength * (1.15 * repel - 0.85 * attract);

  // -- scroll velocity streaks -------------------------------------------------
  p.x += (aSeed.x - 0.5) * uVelocity * 2.2;

  // -- preloader / footer dispersal --------------------------------------------
  vec3 outDir = normalize(p + vec3(0.001, aSeed.y, 0.001));
  p += outDir * uScatter * (2.0 + aSeed.y * 7.0);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float dist = -mv.z;

  // -- appearance -----------------------------------------------------------
  float glow = pf * step(1.5, uPointerMode) * uPointerStrength * 1.6;
  glow += uEnergy * (0.25 + aSeed.z * 0.4);
  float hi = step(abs(g - uSwarmHi), 0.5) * uSwarmHiAmt * uOrbit;
  glow += hi * 0.9;

  vGlow = glow;
  vAlpha = (1.0 - uScatter * 0.92)
         * mix(0.30, 1.0, smoothstep(17.0, 8.5, dist))
         * (0.22 + 0.38 * aSeed.z)
         + hi * 0.25;

  vec3 col = mix(uColorA, uColorB, uMorph);
  col = mix(col, uSecondary, aSeed.z * 0.38);
  col = mix(col, vec3(1.0), clamp(glow * 0.35, 0.0, 0.5));
  vColor = col;

  float size = uSize * aSize * (1.0 + uEnergy * 0.3 + hi * 0.8 + uScatter * -0.3);
  gl_PointSize = clamp(size * uPixelRatio * (320.0 / max(dist, 0.1)), 0.6, 34.0);
  gl_Position = projectionMatrix * mv;
}
`;

export const PARTICLE_FRAG = /* glsl */ `
precision highp float;

uniform float uOpacity;
uniform float uBloom;

varying vec3 vColor;
varying float vAlpha;
varying float vGlow;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;

  float core = pow(smoothstep(0.5, 0.05, d), 1.7);
  float halo = smoothstep(0.5, 0.13, d) * 0.22 * uBloom;
  float a = (core * 0.8 + halo) * vAlpha * uOpacity;
  if (a < 0.003) discard;

  vec3 col = vColor * (0.52 + core * 0.6 + vGlow * 0.85);
  gl_FragColor = vec4(col * a, a);
}
`;
