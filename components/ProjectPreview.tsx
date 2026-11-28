import { ArrowDownLeft, ArrowUpRight, Plus, Activity, Heart, ShoppingBag, ArrowRight, Wifi, BatteryFull } from "lucide-react";

/** Illustrative UI studies, not screenshots of the original applications. */
export default function ProjectPreview({ kind = 0, compact = false }: { kind?: number; compact?: boolean }) {
  return <div className={`preview preview-${kind} ${compact ? "preview-compact" : ""}`} aria-hidden="true">
    <div className="preview-grid" />
    <span className="preview-label">{["AURORA / FINANCE, SIMPLIFIED", "NIMBUS / CARE, CONNECTED", "ORBIT / EVERYDAY ESSENTIALS", "PULSE / FIND YOUR RHYTHM"][kind]}</span>
    <div className="phone">
      <div className="phone-status"><span>9:41</span><span><Wifi size={11} /><BatteryFull size={14} /></span></div>
      <div className="phone-top"><span className="app-mark">{["a", "n", "o", "p"][kind]}<i>.</i></span><span className="avatar">MM</span></div>
      {kind === 0 ? <>
        <p className="phone-greeting">A little more possibility.</p>
        <div className="balance-card"><span>Total balance</span><strong>₹ 24,580<span>.00</span></strong><div><span>•••• 2048</span><span>aurora ↗</span></div></div>
        <div className="quick-actions"><span><ArrowUpRight />Send</span><span><ArrowDownLeft />Receive</span><span><Plus />Add money</span></div>
        <div className="phone-row"><b>Activity</b><span>This month ↗</span></div>
        <div className="chart">{[30, 45, 37, 61, 47, 73, 62, 90, 78, 98, 87, 112].map((height, i) => <i key={i} style={{ height }} />)}</div>
        <div className="phone-row transaction"><span>↙ &nbsp; Money received</span><b>+ ₹ 4,500</b></div>
      </> : kind === 1 ? <>
        <p className="phone-greeting">Your health. A little closer.</p><h4>Good morning,<br />take a breath.</h4>
        <div className="health-art"><Heart size={66} strokeWidth={1} /><span className="health-cross">+</span></div>
        <div className="phone-row"><b>Your next consultation</b></div>
        <div className="appointment"><span className="doctor-avatar">DR</span><div><b>General consultation</b><small>Today · 10:30 AM</small></div></div>
        <div className="mock-button">Join consultation <ArrowUpRight size={14} /></div>
      </> : kind === 2 ? <>
        <p className="phone-greeting">Considered essentials.</p><h4>Less, but<br />better.</h4>
        <div className="product-art"><div className="bag-handle" /><div className="bag-body">orbit.</div></div>
        <div className="phone-row"><b>The everyday tote</b><span>₹ 1,299</span></div>
        <p className="phone-greeting">Made for wherever you go.</p><div className="mock-button">Add to bag <ShoppingBag size={14} /></div>
      </> : <>
        <p className="phone-greeting">A little stronger, every day.</p><h4>Make your<br />next move.</h4>
        <div className="fitness-ring"><div><Activity size={23} /><b>32<span> / 45</span></b><small>active minutes</small></div></div>
        <div className="phone-row"><b>Today’s session</b><span>20 min</span></div><div className="mock-button">Full body flow <ArrowRight size={14} /></div>
      </>}
      <div className="phone-bottom"><span>Home</span><span>{["Cards", "Care", "Explore", "Progress"][kind]}</span><span>Profile</span></div>
    </div>
    <span className="preview-caption">Interface study · illustrative content</span>
  </div>;
}
