import { AbsoluteFill, useCurrentFrame, interpolate, spring } from "remotion";
import { useLang } from "../i18n";

const FONT_DISPLAY = '"Clash Display", "Inter", system-ui, sans-serif';
const FONT_MONO = '"Fragment Mono", ui-monospace, monospace';

const LEFT = [16, 40, 63, 84];
const ACTIVATE = [0, 40, 85, 130];
const INPUT = [0, 40, 45, 85, 90, 130, 240];
const OUTPUT = [16, 40, 40, 63, 63, 84, 84];

function Node({ label, sub, active }: { label: string; sub: string; active: boolean }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "20px 28px",
        border: `1px solid ${active ? "#00c8e0" : "rgba(242,241,238,0.16)"}`,
        background: active ? "rgba(0,200,224,0.07)" : "rgba(242,241,238,0.02)",
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 600,
          fontSize: 24,
          letterSpacing: "0.03em",
          textTransform: "uppercase",
          color: active ? "#00c8e0" : "#f2f1ee",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "rgba(242,241,238,0.45)",
          marginTop: 6,
        }}
      >
        {sub}
      </div>
    </div>
  );
}

export function PipelineComp() {
  const { t } = useLang();
  const frame = useCurrentFrame();

  const left = interpolate(frame, INPUT, OUTPUT, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const progress = (left - LEFT[0]) / (LEFT[LEFT.length - 1] - LEFT[0]);

  const badgeIn = interpolate(frame, [150, 168], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badgePop = spring({ frame: Math.max(0, frame - 150), fps: 30, config: { damping: 14, stiffness: 150 } });

  const trackLeft = `${LEFT[0]}%`;
  const trackRight = `${100 - LEFT[LEFT.length - 1]}%`;

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent", overflow: "hidden" }}>
      {/* base track */}
      <div
        style={{
          position: "absolute",
          left: trackLeft,
          right: trackRight,
          top: "50%",
          height: 1,
          background: "rgba(242,241,238,0.14)",
        }}
      />
      {/* progress */}
      <div
        style={{
          position: "absolute",
          left: trackLeft,
          right: trackRight,
          top: "50%",
          height: 1,
          transform: `scaleX(${progress})`,
          transformOrigin: "left",
          background: "linear-gradient(90deg, rgba(0,200,224,0.25), #00c8e0)",
        }}
      />
      {/* traveling dot */}
      <div
        style={{
          position: "absolute",
          left: `${left}%`,
          top: "50%",
          width: 9,
          height: 9,
          borderRadius: "50%",
          background: "#00c8e0",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 18px rgba(0,200,224,0.8)",
        }}
      />

      {/* nodes */}
      {t.pipeline.nodes.map((n, i) => {
        const a = interpolate(frame, [ACTIVATE[i], ACTIVATE[i] + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={n.label}
            style={{
              position: "absolute",
              left: `${LEFT[i]}%`,
              top: "50%",
              transform: "translate(-50%, -50%)",
              opacity: i === 0 ? 1 : a,
            }}
          >
            <Node label={n.label} sub={n.sub} active={a >= 0.7} />
          </div>
        );
      })}

      {/* endpoint labels */}
      <div
        style={{
          position: "absolute",
          left: trackLeft,
          top: "42%",
          transform: "translateX(-50%)",
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.2em",
          color: "rgba(242,241,238,0.32)",
        }}
      >
        INPUT
      </div>
      <div
        style={{
          position: "absolute",
          left: `${LEFT[LEFT.length - 1]}%`,
          top: "42%",
          transform: "translateX(-50%)",
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.2em",
          color: "rgba(242,241,238,0.32)",
        }}
      >
        OUTPUT
      </div>

      {/* badge */}
      <div
        style={{
          position: "absolute",
          left: "95%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${badgePop})`,
          opacity: badgeIn,
          fontFamily: FONT_MONO,
          fontSize: 28,
          letterSpacing: "0.02em",
          color: "#00c8e0",
        }}
      >
        {t.pipeline.badge}
      </div>
    </AbsoluteFill>
  );
}

/* Vertical variant for narrow screens: nodes stacked top-to-bottom */
const TOP = [14, 34, 54, 74];
const INPUT_V = [0, 45, 50, 95, 100, 145, 240];
const OUTPUT_V = [14, 34, 34, 54, 54, 74, 74];

function NodeV({ label, sub, active }: { label: string; sub: string; active: boolean }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "18px 26px",
        border: `1px solid ${active ? "#00c8e0" : "rgba(242,241,238,0.16)"}`,
        background: active ? "rgba(0,200,224,0.07)" : "rgba(242,241,238,0.02)",
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 600,
          fontSize: 24,
          letterSpacing: "0.03em",
          textTransform: "uppercase",
          color: active ? "#00c8e0" : "#f2f1ee",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "rgba(242,241,238,0.45)",
          marginTop: 6,
        }}
      >
        {sub}
      </div>
    </div>
  );
}

export function PipelineCompVertical() {
  const { t } = useLang();
  const frame = useCurrentFrame();

  const top = interpolate(frame, INPUT_V, OUTPUT_V, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const progress = (top - TOP[0]) / (TOP[TOP.length - 1] - TOP[0]);

  const badgeIn = interpolate(frame, [150, 168], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badgePop = spring({ frame: Math.max(0, frame - 150), fps: 30, config: { damping: 14, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent", overflow: "hidden" }}>
      {/* base track */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: `${TOP[0]}%`,
          bottom: `${100 - TOP[TOP.length - 1]}%`,
          width: 1,
          background: "rgba(242,241,238,0.14)",
        }}
      />
      {/* progress */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: `${TOP[0]}%`,
          bottom: `${100 - TOP[TOP.length - 1]}%`,
          width: 1,
          transform: `scaleY(${progress})`,
          transformOrigin: "top",
          background: "linear-gradient(180deg, rgba(0,200,224,0.25), #00c8e0)",
        }}
      />
      {/* traveling dot */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: `${top}%`,
          width: 9,
          height: 9,
          borderRadius: "50%",
          background: "#00c8e0",
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 18px rgba(0,200,224,0.8)",
        }}
      />

      {/* nodes */}
      {t.pipeline.nodes.map((n, i) => {
        const a = interpolate(frame, [ACTIVATE[i], ACTIVATE[i] + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={n.label}
            style={{
              position: "absolute",
              left: "50%",
              top: `${TOP[i]}%`,
              transform: "translate(-50%, -50%)",
              opacity: i === 0 ? 1 : a,
            }}
          >
            <NodeV label={n.label} sub={n.sub} active={a >= 0.7} />
          </div>
        );
      })}

      {/* endpoint labels */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "4%",
          transform: "translateX(-50%)",
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.2em",
          color: "rgba(242,241,238,0.32)",
        }}
      >
        INPUT
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "86%",
          transform: "translateX(-50%)",
          fontFamily: FONT_MONO,
          fontSize: 10,
          letterSpacing: "0.2em",
          color: "rgba(242,241,238,0.32)",
        }}
      >
        OUTPUT
      </div>

      {/* badge */}
      <div
        style={{
          position: "absolute",
          left: "64%",
          top: "84%",
          transform: `translate(-50%, -50%) scale(${badgePop})`,
          opacity: badgeIn,
          fontFamily: FONT_MONO,
          fontSize: 26,
          letterSpacing: "0.02em",
          color: "#00c8e0",
        }}
      >
        {t.pipeline.badge}
      </div>
    </AbsoluteFill>
  );
}
