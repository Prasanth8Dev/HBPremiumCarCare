"use client";

import { motion } from "motion/react";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Each entry renders on its own line. */
  lines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  /** Apply the brushed-silver gradient to the last line */
  chromeLast?: boolean;
  delay?: number;
  /** Animate on mount rather than on scroll-into-view */
  immediate?: boolean;
};

/** Masked line-by-line headline reveal. */
export function SplitHeading({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  chromeLast = true,
  delay = 0,
  immediate = false,
}: Props) {
  const view = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={cn("display", className)}>
      <span className="sr-only">{lines.join(" ")}</span>
      <motion.span aria-hidden initial="hidden" {...view} className="block">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={cn("block", chromeLast && i === lines.length - 1 && "text-gilded", lineClassName)}
              variants={{
                hidden: { y: "110%", rotate: 2 },
                show: {
                  y: "0%",
                  rotate: 0,
                  transition: { duration: 1.1, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
