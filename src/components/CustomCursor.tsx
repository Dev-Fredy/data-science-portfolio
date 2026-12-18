"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-6 h-6 bg-cyan-400/30 rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 blur-sm transition-transform duration-75"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  );
}
