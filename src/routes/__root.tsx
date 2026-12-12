import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { SITE } from "@/data/site";
import { THEME_INIT_SCRIPT, ThemeProvider } from "@/lib/theme";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { InitialLoader, PageTransition } from "@/components/MotionPrimitives";
import { NotFoundView } from "@/components/NotFoundView";

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 py-20">
      <div className="max-w-md space-y-5 border border-border bg-surface p-8">
        <div className="type-meta text-accent-text">Error</div>
        <h1 className="type-h2 text-foreground">Something didn&apos;t load properly</h1>
        <p className="type-body-sm text-muted-foreground">
          An unexpected rendering error occurred. You can retry loading this view or return to
          the homepage.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-[2px] bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-[2px] border border-border-strong px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${SITE.brand} — ${SITE.owner} | ${SITE.role}` },
      {
        name: "description",
        content:
          "390 is the personal graphic design portfolio of Saarthak Humbe, based in Mumbai, India — showcasing brand identity, logo design, packaging, poster design, and photography.",
      },
      { name: "author", content: SITE.owner },
      { name: "theme-color", content: "#0A0A0A" },
      { property: "og:site_name", content: `${SITE.brand} — ${SITE.owner}` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SITE.ogImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SITE.ogImage },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [{ children: THEME_INIT_SCRIPT }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundView,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <InitialLoader />
      <CustomCursor routeKey={pathname} />
      <div className="flex min-h-screen flex-col">
        <Navigation />
        <main id="main-content" className="flex-1">
          <PageTransition routeKey={pathname}>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
