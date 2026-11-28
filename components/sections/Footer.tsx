"use client";

import { ArrowUp, MapPin, MessageCircle, Phone } from "lucide-react";
import { Instagram } from "@/components/ui/icons";
import { useSyncExternalStore, type MouseEvent } from "react";

const noop = () => () => {};
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { formatTime, links, navItems, site } from "@/lib/site";

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  // Client-only year avoids a hydration mismatch and stays current without rebuilds
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => null);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href, { offset: href === "#home" ? 0 : -72 });
  };

  const social = [
    { icon: Phone, label: "Call", href: links.call },
    { icon: MessageCircle, label: "WhatsApp", href: links.whatsapp() },
    { icon: Instagram, label: "Instagram", href: links.instagram },
    { icon: MapPin, label: "Google Maps", href: links.maps },
  ];

  return (
    <footer className="relative overflow-hidden bg-obsidian pt-24 pb-10">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="container-luxe">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="metal-border grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-white/15 to-white/[0.02] font-display text-lg font-bold">
              {site.logo}
            </span>
            <p className="mt-6 max-w-xs font-display text-lg leading-snug">{site.name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-metal">{site.category}, Akkarai, Chennai.</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-[10px] tracking-[0.28em] text-metal uppercase">Navigate</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={(e) => go(e, n.href)} className="text-sm text-white/70 transition-colors hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.28em] text-metal uppercase">Contact</p>
            <address className="mt-5 text-sm leading-relaxed text-white/70 not-italic">
              {site.address.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
              <a href={links.call} className="mt-4 block text-white transition-colors hover:text-silver">{site.phone.display}</a>
            </address>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 text-sm text-white/60">
              {site.hours.map((h) => (
                <div key={h.label} className="contents">
                  <dt>{h.label}</dt>
                  <dd className="text-white/80 tabular-nums">
                    {formatTime(h.opens)} – {formatTime(h.closes)}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex gap-2">
              {social.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full border border-white/12 transition-all duration-300 hover:border-white hover:bg-white hover:text-obsidian"
                  >
                    <Icon className="size-4" strokeWidth={1.6} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p aria-hidden className="display text-chrome mt-20 text-center text-[clamp(5rem,26vw,22rem)] leading-[0.8] opacity-[0.12] select-none">
          {site.logo}
        </p>

        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/[0.07] pt-8 text-xs text-white/40 sm:flex-row">
          <p>
            © {year ?? ""} {site.name}. All rights reserved.
          </p>
          <a href="#home" onClick={(e) => go(e, "#home")} className="group inline-flex items-center gap-2 tracking-[0.2em] uppercase hover:text-white">
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-white/15 transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
