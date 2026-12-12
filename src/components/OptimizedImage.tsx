import { buildCloudinarySrcSet, buildCloudinaryUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  defaultWidth?: number;
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className,
  imgClassName,
  defaultWidth = 1080,
}: OptimizedImageProps) {
  const optimizedSrc = buildCloudinaryUrl(src, { width: defaultWidth });
  const srcSet = buildCloudinarySrcSet(src);

  return (
    <div className={cn("relative overflow-hidden bg-surface", className)}>
      <img
        src={optimizedSrc}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}
