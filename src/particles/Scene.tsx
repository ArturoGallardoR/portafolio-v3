import { Canvas } from "@react-three/fiber";
import { Particles } from "./Particles";
import { ConstellationLines } from "./ConstellationLines";
import { detectQuality } from "./quality";

const quality = detectQuality();

export default function Scene() {
  return (
    <Canvas
      dpr={[1, quality.dpr]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false }}
      camera={{ fov: 42, position: [0, 0, 10], near: 0.1, far: 60 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Particles count={quality.count} />
      {quality.lines && <ConstellationLines />}
    </Canvas>
  );
}
