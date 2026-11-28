"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { services, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";

export const SELECT_SERVICE_EVENT = "hb:select-service";

// Asymmetric 12-column rhythm: 7/5 · 4/4/4 · 12
const layout = [
  "lg:col-span-7 lg:aspect-[16/11]",
  "lg:col-span-5 lg:aspect-auto",
  "lg:col-span-4 lg:aspect-[4/5]",
  "lg:col-span-4 lg:aspect-[4/5]",
  "lg:col-span-4 lg:aspect-[4/5]",
  "lg:col-span-12 lg:aspect-[21/8]",
];

function ServiceCard({ service, index, className }: { service: Service; index: number; className?: string }) {
  const { scrollTo } = useSmoothScroll();

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const enquire = () => {
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: service.title }));
    scrollTo("#booking", { offset: -72 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onPointerMove={onMove}
      className={cn(
        "metal-border group relative isolate text-white aspect-[4/5] min-h-[420px] overflow-hidden rounded-[26px] bg-graphite sm:aspect-[16/12] lg:min-h-0",
        "shadow-[0_34px_70px_-34px_rgba(40,30,15,0.55)]",
        className,
      )}
    >
      <Image
        src={service.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="-z-20 object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.07]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/5" />
      {/* Pointer-follow sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.12), transparent 60%)",
        }}
      />
      {/* Glossy top reflection */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/[0.07] to-transparent" />

      <div className="flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex items-start justify-between">
          <span className="font-mono text-xs tracking-widest text-white/50">0{index + 1}</span>
          <button
            type="button"
            onClick={enquire}
            aria-label={`Enquire about ${service.title}`}
            className="grid size-12 place-items-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md transition-all duration-500 ease-luxe group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-obsidian"
          >
            <ArrowUpRight className="size-5" />
          </button>
        </div>

        <div>
          <h3 className="display text-3xl md:text-4xl">{service.title}</h3>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-white/65">{service.description}</p>
          <button
            type="button"
            onClick={enquire}
            className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-white uppercase"
          >
            <span className="relative">
              Explore & enquire
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-30 bg-white transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
            </span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Services() {
  const hasPlaceholder = services.some((s) => s.placeholder);
  return (
    <section id="services" className="relative bg-surface py-24 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="container-luxe">
        <SectionIntro
          eyebrow="Our Services"
          title={["Complete care.", "Precision workmanship."]}
          subtitle="From a single scuff to a full refinish, every job is approached with the same patience and care."
          aside={hasPlaceholder && <PlaceholderTag label="Service list awaiting owner confirmation" className="mt-5" />}
        />

        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
          {services.map((s, i) => (
            <ServiceCard
              key={s.slug}
              service={s}
              index={i}
              className={cn(layout[i % layout.length], i === services.length - 1 && services.length % 2 === 1 && "md:col-span-2")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
