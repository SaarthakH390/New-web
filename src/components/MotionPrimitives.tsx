import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SWISS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: SWISS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({
  routeKey,
  children,
}: {
  routeKey: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: SWISS_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Refined, brief 390 initial load signature.
 * Never blocks SSR HTML or repeats on internal route navigation.
 * Automatically skipped when prefers-reduced-motion is enabled.
 */
export function InitialLoader() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (reduceMotion) return;

    try {
      if (window.sessionStorage.getItem("390-loaded")) return;
      window.sessionStorage.setItem("390-loaded", "1");
    } catch {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 620);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: SWISS_EASE }}
          className="pointer-events-none fixed inset-0 z-[200] flex flex-col justify-between bg-background px-5 py-8 sm:px-8 lg:px-12"
        >
          <div className="flex items-center justify-between type-meta text-muted-foreground">
            <span>390 — Saarthak Humbe</span>
            <span>Mumbai, India</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-medium tracking-tight text-foreground sm:text-7xl">
              390
            </span>
            <span className="inline-block h-2.5 w-2.5 bg-accent" />
          </div>
          <div className="relative h-px w-full overflow-hidden bg-border">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, ease: SWISS_EASE }}
              style={{ transformOrigin: "left center" }}
              className="h-full w-full bg-accent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
