"use client";

/** Minimal cool-toned glow field. Use inside a relatively-positioned, overflow-hidden section. */
export default function Aurora({ dim = false }: { dim?: boolean }) {
  const opacity = dim ? "opacity-40" : "opacity-100";
  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${opacity}`}>
      <div
        className="aurora-blob h-[46rem] w-[46rem] -top-56 -left-40 bg-blue-600/[0.16]"
        style={{ animationDuration: "22s" }}
      />
      <div
        className="aurora-blob h-[38rem] w-[38rem] top-1/4 -right-48 bg-cyan-500/[0.10]"
        style={{ animationDuration: "26s", animationDelay: "-8s" }}
      />
      <div
        className="aurora-blob h-[28rem] w-[28rem] bottom-0 left-1/3 bg-indigo-500/[0.08]"
        style={{ animationDuration: "30s", animationDelay: "-14s" }}
      />
    </div>
  );
}
