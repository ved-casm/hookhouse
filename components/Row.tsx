"use client";
import { useRef } from "react";

const Chevron = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="24" height="24"><path d={d} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" /></svg>
);

export default function Row({ label, children }: { label: string; children: React.ReactNode }) {
  const sc = useRef<HTMLDivElement>(null);
  const go = (dir: number) => sc.current?.scrollBy({ left: dir * sc.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="line">
      <div className="scroller" ref={sc} tabIndex={0} aria-label={`${label} videos`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); sc.current?.scrollBy({ left: e.key === "ArrowRight" ? 260 : -260, behavior: "smooth" }); }
        }}>
        <div className="row">{children}</div>
      </div>
      <div className="arrows">
        <button aria-label="Previous" onClick={() => go(-1)}><Chevron d="M15 4 7 12l8 8" /></button>
        <button aria-label="Next" onClick={() => go(1)}><Chevron d="M9 4l8 8-8 8" /></button>
      </div>
    </div>
  );
}
