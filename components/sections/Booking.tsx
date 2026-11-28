"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, ImagePlus, Loader2, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { images, services } from "@/lib/content";
import { links, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { enquiryUrl, isValidPhone, type Enquiry } from "@/lib/whatsapp";
import { SELECT_SERVICE_EVENT } from "./Services";

type Fields = Omit<Enquiry, "photoCount">;
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", phone: "", brand: "", model: "", service: "", message: "" };
const serviceOptions = [...services.map((s) => s.title), "Other / Not sure"];
const MAX_PHOTOS = 4;
const MAX_MB = 10;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (!isValidPhone(v.phone)) e.phone = "Enter a valid 10-digit phone number.";
  if (!v.brand.trim()) e.brand = "Please enter your car brand.";
  if (!v.model.trim()) e.model = "Please enter your car model.";
  if (!v.service) e.service = "Please choose a service.";
  if (v.message.length > 600) e.message = "Please keep details under 600 characters.";
  return e;
}

function Field({ label, error, children, htmlFor, optional }: { label: string; error?: string; children: ReactNode; htmlFor: string; optional?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="flex items-center justify-between text-[11px] font-medium tracking-[0.2em] text-ink/60 uppercase">
        {label}
        {optional && <span className="tracking-normal normal-case text-ink/30">Optional</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${htmlFor}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-[13px] text-red-300"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Booking() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [lastUrl, setLastUrl] = useState("");
  const [lockHeight, setLockHeight] = useState<number>();
  const formRef = useRef<HTMLFormElement>(null);

  // Pre-select a service when a service card is clicked
  useEffect(() => {
    const onSelect = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      if (serviceOptions.includes(title)) setValues((v) => ({ ...v, service: title }));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  // Release blob previews on unmount only
  const photosRef = useRef(photos);
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  const update = (k: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const addPhotos = (e: ChangeEvent<HTMLInputElement>) => {
    setPhotoError("");
    const files = Array.from(e.target.files ?? []);
    const valid = files.filter((f) => f.type.startsWith("image/") && f.size <= MAX_MB * 1024 * 1024);
    if (valid.length < files.length) setPhotoError(`Only images up to ${MAX_MB} MB are accepted.`);
    const room = MAX_PHOTOS - photos.length;
    if (valid.length > room) setPhotoError(`You can add up to ${MAX_PHOTOS} photos.`);
    setPhotos((p) => [...p, ...valid.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }))]);
    e.target.value = "";
  };
  const removePhoto = (i: number) =>
    setPhotos((p) => {
      URL.revokeObjectURL(p[i].url);
      return p.filter((_, idx) => idx !== i);
    });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, phone: true, brand: true, model: true, service: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setLockHeight(formRef.current?.offsetHeight);
    setStatus("sending");
    const url = enquiryUrl({ ...values, photoCount: photos.length });
    setLastUrl(url);
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    setTimeout(() => setStatus("sent"), 500);
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setTouched({});
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setLockHeight(undefined);
    setStatus("idle");
  };

  const fieldProps = (k: keyof Fields) => ({
    id: id(k),
    name: k,
    value: values[k],
    onChange: update(k),
    onBlur: blur(k),
    "aria-invalid": !!errors[k] && touched[k] ? true : undefined,
    "aria-describedby": errors[k] && touched[k] ? `${id(k)}-error` : undefined,
    className: cn("field", errors[k] && touched[k] && "border-red-400/60 focus:border-red-300"),
  });
  const err = (k: keyof Fields) => (touched[k] ? errors[k] : undefined);

  return (
    <section id="booking" className="relative isolate overflow-hidden bg-canvas py-24 md:py-40">
      <div className="absolute inset-0 -z-10 opacity-[0.07] grayscale">
        <Image src={images.booking.src} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-surface via-surface/90 to-surface" />
      <div aria-hidden className="absolute top-0 left-0 -z-10 h-[520px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgba(217,195,154,0.5),transparent)]" />

      <div className="container-luxe grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal y={12}>
            <span className="eyebrow">Book a service</span>
          </Reveal>
          <SplitHeading lines={["Your car", "deserves", "the best."]} className="mt-6 text-[clamp(2.6rem,6vw,5.4rem)] uppercase" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
              Let’s get your vehicle taken care of. Share a few details and we’ll continue the conversation on WhatsApp.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={links.whatsapp(`Hi ${site.shortName}, I would like to enquire about a service.`)} variant="glass" icon={<MessageCircle className="size-4" />}>
                Chat on WhatsApp
              </Button>
              <Button href={links.call} variant="ghost" icon={<Phone className="size-4" />} external={false}>
                {site.phone.display}
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="metal-border lift relative rounded-[28px] bg-white p-6 sm:p-8 md:p-10">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{ minHeight: lockHeight }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.span initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
                    <CheckCircle2 className="size-16 text-ink" strokeWidth={1.2} />
                  </motion.span>
                  <h3 className="display mt-8 text-3xl">WhatsApp is ready.</h3>
                  <p className="mt-4 max-w-sm text-muted">
                    Your enquiry has been prepared in WhatsApp — just press send.
                    {photos.length > 0 && " Remember to attach your photos in the chat."}
                  </p>
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <Button href={lastUrl} icon={<MessageCircle className="size-4" />}>Open WhatsApp again</Button>
                    <button type="button" onClick={reset} className="min-h-12 rounded-full px-6 text-[12px] font-semibold tracking-[0.18em] text-ink/70 uppercase hover:text-ink">
                      New enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" ref={formRef} onSubmit={submit} noValidate exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" htmlFor={id("name")} error={err("name")}>
                    <input {...fieldProps("name")} type="text" autoComplete="name" placeholder="Your full name" required />
                  </Field>
                  <Field label="Phone number" htmlFor={id("phone")} error={err("phone")}>
                    <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required />
                  </Field>
                  <Field label="Car brand" htmlFor={id("brand")} error={err("brand")}>
                    <input {...fieldProps("brand")} type="text" placeholder="e.g. BMW" required />
                  </Field>
                  <Field label="Car model" htmlFor={id("model")} error={err("model")}>
                    <input {...fieldProps("model")} type="text" placeholder="e.g. 5 Series" required />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Service required" htmlFor={id("service")} error={err("service")}>
                      <div className="relative">
                        <select {...fieldProps("service")} required className={cn(fieldProps("service").className, "appearance-none pr-10", !values.service && "text-ink/30")}>
                          <option value="" disabled>Select a service</option>
                          {serviceOptions.map((s) => (
                            <option key={s} value={s} className="bg-surface text-ink">{s}</option>
                          ))}
                        </select>
                        <span aria-hidden className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink/50">▾</span>
                      </div>
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Message" htmlFor={id("message")} error={err("message")} optional>
                      <textarea {...fieldProps("message")} rows={4} placeholder="Tell us about the damage, finish or care you need…" className={cn(fieldProps("message").className, "resize-none")} />
                    </Field>
                  </div>

                  <div className="sm:col-span-2">
                    <span className="flex items-center justify-between text-[11px] font-medium tracking-[0.2em] text-ink/60 uppercase">
                      Photos of your car <span className="tracking-normal normal-case text-ink/30">Optional</span>
                    </span>
                    <div className="mt-2 flex flex-wrap gap-3">
                      {photos.map((p, i) => (
                        <div key={p.url} className="relative size-20 overflow-hidden rounded-xl border border-ink/10">
                          {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                          <img src={p.url} alt={`Selected photo ${i + 1}`} className="size-full object-cover" />
                          <button type="button" onClick={() => removePhoto(i)} aria-label={`Remove photo ${i + 1}`} className="absolute top-1 right-1 grid size-6 place-items-center rounded-full bg-obsidian/80 text-white">
                            <X className="size-3.5" />
                          </button>
                        </div>
                      ))}
                      {photos.length < MAX_PHOTOS && (
                        <label className="flex h-20 min-w-20 flex-1 cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed border-ink/15 px-4 text-sm text-ink/50 transition-colors hover:border-ink/40 hover:text-ink focus-within:border-ink/60">
                          <ImagePlus className="size-5" />
                          <span>Add photos</span>
                          <input type="file" accept="image/*" multiple onChange={addPhotos} className="sr-only" />
                        </label>
                      )}
                    </div>
                    <p className="mt-2 text-[12px] text-ink/35">
                      WhatsApp links can’t carry attachments, so you’ll be reminded to attach these in the chat.
                    </p>
                    {photoError && <p role="alert" className="mt-1 text-[13px] text-red-300">{photoError}</p>}
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12px] text-ink/35">Opens WhatsApp with your details pre-filled.</p>
                    <motion.button
                      type="submit"
                      disabled={status === "sending"}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-ink px-8 text-[12px] font-semibold tracking-[0.18em] text-white uppercase shadow-[0_14px_34px_-14px_rgba(20,20,20,0.55)] transition-colors hover:bg-[#2a2a2a] disabled:opacity-70"
                    >
                      {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <MessageCircle className="size-4" />}
                      Send service enquiry
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
