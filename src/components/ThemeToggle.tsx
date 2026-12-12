import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({
  showLabel = false,
  className,
}: {
  showLabel?: boolean;
  className?: string;
}) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-cursor="THEME"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className={cn(
        "inline-flex items-center gap-2 rounded-[2px] border border-border px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text focus-visible:outline-2 focus-visible:outline-accent",
        className,
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        ) : (
          <Moon className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
        )
      ) : (
        <span className="h-3.5 w-3.5 inline-block" aria-hidden="true" />
      )}
      {showLabel ? (
        <span className="type-meta">{mounted ? (isDark ? "Light" : "Dark") : "Theme"}</span>
      ) : (
        <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
      )}
    </button>
  );
}
