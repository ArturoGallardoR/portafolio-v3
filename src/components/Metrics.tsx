import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang } from "../i18n";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      const el = ref.current;
      if (!el) return;
      const obj = { v: 0 };
      gsap.to(obj, {
        v: value,
        duration: 1.7,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(obj.v));
        },
      });
    },
    { scope: ref, dependencies: [value, reduced] },
  );

  return (
    <div className="metric">
      <div className="metric-value">
        {reduced ? value : <span ref={ref}>0</span>}
        {suffix}
      </div>
      <div className="metric-label">{label}</div>
    </div>
  );
}

export function Metrics() {
  const { t } = useLang();

  return (
    <div>
      <div className="metrics">
        {t.metrics.items.map((m) => (
          <Counter key={m.label} value={m.value} suffix={m.suffix} label={m.label} />
        ))}
      </div>
      <p className="metrics-footnote">{t.metrics.footnote}</p>
    </div>
  );
}
