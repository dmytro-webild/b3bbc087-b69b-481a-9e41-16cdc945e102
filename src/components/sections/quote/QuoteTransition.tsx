import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import CornerTicks from "@/components/kit/CornerTicks";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type QuoteTransitionProps = {
  quote: string;
  label?: string;
  number?: string;
  variant?: "default" | "footer";
  className?: string;
};

export default function QuoteTransition({
  quote,
  label,
  number,
  variant = "default",
  className,
}: QuoteTransitionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const isFooter = variant === "footer";

  return (
    <section
      aria-label={label ?? "Quote"}
      className={cn(
        "relative z-10 overflow-x-clip text-foreground",
        isFooter ? "py-[clamp(3rem,6vw,5rem)]" : "py-[clamp(2.5rem,5vw,4.5rem)]",
        className
      )}
    >
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className={cn(
            "kit-glass relative overflow-hidden rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(2rem,5vw,3.5rem)]",
            isFooter && "bg-gradient-to-b from-[color-mix(in_srgb,var(--card)_80%,transparent)] to-[color-mix(in_srgb,var(--background)_95%,transparent)] border-accent/25"
          )}
        >
          <CornerTicks size="0.625rem" />

          {/* Background subtle light beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent)] opacity-60"
          />

          <div className="relative flex flex-col items-center text-center">
            {(number || label) && (
              <div className="mb-[clamp(1rem,2vw,1.5rem)] flex items-center justify-center gap-3">
                <span className="h-px w-6 bg-accent/50 sm:w-10" aria-hidden="true" />
                {number && (
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-accent">
                    {number}
                  </span>
                )}
                {label && (
                  <ScrambleLabel
                    text={label}
                    duration={0.6}
                    className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground"
                  />
                )}
                <span className="h-px w-6 bg-accent/50 sm:w-10" aria-hidden="true" />
              </div>
            )}

            <blockquote className="relative max-w-[48rem]">
              <span
                aria-hidden="true"
                className="absolute -left-3 -top-4 select-none font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-accent/20 sm:-left-6 sm:-top-6"
              >
                &ldquo;
              </span>
              <p
                className={cn(
                  "relative z-10 text-balance font-[family-name:var(--font-heading)] leading-[1.25] tracking-[-0.025em] text-foreground [overflow-wrap:anywhere]",
                  isFooter
                    ? "text-[length:clamp(1.35rem,1.1rem+1.5vw,2.35rem)] font-semibold"
                    : "text-[length:clamp(1.25rem,1rem+1.3vw,2.125rem)] font-normal"
                )}
              >
                {quote}
              </p>
              <span
                aria-hidden="true"
                className="absolute -bottom-6 -right-3 select-none font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-accent/20 sm:-bottom-8 sm:-right-6"
              >
                &rdquo;
              </span>
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
