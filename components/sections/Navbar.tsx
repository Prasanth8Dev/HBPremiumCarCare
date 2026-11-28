"use client";

import { AnimatePresence, motion } from "motion/react";
import { Phone } from "lucide-react";
import { Instagram } from "@/components/ui/icons";
import { useEffect, useState, type MouseEvent } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Button } from "@/components/ui/Button";
import { links, navItems, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { scrollTo, stop, start } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const sections = navItems
      .map((n) => document.querySelector<HTMLElement>(n.href))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock scroll while the mobile menu is open
  useEffect(() => {
    if (open) {
      stop();
      document.body.style.overflow = "hidden";
    } else {
      start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, stop, start]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    // Allow the menu to begin closing before scrolling
    requestAnimationFrame(() => scrollTo(href, { offset: href === "#home" ? 0 : -72 }));
    history.replaceState(null, "", href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-700 ease-luxe sm:px-6",
            scrolled
              ? "border-white/[0.08] bg-obsidian/70 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a href="#home" onClick={(e) => go(e, "#home")} className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
            <span className="metal-border grid size-10 place-items-center rounded-xl bg-gradient-to-br from-white/15 to-white/[0.02] font-display text-sm font-bold tracking-tight">
              {site.logo}
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[13px] font-semibold tracking-wide">HB Complete</span>
              <span className="mt-1 text-[10px] tracking-[0.28em] text-metal uppercase">Premium Car Care</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[13px] tracking-wide whitespace-nowrap transition-colors duration-300",
                    active === item.href ? "text-white" : "text-white/55 hover:text-white",
                  )}
                >
                  {active === item.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.07]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <Button href="#booking" className="min-h-11 px-5 text-[11px]">
                Book Your Service
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid size-11 place-items-center rounded-full border border-white/15 xl:hidden"
            >
              <span className="sr-only">Menu</span>
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-px w-5 bg-white"
                  animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-px w-5 bg-white"
                  animate={open ? { y: -5, rotate: -45, width: 20 } : { y: 0, rotate: 0, width: 14 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-carbon/95 px-6 pt-28 pb-10 backdrop-blur-2xl xl:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute -top-40 right-[-30%] size-[520px] rounded-full bg-white/[0.04] blur-3xl" />
            <motion.ul
              className="flex flex-col"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } }, hidden: {} }}
            >
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  className="overflow-hidden border-b border-white/[0.06]"
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className={cn("display text-[2.4rem]", active === item.href ? "text-white" : "text-white/70")}>
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-metal">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="mt-auto flex flex-col gap-4"
            >
              <Button href="#booking" onClick={() => setOpen(false)} className="w-full">
                Book Your Service
              </Button>
              <div className="flex gap-3">
                <Button href={links.call} variant="ghost" icon={<Phone className="size-4" />} className="flex-1" external={false}>
                  Call
                </Button>
                <Button href={links.instagram} variant="ghost" icon={<Instagram className="size-4" />} className="flex-1">
                  Instagram
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
