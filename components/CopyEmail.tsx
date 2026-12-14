"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy");
  return (
    <button className="copy" type="button" onClick={() => {
      navigator.clipboard.writeText(email)
        .then(() => { setLabel("Copied!"); setTimeout(() => setLabel("Copy"), 1600); })
        .catch(() => setLabel("Select & copy above"));
    }}>{label}</button>
  );
}
