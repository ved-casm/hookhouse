"use client";
import { useEffect, useRef, useState } from "react";

type Item = { kind: "video" | "img"; src: string; title: string; wide: boolean } | null;

// Listens for clicks on any element with data-src (video) or data-img (image) and opens a small modal.
export default function Lightbox() {
  const [item, setItem] = useState<Item>(null);
  const last = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-src],[data-img]");
      if (!el) return;
      e.preventDefault();
      last.current = el;
      if (el.dataset.img) setItem({ kind: "img", src: el.dataset.img, title: el.dataset.t || "", wide: false });
      else setItem({ kind: "video", src: el.dataset.src!, title: el.dataset.t || "", wide: el.hasAttribute("data-w") });
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setItem(null); };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    if (item) { closeBtn.current?.focus(); vid.current?.play().catch(() => {}); }
    else last.current?.focus();
  }, [item]);

  if (!item) return null;
  return (
    <div className={`lb on${item.wide ? " wide" : ""}`} role="dialog" aria-modal="true" aria-label={item.title || "Preview"}
      onClick={(e) => { if (e.target === e.currentTarget) setItem(null); }}>
      <div className="box">
        <span className="pin" />
        <button ref={closeBtn} className="x" aria-label="Close" onClick={() => setItem(null)}>✕</button>
        {item.kind === "video"
          ? <video ref={vid} src={item.src} controls playsInline />
          : <img src={item.src} alt={`${item.title} creative`} />}
        <p className="t">{item.title}</p>
      </div>
    </div>
  );
}
