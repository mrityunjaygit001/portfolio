/** Editorial section marker: (01) — Title ———— */
export default function Label({ n, children }: { n?: string; children: React.ReactNode }) {
  return <p className="label">{n && <span className="label-n">({n})</span>}<span>{children}</span><span className="label-rule" aria-hidden="true" /></p>;
}
