import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], [data-cursor], summary, label[for]";
const NATIVE_INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";

export function CustomCursor({ routeKey }: { routeKey: string }) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!finePointer || reduceMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let isVisible = false;

    const setCursorVisibility = (visible: boolean) => {
      isVisible = visible;
      const opacity = visible ? "1" : "0";
      if (dotRef.current) dotRef.current.style.opacity = opacity;
      if (ringRef.current) ringRef.current.style.opacity = opacity;
    };

    const resetHover = () => {
      if (ringRef.current) ringRef.current.dataset.hover = "0";
      if (labelRef.current) labelRef.current.textContent = "";
    };

    const resolveLabel = (element: HTMLElement | null): string => {
      if (!element) return "";
      const explicit = element.getAttribute("data-cursor");
      if (explicit) return explicit;
      if (element.tagName === "A") {
        const isExternal = element.getAttribute("target") === "_blank";
        return isExternal ? "OPEN" : "VIEW";
      }
      if (element.tagName === "BUTTON") return "SELECT";
      return "";
    };

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isVisible) setCursorVisibility(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = event.target as HTMLElement | null;
      if (target?.closest(NATIVE_INPUT_SELECTOR)) {
        resetHover();
        if (dotRef.current) dotRef.current.style.opacity = "0";
        if (ringRef.current) ringRef.current.style.opacity = "0";
        return;
      }

      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";

      const interactive = target?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      const label = resolveLabel(interactive);

      if (ringRef.current) {
        ringRef.current.dataset.hover = interactive ? "1" : "0";
        ringRef.current.dataset.labeled = label ? "1" : "0";
      }
      if (labelRef.current) {
        labelRef.current.textContent = label;
      }
    };

    const onMouseLeave = () => {
      setCursorVisibility(false);
      resetHover();
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (ringRef.current) {
      ringRef.current.dataset.hover = "0";
      ringRef.current.dataset.labeled = "0";
    }
    if (labelRef.current) {
      labelRef.current.textContent = "";
    }
  }, [routeKey]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed top-0 left-0 z-[250] h-1.5 w-1.5 rounded-full bg-accent transition-opacity duration-150"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        data-hover="0"
        data-labeled="0"
        className="pointer-events-none fixed top-0 left-0 z-[249] flex h-8 w-8 items-center justify-center rounded-full border border-foreground/40 transition-[width,height,background-color,border-color,opacity] duration-200 ease-out data-[hover='1']:h-16 data-[hover='1']:w-16 data-[hover='1']:border-accent data-[hover='1']:bg-accent/15 data-[labeled='1']:backdrop-blur-[2px]"
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-foreground"
        />
      </div>
    </>
  );
}
