import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { engine } from "./engine";

/**
 * Hairline web for the About constellation world. Endpoints are baked once
 * per formation change (never per frame); only opacity breathes.
 */
export function ConstellationLines() {
  const ref = useRef<THREE.LineSegments>(null);
  const matRef = useRef<THREE.LineBasicMaterial>(null);
  const opacity = useRef(0);
  const target = useRef(0);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(0), 3));
    return geo;
  }, []);

  useEffect(() => {
    const build = (centers?: [number, number, number][]) => {
      if (!centers || centers.length < 2) return;
      const pts: number[] = [];
      for (let i = 0; i < centers.length; i++) {
        for (let j = i + 1; j < centers.length; j++) {
          const dx = centers[i][0] - centers[j][0];
          const dy = centers[i][1] - centers[j][1];
          if (dx * dx + dy * dy < 30) {
            pts.push(...centers[i], ...centers[j]);
          }
        }
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pts), 3));
      geometry.computeBoundingSphere();
    };
    return engine.onWorldChange((id, centers) => {
      if (id === "about") build(centers);
    });
  }, [geometry]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    const mat = matRef.current;
    if (!mat) return;
    target.current = engine.currentId === "about" ? 0.15 : 0;
    opacity.current += (target.current - opacity.current) * Math.min(delta * 2.4, 1);
    mat.opacity = opacity.current;
    if (ref.current) ref.current.visible = opacity.current > 0.005;
    mat.color.setRGB(engine.state.colorB.r, engine.state.colorB.g, engine.state.colorB.b);
  });

  return (
    <lineSegments ref={ref} geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial
        ref={matRef}
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}
