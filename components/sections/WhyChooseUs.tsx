"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CarFront, Crosshair, MessagesSquare, Sparkles, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { features, images, type Feature } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";

const icons: Record<Feature["icon"], LucideIcon> = {
  crosshair: Crosshair,
  message: MessagesSquare,
  sparkles: Sparkles,
  car: CarFront,
};

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const Icon = icons[feature.icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      whileHover="hover"
      className="metal-border lift group relative overflow-hidden rounded-[24px] bg-white p-7 md:p-10"
    >
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 hidden size-64 rounded-full bg-ink/[0.06] blur-3xl lg:block transition-opacity duration-700 group-hover:opacity-100 md:opacity-40" />
      <div className="flex items-start justify-between">
        <motion.span
          variants={{ hover: { rotate: -8, scale: 1.08 } }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
          className="grid size-14 place-items-center rounded-2xl border border-ink/15 bg-gradient-to-br from-ink to-[#2c2c2c] text-white"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Icon className="size-6" strokeWidth={1.5} />
          </motion.span>
        </motion.span>
        <span className="font-mono text-xs text-ink/40">0{index + 1}</span>
      </div>
      <h3 className="mt-14 font-display text-2xl font-semibold tracking-tight uppercase md:text-[1.75rem]">{feature.title}</h3>
      <p className="mt-3 max-w-sm leading-relaxed text-muted">{feature.description}</p>
      <motion.div
        aria-hidden
        variants={{ hover: { scaleX: 1 } }}
        initial={{ scaleX: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 h-px origin-left bg-gradient-to-r from-accent to-accent/0"
      />
    </motion.article>
  );
}

export function WhyChooseUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-why-bg]",
          { yPercent: -10 },
          { yPercent: 10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-surface py-24 md:py-40" aria-labelledby="why-title">
      <div data-why-bg className="absolute -inset-y-[12%] inset-x-0 -z-10 opacity-[0.08] grayscale">
        <Image src={images.why.src} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-surface via-surface/85 to-surface" />
      <div aria-hidden className="absolute top-0 left-[-10%] -z-10 h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(217,195,154,0.35),transparent_60%)]" />

      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-20">
        {/* Sticky storytelling column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal y={12}>
              <span className="eyebrow">Why choose HB</span>
            </Reveal>
            <div id="why-title">
              <SplitHeading
                lines={["The difference", "is in the", "details."]}
                className="mt-6 text-[clamp(2.4rem,5.6vw,5rem)] uppercase"
              />
            </div>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                Good bodywork is invisible. It shows up as clean panel gaps, consistent colour and a finish you stop noticing — because it simply looks right.
              </p>
              <Button href="#booking" variant="ghost" className="mt-10">
                Talk to us
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:col-span-7">
          {features.map((f, i) => (
            <div key={f.title} className={i % 2 === 1 ? "sm:translate-y-16" : undefined}>
              <FeatureCard feature={f} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
