"use client";
import { useEffect, useRef, useState } from "react";
import { Gamepad2, RotateCcw, Target, Timer, Trophy } from "lucide-react";
const BEST_KEY = "orb-hunter-best";
function readBest() {
  try { const value = Number(localStorage.getItem(BEST_KEY)); return Number.isFinite(value) && value > 0 ? value : 0; } catch { return 0; }
}
export default function Game() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [best, setBest] = useState(0);
  const [position, setPosition] = useState({x: 50, y: 50});
  const [untimed, setUntimed] = useState(false);
  const deadline = useRef(0);
  const scoreRef = useRef(0);
  const target = useRef<HTMLButtonElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (phase !== "playing") return;
    target.current?.focus({preventScroll: true});
    if (untimed) return;
    const tick = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setTime(remaining);
      if (remaining === 0) {
        const record = Math.max(readBest(), scoreRef.current);
        try { localStorage.setItem(BEST_KEY, String(record)); } catch { /* Storage is optional. */ }
        setBest(record);
        setPhase("done");
      }
    }, 200);
    return () => clearInterval(tick);
  }, [phase, untimed]);
  useEffect(() => { if (phase === "done") replay.current?.focus({preventScroll: true}); }, [phase]);
  function start() { scoreRef.current = 0; setScore(0); setTime(30); setPosition({x: 50, y: 50}); setBest(readBest()); deadline.current = Date.now() + 30000; setPhase("playing"); }
  function hit() {
    if (phase !== "playing" || (!untimed && Date.now() >= deadline.current)) return;
    scoreRef.current += 1;
    setScore(scoreRef.current);
    setPosition({x: 12 + Math.random() * 76, y: 16 + Math.random() * 68});
  }
  return <section id="game" className="container playground-section"><div className="playground-intro spotlight" data-reveal><div><p className="eyebrow"><Gamepad2 size={13} aria-hidden="true" /> Off the clock</p><h2>A small experiment in play.</h2><p>Orb Hunter. A quick reflex break between the serious stuff.</p></div><button className="button button-outline" aria-expanded={open} aria-controls="orb-playground" onClick={() => { setOpen(!open); setPhase("idle"); setBest(readBest()); }}>{open ? "Close playground" : "Take a play break"} <Gamepad2 size={17} /></button></div>
    {open && <div id="orb-playground" className="game-panel"><div className="game-controls"><span>ORB HUNTER</span><span className="game-stats"><span><Target size={14} aria-hidden="true" /><span className="sr-only">Score:</span> {score}</span><span><Timer size={14} aria-hidden="true" /><span className="sr-only">Time:</span> {untimed ? "Practice" : `${time}s`}</span><span><Trophy size={14} aria-hidden="true" /><span className="sr-only">Best:</span> {best}</span></span></div><p id="game-instructions">Click or tap the orb, or focus it and press Enter / Space. Catch as many as you can in 30 seconds. Choose practice for no time limit.</p><div className="game-arena">{phase === "playing" ? <button ref={target} className="game-orb" aria-label="Catch orb" onClick={hit} style={{left: `${position.x}%`, top: `${position.y}%`}}><Target size={22} /></button> : <div className="game-start"><p role="status">{phase === "done" ? `${score} orbs caught. Ready for another round?` : "A little focus. A little fun."}</p><label className="practice-toggle"><input type="checkbox" checked={untimed} onChange={e => setUntimed(e.target.checked)} /> Untimed practice</label><button ref={replay} className="button button-primary" onClick={start}>{phase === "done" ? "Play again" : "Start game"} <RotateCcw size={16} /></button></div>}</div>{phase === "playing" && <button className="text-link end-game" onClick={() => setPhase("done")}>End round</button>}</div>}
  </section>;
}
