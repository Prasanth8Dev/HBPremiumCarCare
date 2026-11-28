import { cn } from "@/lib/utils";

/** Visible marker for content that has not yet been confirmed by the business. */
export function PlaceholderTag({ label = "Placeholder", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed border-amber-300/40 bg-amber-300/10 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-amber-200/90 uppercase",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-amber-300" />
      {label}
    </span>
  );
}
