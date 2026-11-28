import LocalTime from "@/components/LocalTime";
import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <svg className="ft-word" viewBox="0 0 1000 150" aria-hidden="true" focusable="false"><text x="0" y="128" fontSize="168" textLength="1000" lengthAdjust="spacingAndGlyphs">{site.firstName.toUpperCase()}</text></svg>
        <div className="ft-row">
          <span>© 2026 {site.name}</span>
          <span><LocalTime /> IST · {site.location}</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
