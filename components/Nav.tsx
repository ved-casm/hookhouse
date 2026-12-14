"use client";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return (
    <nav className={open ? "open" : ""}>
      <div className="wrap">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>HOOK<span>HOUSE</span></a>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="links"
          onClick={() => setOpen(!open)}><i /><i /><i /></button>
        <div className="links" id="links" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
          {CATEGORIES.map((c) => <a key={c.id} href={`#${c.id}`}>{c.name}</a>)}
          <a href="#creatives">Ad creatives</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  );
}
