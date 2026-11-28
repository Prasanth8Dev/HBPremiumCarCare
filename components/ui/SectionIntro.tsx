import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitHeading } from "./SplitHeading";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string[];
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
  aside?: ReactNode;
};

export function SectionIntro({ eyebrow, title, subtitle, align = "left", className, aside }: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-8",
        align === "center" ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-6", align === "center" && "items-center")}>
        <Reveal y={12}>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <SplitHeading lines={title} className="text-[clamp(2.4rem,6.4vw,5.6rem)]" />
      </div>
      {(subtitle || aside) && (
        <Reveal delay={0.25} className={cn("max-w-md", align === "center" && "mx-auto")}>
          {subtitle && <p className="text-base leading-relaxed text-metal md:text-lg">{subtitle}</p>}
          {aside}
        </Reveal>
      )}
    </div>
  );
}
