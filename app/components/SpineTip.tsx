"use client";

import { useState, useEffect } from "react";
import { Info } from "lucide-react";

const TIPS = [
  "Держи спину ровно при тяге",
  "Не скручивай поясницу",
  "Плавные движения — залог здоровья",
];

const ROTATE_MS = 5000;

export function SpineTip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % TIPS.length), ROTATE_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "0.75rem",
        borderRadius: "0.75rem",
        border: "1px solid rgba(255,255,255,0.1)",
        background: "rgba(59, 130, 246, 0.12)",
        padding: "0.75rem 1rem",
      }}
      role="complementary"
      aria-label="Совет по осанке"
    >
      <Info size={20} style={{ color: "#60a5fa", flexShrink: 0, marginTop: 2 }} />
      <div>
        <p style={{ margin: 0, fontWeight: 600, color: "#e4e4e7", fontSize: "0.875rem" }}>Совет по осанке</p>
        <p style={{ margin: "0.25rem 0 0", fontSize: "0.8125rem", color: "rgba(255,255,255,0.8)" }}>{TIPS[index]}</p>
      </div>
    </div>
  );
}
