import { marqueeItems } from "../content";

function Diamond() {
  return (
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
      <rect
        x="4.5"
        y="0.6"
        width="5.5"
        height="5.5"
        transform="rotate(45 4.5 0.6)"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

function Group({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={ariaHidden}>
      {marqueeItems.map((item) => (
        <span className="marquee-item" key={item}>
          {item}
          <Diamond />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <Group />
        <Group ariaHidden />
      </div>
    </div>
  );
}
