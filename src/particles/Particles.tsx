import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { engine } from "./engine";
import { PARTICLE_FRAG, PARTICLE_VERT } from "./shaders";

export function Particles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const { viewport, size } = useThree();

  const { geometry, material, attrs } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const targetAttr = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const seedAttr = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    const sizeAttr = new THREE.BufferAttribute(new Float32Array(count), 1);
    const groupAttr = new THREE.BufferAttribute(new Float32Array(count), 1);
    geo.setAttribute("position", posAttr);
    geo.setAttribute("aPositionB", targetAttr);
    geo.setAttribute("aSeed", seedAttr);
    geo.setAttribute("aSize", sizeAttr);
    geo.setAttribute("aGroup", groupAttr);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);

    // stable per-particle seeds
    const seed = seedAttr.array as Float32Array;
    for (let i = 0; i < seed.length; i++) seed[i] = Math.random();

    const mat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uTurbulence: { value: 0 },
        uNoiseScale: { value: 0.55 },
        uSpeed: { value: 0.4 },
        uSize: { value: 1 },
        uPixelRatio: { value: 1 },
        uRise: { value: 0 },
        uFlow: { value: 0 },
        uSwirl: { value: 0 },
        uOrbit: { value: 0 },
        uScatter: { value: 1 },
        uVelocity: { value: 0 },
        uEnergy: { value: 0 },
        uFocusStrength: { value: 0 },
        uPointerStrength: { value: 0 },
        uPointerMode: { value: 0 },
        uSwarmHi: { value: -1 },
        uSwarmHiAmt: { value: 0 },
        uBloom: { value: 1 },
        uOpacity: { value: 0 },
        uColorA: { value: new THREE.Color("#45E6FF") },
        uColorB: { value: new THREE.Color("#45E6FF") },
        uSecondary: { value: new THREE.Color("#9adef0") },
        uPointer: { value: new THREE.Vector3(100, 100, 0) },
        uFocus: { value: new THREE.Vector3(0, 0, 0) },
        uAttractors: {
          value: [
            new THREE.Vector3(-5.6, 2.6, -0.6),
            new THREE.Vector3(0, 3.1, 0.4),
            new THREE.Vector3(5.6, 2.4, -0.5),
            new THREE.Vector3(-5.2, -2.4, 0.5),
            new THREE.Vector3(0.4, -2.9, -0.4),
            new THREE.Vector3(5.4, -2.6, 0.6),
          ],
        },
      },
    });
    return {
      geometry: geo,
      material: mat,
      attrs: { position: posAttr, target: targetAttr, sizes: sizeAttr, groups: groupAttr },
    };
  }, [count]);

  useEffect(() => {
    const adapt = (attr: THREE.BufferAttribute) => ({
      get array() {
        return attr.array as Float32Array;
      },
      set needsUpdate(v: boolean) {
        attr.needsUpdate = v;
      },
    });
    engine.attach({
      position: adapt(attrs.position),
      target: adapt(attrs.target),
      sizes: adapt(attrs.sizes),
      groups: adapt(attrs.groups),
      count,
    });
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material, attrs, count]);

  const timeRef = useRef(0);
  const fpsRef = useRef({ frames: 0, elapsed: 0, degraded: 0 });

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    timeRef.current += dt;
    engine.update(dt);

    const s = engine.state;
    const u = material.uniforms;
    const rm = engine.reduced;

    u.uTime.value = timeRef.current;
    u.uMorph.value = s.morph;
    u.uTurbulence.value = s.turbulence * (rm ? 0.22 : 1);
    u.uNoiseScale.value = s.noiseScale;
    u.uSpeed.value = s.speed * (rm ? 0.35 : 1);
    u.uSize.value = s.size;
    u.uRise.value = s.rise * (rm ? 0.3 : 1);
    u.uFlow.value = s.flow * (rm ? 0.35 : 1);
    u.uSwirl.value = s.swirl * (rm ? 0.3 : 1);
    u.uOrbit.value = s.orbit * (rm ? 0.3 : 1);
    u.uScatter.value = s.scatter;
    u.uBloom.value = s.bloom;
    u.uEnergy.value = s.energy;
    u.uFocusStrength.value = s.focusStrength;
    u.uPointerMode.value = s.pointerMode;
    u.uSwarmHi.value = s.swarmHi;
    u.uSwarmHiAmt.value = s.swarmHiAmt;
    u.uOpacity.value = s.opacity;
    (u.uColorA.value as THREE.Color).setRGB(s.colorA.r, s.colorA.g, s.colorA.b);
    (u.uColorB.value as THREE.Color).setRGB(s.colorB.r, s.colorB.g, s.colorB.b);
    (u.uSecondary.value as THREE.Color).setRGB(s.secondary.r, s.secondary.g, s.secondary.b);
    (u.uFocus.value as THREE.Vector3).set(engine.focusVec.x, engine.focusVec.y, engine.focusVec.z);
    u.uVelocity.value = rm ? 0 : engine.velocity;

    // project pointer NDC onto the z=0 world plane
    if (engine.pointerActive) {
      const halfH = Math.tan(((42 / 2) * Math.PI) / 180) * 10;
      const halfW = halfH * (size.width / size.height);
      (u.uPointer.value as THREE.Vector3).set(engine.pointerNDC.x * halfW, engine.pointerNDC.y * halfH, 0);
      u.uPointerStrength.value = s.pointerStrength;
    } else {
      u.uPointerStrength.value = 0;
    }

    // gentle parallax — the whole field leans toward the cursor
    if (pointsRef.current && !rm) {
      pointsRef.current.rotation.y += (engine.pointerNDC.x * 0.028 - pointsRef.current.rotation.y) * Math.min(dt * 2.2, 1);
      pointsRef.current.rotation.x += (-engine.pointerNDC.y * 0.02 - pointsRef.current.rotation.x) * Math.min(dt * 2.2, 1);
    }

    // adaptive quality — one-way degrade if the device can't hold framerate
    const fps = fpsRef.current;
    fps.frames++;
    fps.elapsed += delta;
    if (fps.elapsed >= 2.5) {
      const avg = fps.frames / fps.elapsed;
      if (avg < 44 && fps.degraded < 2) {
        fps.degraded++;
        engine.degrade(fps.degraded === 1 ? 0.68 : 0.55);
      }
      fps.frames = 0;
      fps.elapsed = 0;
    }

    const drawCount = Math.floor(count * engine.degradeFactor);
    if (geometry.drawRange.count !== drawCount) geometry.setDrawRange(0, drawCount);
  });

  useEffect(() => {
    material.uniforms.uPixelRatio.value = viewport.dpr;
  }, [viewport.dpr, material]);

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}
