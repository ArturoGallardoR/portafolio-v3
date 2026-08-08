import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useLang } from "../i18n";
import { Reveal } from "./Reveal";
import { Metrics } from "./Metrics";

const PipelinePlayer = lazy(() => import("./PipelinePlayer"));

export function Pipeline() {
  const { t } = useLang();
  const stageRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setShow(true)),
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="pipeline section">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2>{t.pipeline.heading}</h2>
          </Reveal>
        </div>
        <Reveal>
          <p className="pipeline-statement">{t.pipeline.statement}</p>
        </Reveal>

        <div className="pipeline-stage" ref={stageRef}>
          <div className="player-wrap">
            {show ? (
              <Suspense fallback={null}>
                <PipelinePlayer />
              </Suspense>
            ) : null}
          </div>
        </div>

        <div className="pipeline-note">
          <span className="live">
            <span className="pulse-dot" />
            Live
          </span>
          <span>{t.pipeline.note}</span>
        </div>

        <Metrics />
      </div>
    </section>
  );
}
