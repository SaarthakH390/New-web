import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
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
      { title: "390 — Saarthak Humbe / Brand Identity & Visual Designer, Mumbai" },
      { name: "description", content: "Saarthak Humbe (390) is a Mumbai-based brand identity and visual designer creating cinematic digital experiences, modern branding systems, and emotionally immersive visual identities." },
      { name: "keywords", content: "Saarthak Humbe, 390, brand identity designer, graphic designer Mumbai, experimental web designer, visual identity designer, freelance designer, cinematic brand design, logo designer, UI UX designer, visual systems designer, creative portfolio" },
      { name: "author", content: "Saarthak Humbe" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "390 — Saarthak Humbe / Brand Identity & Visual Designer" },
      { property: "og:description", content: "Mumbai-based brand identity and visual designer creating cinematic digital experiences and modern branding systems." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "390 — Saarthak Humbe" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@390" },
      { name: "twitter:title", content: "390 — Saarthak Humbe / Brand Identity & Visual Designer" },
      { name: "twitter:description", content: "Mumbai-based brand identity and visual designer creating cinematic digital experiences and modern branding systems." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cdaa00fe-6ab7-4331-ae6d-0518ef6d92bc/id-preview-fd275bf9--783da31c-731f-4125-9212-154d0dacdb1e.lovable.app-1779376732342.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/cdaa00fe-6ab7-4331-ae6d-0518ef6d92bc/id-preview-fd275bf9--783da31c-731f-4125-9212-154d0dacdb1e.lovable.app-1779376732342.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Saarthak Humbe",
          alternateName: "390",
          url: "https://gpt-390.lovable.app",
          jobTitle: "Brand Identity & Visual Designer",
          description:
            "Mumbai-based brand identity and visual designer creating cinematic digital experiences, modern branding systems, and emotionally immersive visual identities.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressCountry: "IN",
          },
          email: "mailto:saarthakgaming390@gmail.com",
          sameAs: [
            "https://www.instagram.com/saarthak.design/",
            "https://www.youtube.com/channel/UCP7JoU8EVxl6XAF-ILGunSA",
            "https://www.behance.net/saarthagaming",
            "https://linkedin.com/in/saarthak-humbe-4662253a0",
          ],
          knowsAbout: [
            "Brand Identity",
            "Visual Systems",
            "Experimental Web Design",
            "UI/UX Design",
            "Logo Design",
            "Cinematic Brand Design",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground grain">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
