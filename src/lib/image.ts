
import imageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "sanity:client";

const builder = imageUrlBuilder(sanityClient);

// Standard responsive image widths.
export const IMAGE_WIDTHS = [
  320,
  480,
  640,
  800,
  1024,
  1280,
  1600,
  1920,
] as const;

type ImageOptions = {
  width?: number;
  height?: number;
  quality?: number;
  fit?: "crop" | "max";
};

export function getImageUrl(
  source: string,
  options: ImageOptions = {}
) {
  const {
    width = 800,
    height,
    quality = 80,
    fit = "max",
  } = options;

  let image = builder
    .image(source)
    .width(width)
    .quality(quality)
    .auto("format")
    .fit(fit);

  if (height) {
    image = image.height(height);
  }

  return image.url();
}

export function getImageSrcSet(
  source: string,
  options: ImageOptions = {}
) {
  const {
    width = 800,
    height,
    quality = 80,
    fit = "max",
  } = options;

  return IMAGE_WIDTHS
    .filter((size) => size <= width)
    .map((size) => {
      const url = getImageUrl(source, {
        width: size,
        height: height
          ? Math.round(height * size / width)
          : undefined,
        quality,
        fit,
      });

      return `${url} ${size}w`;
    })
    .join(", ");
}
