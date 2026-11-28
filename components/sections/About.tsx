"use client";

import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { images, services } from "@/lib/content";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/lib/site";

const body =
  "At HB Complete Premium Car Care & Repairs, every vehicle deserves attention to detail, professional care and a finish that reflects quality. Whether it is restoring your vehicle’s appearance or taking care of its bodywork, our focus is on delivering dependable automotive care.";

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Scroll-scrubbed effects are desktop-only: clip-path and per-word opacity
      // updates on every scroll frame are too heavy for phones.
      mm.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        // Image unveils with a clip-path wipe, then drifts slowly
        gsap.fromTo(
          "[data-about-frame]",
          { clipPath: "inset(18% 12% 18% 12% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: { trigger: "[data-about-frame]", start: "top 90%", end: "top 25%", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-about-img]",
          { yPercent: -8, scale: 1.18 },
          {
            yPercent: 8,
            scale: 1.05,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        // Word-by-word brightening of the body copy
        gsap.fromTo(
          "[data-word]",
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: "[data-about-copy]", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="relative overflow-hidden bg-canvas py-24 md:py-40">
      {/* Service marquee */}
      <div aria-hidden className="mb-20 overflow-hidden border-y border-ink/[0.06] py-5 md:mb-32">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
          {[...services, ...services, ...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl font-medium tracking-tight text-ink/15 md:text-4xl">
              {s.title}
              <span className="size-1.5 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-luxe grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <div data-about-frame className="relative aspect-[4/5] overflow-hidden rounded-[28px] lg:col-span-6">
          <div data-about-img className="absolute inset-0">
            <Image
              src={images.about.src}
              alt={images.about.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
          <div className="glass absolute right-5 bottom-5 left-5 text-ink flex items-center justify-between rounded-2xl px-5 py-4">
            <div>
              <p className="text-[10px] tracking-[0.28em] text-muted uppercase">Workshop</p>
              <p className="mt-1 font-display text-sm font-medium">East Coast Road, Akkarai</p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-semibold">{site.rating.value}</p>
              <p className="text-[10px] tracking-[0.2em] text-muted uppercase">Google rating</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Reveal y={12}>
            <span className="eyebrow">About HB</span>
          </Reveal>
          <SplitHeading
            lines={["More than repairs.", "A commitment", "to your car."]}
            className="mt-6 text-[clamp(2.3rem,5.2vw,4.6rem)] uppercase"
          />
          <p data-about-copy className="mt-10 max-w-xl text-lg leading-relaxed text-ink md:text-xl">
            {body.split(" ").map((w, i) => (
              <span key={i} data-word className="inline">
                {w}{" "}
              </span>
            ))}
          </p>
          <Reveal delay={0.1} className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Button href="#booking">Book your service</Button>
            <Button href="#work" variant="ghost">See our work</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
