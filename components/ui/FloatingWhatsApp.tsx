"use client";

import { AnimatePresence, motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { links, site } from "@/lib/site";

/** Floating WhatsApp shortcut that appears after the hero. */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const booking = document.getElementById("booking");
      const nearBooking = booking ? booking.getBoundingClientRect().top < window.innerHeight * 0.6 && booking.getBoundingClientRect().bottom > 0 : false;
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearBooking);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          className="fixed right-4 bottom-4 z-40 flex items-center gap-3 rounded-full border border-white/15 bg-obsidian/80 py-2 pr-2 pl-5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:right-6 sm:bottom-6"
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
