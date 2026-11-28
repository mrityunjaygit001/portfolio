import { useId } from "react";
import type { ScreenKind } from "@/lib/data";

function Status() {
  return (
    <div className="as-status"><span>9:41</span><span className="as-status-icons"><i /><i /><b /></span></div>
  );
}

function Wallet() {
  const id = useId().replace(/:/g, "");
  return (
    <div className="as as-wallet">
      <Status />
      <div className="as-head"><div><small>Good evening</small><strong>Riya Sharma</strong></div><span className="as-avatar">RS</span></div>
      <div className="as-balance">
        <small>Total balance</small>
        <strong>₹1,24,802<em>.32</em></strong>
        <span className="as-pill">▲ 2.4% this week</span>
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="as-spark">
          <defs><linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
          <path d="M0 48C18 44 26 30 42 34S66 50 82 38 104 12 124 18 150 40 168 26 188 10 200 8V60H0Z" fill={`url(#spark-${id})`} />
          <path d="M0 48C18 44 26 30 42 34S66 50 82 38 104 12 124 18 150 40 168 26 188 10 200 8" fill="none" stroke="#fff" strokeWidth="2" />
        </svg>
      </div>
      <div className="as-actions">{["Send", "Request", "Top up", "More"].map(a => <span key={a}><i />{a}</span>)}</div>
      <div className="as-list">
        <small>Recent</small>
        {[["Blue Tokai", "Coffee", "−₹320"], ["Salary", "Vovrit", "+₹68,000"], ["Metro card", "Travel", "−₹500"]].map(([n, c, v]) => (
          <div key={n} className="as-row"><i /><div><strong>{n}</strong><small>{c}</small></div><b className={v.startsWith("+") ? "up" : ""}>{v}</b></div>
        ))}
      </div>
    </div>
  );
}

function Health() {
  return (
    <div className="as as-health">
      <Status />
      <div className="as-head"><div><small>Consultation</small><strong>Live session</strong></div><span className="as-live">● 12:48</span></div>
      <div className="as-call">
        <span className="as-doc">AR</span>
        <span className="as-pip" />
        <div className="as-call-meta"><strong>Dr. Ananya Rao</strong><small>Cardiologist</small></div>
        <div className="as-wave">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ height: `${20 + ((i * 37) % 70)}%` }} />)}</div>
      </div>
      <div className="as-controls"><span /><span /><span className="end" /></div>
      <div className="as-card">
        <small>Next appointment</small>
        <strong>Fri, 12 Dec · 10:30</strong>
        <span>Follow-up · Video</span>
      </div>
      <div className="as-vitals">{[["72", "bpm"], ["118/76", "mmHg"], ["98%", "SpO₂"]].map(([v, u]) => <span key={u}><strong>{v}</strong><small>{u}</small></span>)}</div>
    </div>
  );
}

function Commerce() {
  const items = [
    ["Aero Runner", "₹4,999", "#fdba74"],
    ["Lumen Lamp", "₹2,450", "#fde68a"],
    ["Tote Bag", "₹1,299", "#fed7aa"],
    ["Field Watch", "₹7,800", "#fecaca"],
  ];
  return (
    <div className="as as-commerce">
      <Status />
      <div className="as-search"><i />Search products</div>
      <div className="as-chips">{["All", "Shoes", "Home", "Bags"].map((c, i) => <span key={c} className={i === 0 ? "on" : ""}>{c}</span>)}</div>
      <div className="as-banner"><div><small>New season</small><strong>Up to 30% off</strong></div><span>Shop</span></div>
      <div className="as-grid">
        {items.map(([n, p, c]) => (
          <div key={n} className="as-item"><span style={{ background: c }}><i /></span><strong>{n}</strong><small>{p}</small></div>
        ))}
      </div>
      <div className="as-tab">{Array.from({ length: 4 }, (_, i) => <i key={i} className={i === 0 ? "on" : ""} />)}</div>
    </div>
  );
}

function Fitness() {
  const ring = (r: number, pct: number, color: string) => {
    const c = 2 * Math.PI * r;
    return (
      <g key={r}>
        <circle r={r} fill="none" stroke={color} strokeOpacity=".2" strokeWidth="9" />
        <circle r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(c * pct).toFixed(1)} ${c.toFixed(1)}`} transform="rotate(-90)" />
      </g>
    );
  };
  return (
    <div className="as as-fitness">
      <Status />
      <div className="as-head"><div><small>Thursday</small><strong>Today</strong></div><span className="as-avatar">MM</span></div>
      <svg viewBox="-60 -60 120 120" className="as-rings">{[ring(50, 0.82, "#fb3b5c"), ring(38, 0.64, "#a3e635"), ring(26, 0.9, "#38bdf8")]}</svg>
      <div className="as-stats">{[["420", "kcal", "Move"], ["32", "min", "Exercise"], ["9", "hrs", "Stand"]].map(([v, u, l]) => <span key={l}><small>{l}</small><strong>{v}<em>{u}</em></strong></span>)}</div>
      <div className="as-week">{[46, 70, 38, 88, 62, 94, 54].map((h, i) => <span key={i}><i style={{ height: `${h}%` }} /><small>{"MTWTFSS"[i]}</small></span>)}</div>
      <div className="as-cta">Start workout</div>
    </div>
  );
}

export default function AppScreen({ kind }: { kind: ScreenKind }) {
  if (kind === "wallet") return <Wallet />;
  if (kind === "health") return <Health />;
  if (kind === "commerce") return <Commerce />;
  return <Fitness />;
}
