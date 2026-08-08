import { useEffect, useState } from "react";
import { Player } from "@remotion/player";
import { PipelineComp, PipelineCompVertical } from "../remotion/PipelineComp";

export default function PipelinePlayer() {
  const [vertical, setVertical] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 760px)").matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    const onChange = () => setVertical(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <Player
      component={vertical ? PipelineCompVertical : PipelineComp}
      durationInFrames={240}
      fps={30}
      compositionWidth={vertical ? 560 : 1280}
      compositionHeight={vertical ? 800 : 560}
      style={{ width: "100%", height: "100%" }}
      loop
      autoPlay
      controls={false}
      acknowledgeRemotionLicense
    />
  );
}
