"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { gallery, galleryCategories, type GalleryItem } from "@/lib/content";
import { cn } from "@/lib/utils";

const filters = ["All", ...galleryCategories] as const;
type Filter = (typeof filters)[number];

const spans: Record<GalleryItem["size"], string> = {
  large: "col-span-2 row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
  square: "",
};

export type LightboxItem = { src: string; alt: string; category: string };

export function Lightbox({ items, index, onClose, onNav }: { items: LightboxItem[]; index: number; onClose: () => void; onNav: (dir: 1 | -1) => void }) {
  const item = items[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(0);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") { setDir(1); onNav(1); }
      if (e.key === "ArrowLeft") { setDir(-1); onNav(-1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNav]);

  const nav = (d: 1 | -1) => { setDir(d); onNav(d); };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[80] flex flex-col bg-obsidian/95 text-white lg:backdrop-blur-2xl"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-5 md:px-10" onClick={(e) => e.stopPropagation()}>
        <div>
          <p className="text-[10px] tracking-[0.3em] text-white/55 uppercase">{item.category}</p>
          <p className="mt-1 font-display text-sm md:text-base">{item.alt}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-white/50 tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close viewer" className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-obsidian">
            <X className="size-5" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={item.src}
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 80, scale: 0.96 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: d * -80, scale: 0.96 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) nav(1);
              else if (info.offset.x > 80) nav(-1);
            }}
            className="absolute inset-4 md:inset-x-24 md:inset-y-4"
          >
            <Image src={item.src} alt={item.alt} fill sizes="100vw" quality={85} className="pointer-events-none object-contain" draggable={false} />
          </motion.div>
        </AnimatePresence>

        <button type="button" onClick={() => nav(-1)} aria-label="Previous image" className="glass absolute top-1/2 left-4 z-10 text-ink hidden size-12 -translate-y-1/2 place-items-center rounded-full md:grid">
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" onClick={() => nav(1)} aria-label="Next image" className="glass absolute top-1/2 right-4 z-10 text-ink hidden size-12 -translate-y-1/2 place-items-center rounded-full md:grid">
          <ChevronRight className="size-5" />
        </button>
      </div>
      <p className="py-4 text-center text-[11px] tracking-[0.2em] text-white/40 uppercase md:hidden">Swipe to browse</p>
    </motion.div>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const { stop, start } = useSmoothScroll();

  const items = useMemo(() => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);

  useEffect(() => {
    if (open !== null) {
      stop();
      document.body.style.overflow = "hidden";
    } else {
      start();
      document.body.style.overflow = "";
    }
  }, [open, stop, start]);

  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback((d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  return (
    <section className="relative bg-canvas py-24 md:py-40" aria-labelledby="gallery-title">
      <div className="container-luxe">
        <div id="gallery-title">
          <SectionIntro
            eyebrow="Gallery"
            title={["A closer look", "at our work."]}
            subtitle="Moments from the workshop floor and the cars that leave it."
            aside={<PlaceholderTag label="Stock imagery — replace with workshop photos" className="mt-5" />}
          />
        </div>

        {/* Filters */}
        <div className="-mx-5 mt-12 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:mt-16 md:px-0" role="tablist" aria-label="Gallery categories">
          <LayoutGroup id="gallery-filter">
            <div className="flex w-max gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative rounded-full border px-5 py-2.5 text-[12px] tracking-[0.14em] whitespace-nowrap uppercase transition-colors duration-300",
                    filter === f ? "border-transparent text-white" : "border-ink/12 bg-white/60 text-ink/60 hover:border-ink/30 hover:text-ink",
                  )}
                >
                  {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{f}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.ul layout className="mt-8 grid auto-rows-[150px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[220px] md:gap-4 lg:auto-rows-[260px] lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.li
                key={item.src}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={cn("relative", spans[item.size])}
              >
                <motion.button
                  type="button"
                  onClick={() => setOpen(i)}
                  // Opacity/transform only: runs on the GPU, unlike clip-path or blur
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ duration: 1, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group absolute inset-0 overflow-hidden rounded-[18px] bg-graphite text-left text-white shadow-[0_24px_50px_-30px_rgba(40,30,15,0.5)] md:rounded-[22px]"
                  aria-label={`Open image: ${item.alt}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={item.size === "large" || item.size === "wide" ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"}
                    className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/0 to-obsidian/0 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute right-4 bottom-4 left-4 flex translate-y-2 items-end justify-between gap-3 opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <span className="text-[10px] tracking-[0.24em] text-white/80 uppercase">{item.category}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-white text-obsidian">
                      <Expand className="size-4" />
                    </span>
                  </div>
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>
        {open !== null && items[open] && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </section>
  );
}
