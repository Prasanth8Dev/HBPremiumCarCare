"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useMotionTemplate, useTransform } from "motion/react";
import { ChevronsLeftRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { beforeAfter } from "@/lib/content";

export function BeforeAfter() {
  const frame = useRef<HTMLDivElement>(null);
  const pos = useMotionValue(50); // percentage revealed of "after" from the left
  const [value, setValue] = useState(50);
  const [dragging, setDragging] = useState(false);
  const inView = useInView(frame, { once: true, amount: 0.5 });

  const clip = useMotionTemplate`inset(0 ${useTransform(pos, (v) => 100 - v)}% 0 0)`;
  const left = useMotionTemplate`${pos}%`;
  const beforeOpacity = useTransform(pos, [70, 95], [1, 0]);
  const afterOpacity = useTransform(pos, [5, 30], [0, 1]);

  useEffect(() => pos.on("change", (v) => setValue(Math.round(v))), [pos]);

  // A gentle hint sweep the first time it is seen
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(pos, [50, 28, 72, 50], { duration: 2.6, ease: [0.65, 0, 0.35, 1], delay: 0.4 });
    return () => controls.stop();
  }, [inView, pos]);

  const setFromPointer = (clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    pos.set(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    pos.stop();
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromPointer(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => dragging && setFromPointer(e.clientX);
  const onUp = () => setDragging(false);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const v = pos.get();
    if (e.key === "ArrowLeft") pos.set(Math.max(0, v - step));
    else if (e.key === "ArrowRight") pos.set(Math.min(100, v + step));
    else if (e.key === "Home") pos.set(0);
    else if (e.key === "End") pos.set(100);
    else return;
    e.preventDefault();
  };

  return (
    <section id="work" className="relative overflow-hidden bg-canvas py-24 md:py-40">
      <div aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 hidden h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-accent-soft/25 blur-[140px] lg:block" />
      <div className="container-luxe">
        <SectionIntro
          eyebrow="Before & After"
          title={["Every detail.", "Every transformation."]}
          subtitle="Drag the handle to compare. Real before-and-after photos from the workshop will be featured here."
          aside={beforeAfter.placeholder && <PlaceholderTag label="Sample images — replace with real repairs" className="mt-5" />}
        />

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 md:mt-20"
        >
          <div
            ref={frame}
            role="slider"
            tabIndex={0}
            aria-label="Before and after comparison"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={value}
            aria-valuetext={`${value}% after`}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
            className="metal-border lift relative aspect-[4/5] cursor-ew-resize text-white touch-pan-y overflow-hidden rounded-[28px] bg-graphite select-none sm:aspect-[16/10] lg:aspect-[16/8]"
          >
            {/* BEFORE (bottom layer) */}
            <Image
              src={beforeAfter.before.src}
              alt={beforeAfter.before.alt}
              fill
              sizes="(min-width: 1440px) 1360px, 100vw"
              className="pointer-events-none object-cover"
              draggable={false}
            />
            {/* AFTER (clipped top layer) */}
            <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
              <Image
                src={beforeAfter.after.src}
                alt={beforeAfter.after.alt}
                fill
                sizes="(min-width: 1440px) 1360px, 100vw"
                className="pointer-events-none object-cover"
                draggable={false}
              />
            </motion.div>

            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20" />

            {/* Labels */}
            <motion.span style={{ opacity: afterOpacity }} className="glass pointer-events-none absolute top-5 left-5 rounded-full text-ink px-4 py-2 text-[11px] font-semibold tracking-[0.3em] uppercase">
              After
            </motion.span>
            <motion.span style={{ opacity: beforeOpacity }} className="glass pointer-events-none absolute top-5 right-5 rounded-full text-ink px-4 py-2 text-[11px] font-semibold tracking-[0.3em] uppercase">
              Before
            </motion.span>

            {/* Handle */}
            <motion.div aria-hidden style={{ left }} className="pointer-events-none absolute inset-y-0 -translate-x-1/2">
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-white/0 via-white to-white/0 shadow-[0_0_24px_rgba(255,255,255,0.6)]" />
              <motion.div
                animate={{ scale: dragging ? 0.9 : 1 }}
                className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/15 text-white shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl"
              >
                <ChevronsLeftRight className="size-6" />
              </motion.div>
            </motion.div>

            <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
              <p className="font-display text-lg font-medium md:text-2xl">{beforeAfter.caption}</p>
              <p className="font-mono text-xs text-white/60 tabular-nums">{value}%</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
