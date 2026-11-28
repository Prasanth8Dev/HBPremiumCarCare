"use client";

import { AnimatePresence, motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { links, site } from "@/lib/site";

/** Floating WhatsApp shortcut: shown after the hero, hidden while the booking form is on screen. */
export function FloatingWhatsApp() {
  const [pastHero, setPastHero] = useState(false);
  const [atBooking, setAtBooking] = useState(false);

  // IntersectionObserver instead of a scroll listener: no layout reads on every scroll frame.
  useEffect(() => {
    const hero = document.getElementById("home");
    const booking = document.getElementById("booking");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: "0px 0px -20% 0px" });
      io.observe(hero);
      observers.push(io);
    }
    if (booking) {
      const io = new IntersectionObserver(([e]) => setAtBooking(e.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
      io.observe(booking);
      observers.push(io);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const show = pastHero && !atBooking;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={links.whatsapp(`Hi ${site.shortName}, I would like to enquire about a service.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full border border-ink/10 bg-white py-2 pr-2 pl-5 text-ink shadow-[0_20px_50px_-16px_rgba(40,30,15,0.45)] sm:right-6 sm:bottom-6"
        >
          <span className="hidden text-[11px] font-semibold tracking-[0.2em] uppercase sm:inline">WhatsApp</span>
          <span className="grid size-11 place-items-center rounded-full bg-[#25D366] text-white">
            <MessageCircle className="size-5" fill="currentColor" strokeWidth={0} />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
