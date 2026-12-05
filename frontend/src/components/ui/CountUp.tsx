"use client";
import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export default function CountUp({ to, decimals = 0, pad = 0 }: { to: number; decimals?: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const fmt = (v: number) => v.toFixed(decimals).padStart(pad + (decimals ? decimals + 1 : 0), "0");

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, { duration: 1.2, ease: "easeOut", onUpdate: (v) => (node.textContent = fmt(v)) });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, to]);

  return <span ref={ref}>{fmt(0)}</span>;
}