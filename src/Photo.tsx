import type { ImgHTMLAttributes } from "react";
/** Responsive local derivatives of the illustrative photography. */
export default function Photo({
  src,
  alt = "",
  sizes = "(max-width: 550px) 100vw, (max-width: 1000px) 55vw, 800px",
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  return (
    <img
      {...rest}
      alt={alt}
      loading={
        rest.fetchPriority === "high" ? "eager" : (rest.loading ?? "lazy")
      }
      src={src}
      srcSet={
        src.replace(".webp", "-480.webp") +
        " 480w, " +
        src.replace(".webp", "-800.webp") +
        " 800w, " +
        src +
        " " +
        (src.endsWith("0b64ff95f26d.webp") ? "1920w" : "1100w")
      }
      sizes={sizes}
    />
  );
}
