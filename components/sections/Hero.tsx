"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { RatingBadge } from "@/components/ui/Rating";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { images } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        tl.to(media.current, { yPercent: 18, scale: 1.08, ease: "none" }, 0)
          .to(content.current, { yPercent: -18, opacity: 0, ease: "none" }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="home"
      ref={root}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian"
      aria-label="Introduction"
    >
      {/* Background media */}
      <div ref={media} className="absolute inset-0 -z-10 will-change-transform">
        <motion.div
          className="absolute -inset-x-[45%] top-[3%] h-[46%] md:-inset-x-[20%] md:h-[52%] lg:inset-0 lg:h-auto"
          initial={{ scale: 1.25, opacity: 0 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ scale: { duration: 9, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 2.2, ease } }}
        >
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            preload
            quality={85}
            sizes="(min-width: 1024px) 100vw, (min-width: 768px) 140vw, 190vw"
            className="object-cover object-center lg:object-[center_62%]"
          />
        </motion.div>
        {/* Cinematic grading */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-obsidian via-obsidian/30 to-transparent lg:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/40 lg:via-transparent lg:to-obsidian/60" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-obsidian to-transparent" />
        {/* Warm key light */}
        <div className="absolute right-[8%] bottom-[18%] h-[38vh] w-[50vw] rounded-full bg-ember/10 blur-[120px]" />
        <div className="grain absolute inset-0" />
      </div>

      <div ref={content} className="container-luxe flex flex-1 flex-col justify-end pt-32 pb-8 md:pb-16 lg:justify-center lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease }}
          className="mb-5 flex flex-wrap items-center gap-3 md:mb-8"
        >
          <span className="eyebrow">Premium Car Care & Repairs</span>
          <span className="hidden items-center gap-1.5 text-[11px] tracking-[0.2em] text-white/50 uppercase sm:inline-flex">
            <MapPin className="size-3" /> Akkarai · Chennai
          </span>
        </motion.div>

        <SplitHeading
          as="h1"
          immediate
          delay={0.55}
          lines={["Your car.", "Our craft."]}
          className="text-[clamp(3.4rem,12vw,10rem)] uppercase"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.1, ease }}
          className="mt-5 max-w-md text-lg leading-relaxed text-white/70 md:mt-8 md:text-xl"
        >
          Precision care. Premium finishes.
          <br />
          <span className="text-white">Automotive perfection.</span>
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1.3 } } }}
          className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10"
        >
          {[
            <Button key="a" href="#services">Explore our services</Button>,
            <Button key="b" href="#booking" variant="glass">Book your service</Button>,
          ].map((btn, i) => (
            <motion.div
              key={i}
              className="[&>a]:w-full sm:[&>a]:w-auto"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }}
            >
              {btn}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.7 }}
          className="mt-6 md:mt-10"
        >
          <RatingBadge />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo("#about", { offset: -72 })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] tracking-[0.35em] text-white/50 uppercase lg:flex"
        aria-label="Scroll to next section"
      >
        <span className="relative h-10 w-6 rounded-full border border-white/25">
          <span className="absolute top-2 left-1/2 h-2 w-px -translate-x-1/2 animate-scroll-dot bg-white" />
        </span>
        Scroll
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute right-8 bottom-10 hidden flex-col items-end gap-1 text-right text-[11px] tracking-[0.2em] text-white/40 uppercase lg:flex"
      >
        <span>32, East Coast Road · Akkarai</span>
        <span className="text-white/70">Bodywork · Paint · Care</span>
      </motion.div>
    </section>
  );
}
