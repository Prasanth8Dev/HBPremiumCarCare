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
  const frame = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop only: the photo drifts inside its frame as you scroll
      mm.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          media.current,
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: "none",
            scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="home" ref={root} className="relative isolate overflow-hidden bg-canvas pt-28 pb-10 md:pt-36 md:pb-16" aria-label="Introduction">
      {/* Soft warm light behind the headline */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(217,195,154,0.45),transparent)]" />

      <div className="container-luxe">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 md:mb-7"
            >
              <span className="eyebrow">Premium Car Care & Repairs</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-muted uppercase">
                <MapPin className="size-3" /> Akkarai · Chennai
              </span>
            </motion.div>

            <SplitHeading
              as="h1"
              immediate
              delay={0.45}
              lines={["Your car.", "Our craft."]}
              className="text-[clamp(3.2rem,8.4vw,8.2rem)] uppercase"
            />
          </div>

          <div className="lg:col-span-4 lg:pb-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.9, ease }}
              className="max-w-md text-lg leading-relaxed text-muted md:text-xl"
            >
              Precision care. Premium finishes.
              <br />
              <span className="font-medium text-ink">Automotive perfection.</span>
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1.05 } } }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start"
            >
              {[
                <Button key="a" href="#services">Explore our services</Button>,
                <Button key="b" href="#booking" variant="ghost">Book your service</Button>,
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
          </div>
        </div>

        {/* Cinematic photo frame */}
        <motion.div
          ref={frame}
          initial={{ clipPath: "inset(12% 6% 0% 6% round 32px)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="lift relative mt-10 aspect-[4/3] overflow-hidden rounded-[24px] bg-obsidian sm:aspect-[16/9] md:mt-14 md:rounded-[32px] lg:aspect-[21/9]"
        >
          <div ref={media} className="absolute inset-0 will-change-transform">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: 6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                fill
                preload
                quality={85}
                sizes="(min-width: 1440px) 1340px, 100vw"
                className="object-cover object-[center_58%]"
              />
            </motion.div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.6, ease }}
            className="absolute top-4 left-4 md:top-6 md:left-6"
          >
            <RatingBadge />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.9, duration: 1 }}
            className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 text-white md:right-8 md:bottom-7 md:left-8"
          >
            <span className="text-[10px] tracking-[0.28em] text-white/70 uppercase md:text-[11px]">Bodywork · Paint · Care</span>
            <button
              type="button"
              onClick={() => scrollTo("#about", { offset: -72 })}
              className="hidden items-center gap-3 text-[10px] tracking-[0.35em] text-white/70 uppercase transition-colors hover:text-white md:flex"
              aria-label="Scroll to next section"
            >
              Scroll
              <span className="relative h-9 w-[22px] rounded-full border border-white/40">
                <span className="absolute top-2 left-1/2 h-2 w-px -translate-x-1/2 animate-scroll-dot bg-white" />
              </span>
            </button>
            <span className="hidden text-[11px] tracking-[0.2em] text-white/70 uppercase lg:inline">32, East Coast Road · Akkarai</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
