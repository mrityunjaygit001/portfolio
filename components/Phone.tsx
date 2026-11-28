import type { CSSProperties, ReactNode } from "react";

/** A modern phone, sized entirely in em so it scales from its font-size. */
export default function Phone({ children, className = "", accent, label }: { children: ReactNode; className?: string; accent?: string; label?: string }) {
  return (
    <div className={`phone ${className}`} style={accent ? ({ "--accent": accent } as CSSProperties) : undefined} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <span className="phone-btn phone-btn-a" /><span className="phone-btn phone-btn-b" /><span className="phone-btn phone-btn-c" />
      <div className="phone-frame">
        <div className="phone-screen">{children}</div>
        <span className="phone-island" />
        <span className="phone-glare" />
      </div>
    </div>
  );
}
