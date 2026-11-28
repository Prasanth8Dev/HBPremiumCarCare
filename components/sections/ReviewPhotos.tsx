"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Expand } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { reviewPhotos } from "@/lib/content";
import { links } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Gallery";

// Desktop mosaic (12 cols × 2 rows of 250px). Extra photos fall back to 3-col tiles.
const desktopSpan = [
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-3 lg:row-span-2",
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-2",
];

const items = reviewPhotos.map((p) => ({ src: p.src, alt: p.alt, category: p.caption }));

/** Real customer/workshop photos from the Google Business Profile. */
export function ReviewPhotos() {
  const [open, setOpen] = useState<number | null>(null);
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (open === null) return;
    stop();
    document.body.style.overflow = "hidden";
    return () => {
      start();
      document.body.style.overflow = "";
    };
  }, [open, stop, start]);

  const close = useCallback(() => setOpen(null), []);
  const nav = useCallback((d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), []);

  if (!reviewPhotos.length) return null;

  return (
    <div className="mt-20 md:mt-28">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">From our Google profile</span>
          <h3 className="display mt-4 text-3xl uppercase md:text-5xl">
            Real cars. <span className="text-gilded">Real work.</span>
          </h3>
        </div>
        <a
          href={links.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-ink/70 uppercase transition-colors hover:text-accent"
        >
          See all photos on Google
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <ul
        className={cn(
          "-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mt-10",
          "lg:mx-0 lg:grid lg:auto-rows-[250px] lg:grid-cols-12 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0",
        )}
        aria-label="Workshop photos"
      >
        {reviewPhotos.map((photo, i) => (
          <motion.li
            key={photo.src}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative aspect-[4/5] w-[78%] shrink-0 snap-start sm:w-[44%] lg:aspect-auto lg:w-auto",
              desktopSpan[i] ?? "lg:col-span-3",
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${photo.alt}`}
              className="metal-border group absolute inset-0 overflow-hidden rounded-[20px] bg-graphite text-left text-white shadow-[0_24px_50px_-30px_rgba(40,30,15,0.5)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/0 to-obsidian/0" />
              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                <span className="font-display text-sm font-medium md:text-base">{photo.caption}</span>
                <span className="grid size-9 shrink-0 translate-y-1 place-items-center rounded-full bg-white text-obsidian opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="size-4" />
                </span>
              </div>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && items[open] && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
      </AnimatePresence>
    </div>
  );
}
