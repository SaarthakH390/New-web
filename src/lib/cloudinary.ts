export const CLOUDINARY_CLOUD_NAME = "dejsjr4bq";
export const DEFAULT_IMAGE_WIDTHS = [480, 768, 1080, 1440, 1920] as const;

export interface CloudinaryTransformOptions {
  width?: number;
  quality?: "auto" | "auto:best" | "auto:good";
  format?: "auto";
}

export function buildCloudinaryUrl(
  src: string,
  options: CloudinaryTransformOptions = {},
): string {
  if (!src.includes("res.cloudinary.com") || !src.includes("/upload/")) {
    return src;
  }

  const { width, quality = "auto", format = "auto" } = options;
  const transforms = [`f_${format}`, `q_${quality}`];
  if (width) {
    transforms.push(`w_${width}`, "c_limit");
  }

  return src.replace("/upload/", `/upload/${transforms.join(",")}/`);
}

export function buildCloudinarySrcSet(
  src: string,
  widths: readonly number[] = DEFAULT_IMAGE_WIDTHS,
): string | undefined {
  if (!src.includes("res.cloudinary.com") || !src.includes("/upload/")) {
    return undefined;
  }

  return widths
    .map((width) => `${buildCloudinaryUrl(src, { width })} ${width}w`)
    .join(", ");
}
