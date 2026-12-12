import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Camera, X } from "lucide-react";
import {
  PHOTOGRAPHY_ARCHIVE,
  PHOTOGRAPHY_SLOTS,
  type PhotoAspect,
  type PhotoEntry,
} from "@/data/photography";
import { createPageHead, getPersonSchema } from "@/lib/seo";
import { Container, Eyebrow, Section } from "@/components/Layout";
import { OptimizedImage } from "@/components/OptimizedImage";
import { Reveal } from "@/components/MotionPrimitives";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/photography")({
  component: PhotographyPage,
  head: () =>
    createPageHead({
      title: "Photography — 390 / Saarthak Humbe",
      description:
        "Photography archive of Saarthak Humbe (390) in Mumbai — studying light, geometry, atmosphere, and everyday detail.",
      path: "/photography",
      jsonLd: [getPersonSchema()],
    }),
});

const ASPECT_CLASS_MAP: Record<PhotoAspect, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

const SPAN_CLASS_MAP: Record<PhotoAspect, string> = {
  portrait: "md:col-span-5",
  landscape: "md:col-span-7",
  wide: "md:col-span-8",
  square: "md:col-span-4",
};

function PhotographyPage() {
  const [activePhoto, setActivePhoto] = useState<PhotoEntry | null>(null);
  const hasPhotos = PHOTOGRAPHY_ARCHIVE.length > 0;

  return (
    <>
      <section className="border-b border-border py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <Eyebrow
                index="Photography"
                label={hasPhotos ? `${PHOTOGRAPHY_ARCHIVE.length} Frames` : "Editorial Archive"}
              />
              <h1 className="type-display text-foreground">
                Photography<span className="text-accent">.</span>
              </h1>
              <p className="type-body-lg max-w-2xl text-muted-foreground">
                An ongoing visual notebook exploring light, proportion, architecture, and
                moments observed outside client briefs.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <span className="type-meta text-muted-foreground">
                {hasPhotos ? "Click any frame to enlarge" : "Curated frames pending upload"}
              </span>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          {hasPhotos ? (
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 md:items-start">
              {PHOTOGRAPHY_ARCHIVE.map((photo, idx) => (
                <Reveal
                  key={photo.id}
                  delay={Math.min(idx * 0.04, 0.2)}
                  className={SPAN_CLASS_MAP[photo.aspect]}
                >
                  <figure className="group">
                    <button
                      type="button"
                      onClick={() => setActivePhoto(photo)}
                      data-cursor="VIEW"
                      aria-label={`Open photograph: ${photo.alt}`}
                      className="block w-full overflow-hidden border border-border bg-surface text-left focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <OptimizedImage
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(min-width: 768px) 55vw, 100vw"
                        priority={idx < 2}
                        className={ASPECT_CLASS_MAP[photo.aspect]}
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    </button>
                    {(photo.caption || photo.year) && (
                      <figcaption className="mt-3 flex items-baseline justify-between gap-4 type-caption text-muted-foreground">
                        <span>{photo.caption}</span>
                        {photo.year && <span className="type-meta">{photo.year}</span>}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              <div className="border border-border bg-surface/50 p-6 md:p-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-2 lg:col-span-8">
                    <div className="type-meta text-accent-text">Archive Ready</div>
                    <h2 className="type-h3 text-foreground">
                      Original photographs will be published here
                    </h2>
                    <p className="type-body-sm max-w-2xl text-muted-foreground">
                      No stock images or generated placeholders are used on this page. To add real
                      photographs, append entries to{" "}
                      <code className="rounded-[2px] border border-border bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">
                        PHOTOGRAPHY_ARCHIVE
                      </code>{" "}
                      in{" "}
                      <code className="rounded-[2px] border border-border bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">
                        src/data/photography.ts
                      </code>{" "}
                      with Cloudinary URLs or local assets in{" "}
                      <code className="rounded-[2px] border border-border bg-background px-1.5 py-0.5 font-mono text-xs text-foreground">
                        public/photography/
                      </code>
                      .
                    </p>
                  </div>
                  <div className="type-meta text-muted-foreground lg:col-span-4 lg:text-right">
                    Aspect ratios: 4:5 · 3:2 · 16:10 · 1:1
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                {PHOTOGRAPHY_SLOTS.map((slot) => (
                  <div key={slot.slot} className={slot.spanClass}>
                    <div
                      className={cn(
                        "flex flex-col justify-between border border-dashed border-border-strong bg-surface/30 p-6",
                        slot.aspectClass,
                      )}
                    >
                      <div className="flex items-center justify-between type-meta text-muted-foreground">
                        <span>{slot.slot}</span>
                        <span>{slot.ratioLabel}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-3 text-center">
                        <Camera className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
                        <p className="type-caption max-w-[24ch] text-muted-foreground">
                          Awaiting original photograph asset
                        </p>
                      </div>
                      <div className="type-meta text-muted-foreground">
                        aspect: &ldquo;{slot.aspect}&rdquo;
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          className="fixed inset-0 z-[220] flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActivePhoto(null)}
        >
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            aria-label="Close photograph viewer"
            className="fixed top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-border bg-background text-foreground hover:border-accent hover:text-accent-text"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div
            className="max-h-[88vh] max-w-5xl space-y-3"
            onClick={(event) => event.stopPropagation()}
          >
            <OptimizedImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              width={activePhoto.width}
              height={activePhoto.height}
              sizes="92vw"
              priority
              defaultWidth={1600}
              className="max-h-[80vh] border border-border"
              imgClassName="max-h-[80vh] w-auto object-contain"
            />
            {(activePhoto.caption || activePhoto.year) && (
              <div className="flex items-center justify-between type-caption text-muted-foreground">
                <span>{activePhoto.caption}</span>
                {activePhoto.year && <span className="type-meta">{activePhoto.year}</span>}
              </div>
            )}
          </div>
        </div>
      )}

      <ClosingCtaSection
        index="Connect"
        eyebrow="Collaborate"
        heading="Interested in visual direction or design work?"
      />
    </>
  );
}
