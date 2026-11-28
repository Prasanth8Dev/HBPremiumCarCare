"use client";

import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import { GoogleG, Stars } from "@/components/ui/Rating";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { reviews } from "@/lib/content";
import { links, site } from "@/lib/site";
import { ReviewPhotos } from "./ReviewPhotos";

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-surface py-24 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal y={12}>
            <span className="eyebrow">Customer Reviews</span>
          </Reveal>
          <SplitHeading lines={["Trust built.", "One car", "at a time."]} className="mt-6 text-[clamp(2.4rem,5.6vw,5rem)] uppercase" />

          <Reveal delay={0.2} className="mt-12">
            <div className="metal-border lift relative overflow-hidden rounded-[26px] bg-white p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white">
                  <GoogleG className="size-5" />
                </span>
                <span className="text-[11px] tracking-[0.24em] text-muted uppercase">Google Customer Reviews</span>
              </div>
              <div className="mt-8 flex items-end gap-3">
                <span className="display text-gilded text-[5.5rem] leading-none md:text-[7rem]">{site.rating.value}</span>
                <span className="mb-3 font-display text-2xl text-ink/40">/ 5</span>
              </div>
              <Stars value={site.rating.value} className="mt-3 [&>span]:size-5 [&_svg]:size-5" />
              <p className="mt-4 text-sm text-muted">Based on {site.rating.count} Google reviews</p>
              {!site.rating.verified && <PlaceholderTag label="Rating pending verification" className="mt-4" />}
              <Button href={links.googleReviews} variant="ghost" className="mt-8 w-full sm:w-auto">
                Read reviews on Google
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7 lg:pt-24">
          {reviews.some((r) => r.placeholder) && (
            <Reveal>
              <p className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <PlaceholderTag label="Placeholder reviews" />
                Not real customer reviews. Replace with genuine Google reviews before publishing.
              </p>
            </Reveal>
          )}
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: -6 }}
              className={`metal-border lift relative overflow-hidden rounded-[22px] bg-white p-7 md:p-9 ${r.placeholder ? "border border-dashed border-ink/10" : ""}`}
            >
              <Quote aria-hidden className="absolute top-6 right-6 size-10 text-accent/20" />
              {(r.rating || r.date) && (
                <div className="mb-5 flex items-center justify-between gap-4">
                  {r.rating ? <Stars value={r.rating} /> : <span />}
                  {r.date && <span className="text-xs text-ink/40">{r.date}</span>}
                </div>
              )}
              <blockquote className="max-w-xl pr-8 font-display text-lg leading-relaxed text-ink/85 md:text-xl">
                “{r.review}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {r.name ? (
                  <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-accent-soft to-accent-soft/40 font-display text-sm">
                    {r.name.charAt(0)}
                  </span>
                ) : (
                  <span className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white">
                    <GoogleG className="size-5" />
                  </span>
                )}
                <span className="flex flex-col">
                  {r.name && <span className="text-sm font-medium">{r.name}</span>}
                  <span className={r.name ? "text-xs text-ink/45" : "text-[11px] tracking-[0.2em] text-ink/55 uppercase"}>{r.source}</span>
                </span>
                {r.placeholder && <PlaceholderTag className="ml-auto" />}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <div className="container-luxe">
        <ReviewPhotos />
      </div>
    </section>
  );
}
