"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "glass";

const styles: Record<Variant, string> = {
  primary:
    "bg-ink text-white hover:bg-[#2a2a2a] shadow-[0_14px_34px_-14px_rgba(20,20,20,0.55)]",
  ghost: "text-ink border border-ink/20 bg-white/40 hover:border-ink/60 hover:bg-white",
  glass: "glass text-ink hover:bg-white",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode | false;
  className?: string;
  external?: boolean;
  onClick?: () => void;
} & Omit<ComponentProps<typeof motion.a>, "href" | "children" | "onClick">;

/** Anchor-styled button. Hash links scroll smoothly; external links open in a new tab. */
export function Button({ href, children, variant = "primary", icon, className, external, onClick, ...rest }: Props) {
  const { scrollTo } = useSmoothScroll();
  const isHash = href.startsWith("#");
  const isExternal = external ?? /^https?:\/\//.test(href);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (isHash) {
      e.preventDefault();
      scrollTo(href, { offset: href === "#home" ? 0 : -72 });
      history.replaceState(null, "", href);
    }
  };

  return (
    <motion.a
      href={href}
      onClick={handleClick}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={cn(
        "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-7 whitespace-nowrap text-[12px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300",
        styles[variant],
        className,
      )}
      {...rest}
    >
      <span className="relative z-10">{children}</span>
      {icon !== false && (
        <span className="relative z-10 transition-transform duration-500 ease-luxe group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon ?? <ArrowUpRight className="size-4" strokeWidth={2} />}
        </span>
      )}
    </motion.a>
  );
}
