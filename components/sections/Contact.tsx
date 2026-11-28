import { Clock, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { Instagram } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { formatTime, links, site } from "@/lib/site";

const rows = [
  { icon: MapPin, label: "Address", value: site.address.lines.join(", "), href: links.maps },
  { icon: Phone, label: "Phone", value: site.phone.display, href: links.call },
  { icon: Instagram, label: "Instagram", value: site.instagram.handle, href: links.instagram },
  { icon: Star, label: "Google rating", value: `${site.rating.value} stars · ${site.rating.count} reviews`, href: links.googleReviews },
];

export function Contact() {
  return (
    <section id="contact" className="relative bg-surface py-24 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="container-luxe">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal y={12}>
              <span className="eyebrow">Contact</span>
            </Reveal>
            <SplitHeading lines={["Visit our", "workshop."]} className="mt-6 text-[clamp(2.6rem,4.8vw,4.6rem)] uppercase" />

            <Reveal delay={0.15}>
              <address className="mt-12 not-italic">
                <p className="font-display text-xl font-semibold">{site.name}</p>
                <ul className="mt-8 divide-y divide-ink/[0.07] border-y border-ink/[0.07]">
                  {rows.map(({ icon: Icon, label, value, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-5 py-5"
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/12 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-ink">
                          <Icon className="size-4.5" strokeWidth={1.6} />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-[10px] tracking-[0.26em] text-muted uppercase">{label}</span>
                          <span className="mt-1 text-[15px] text-ink/90 transition-colors group-hover:text-ink">{value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex gap-5 py-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/12">
                      <Clock className="size-4.5" strokeWidth={1.6} />
                    </span>
                    <span className="flex flex-1 flex-col">
                      <span className="text-[10px] tracking-[0.26em] text-muted uppercase">Opening hours</span>
                      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[15px]">
                        {site.hours.map((h) => (
                          <div key={h.label} className="contents">
                            <dt className="text-ink/60">{h.label}</dt>
                            <dd className="text-ink/90 tabular-nums">
                              {formatTime(h.opens)} – {formatTime(h.closes)}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </span>
                  </li>
                </ul>
              </address>
            </Reveal>

            <Reveal delay={0.25} className="mt-10 grid grid-cols-2 gap-3">
              <Button href={links.directions} icon={<Navigation className="size-4" />} className="px-4">Directions</Button>
              <Button href={links.call} variant="ghost" icon={<Phone className="size-4" />} external={false} className="px-4">Call</Button>
              <Button href={links.whatsapp(`Hi ${site.shortName}, I would like to enquire about a service.`)} variant="ghost" icon={<MessageCircle className="size-4" />} className="px-4">WhatsApp</Button>
              <Button href={links.instagram} variant="ghost" icon={<Instagram className="size-4" />} className="px-4">Instagram</Button>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="metal-border lift relative h-[420px] overflow-hidden rounded-[28px] bg-surface md:h-[560px] lg:h-full lg:min-h-[640px]">
              <iframe
                title={`Map showing ${site.name}`}
                src={links.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 size-full border-0 [filter:grayscale(0.35)_contrast(1.02)]"
              />
              <div className="glass pointer-events-none absolute bottom-5 left-5 rounded-2xl px-5 py-4 text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.3)]">
                <p className="text-[10px] tracking-[0.26em] text-muted uppercase">Find us</p>
                <p className="mt-1 font-display text-sm">East Coast Road, Akkarai</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
