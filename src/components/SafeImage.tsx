import { useState, type ImgHTMLAttributes } from "react";

/** Image that swaps to a labelled placeholder when the file fails to load. */
export function SafeImage({
  alt,
  className,
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`image-fallback mono ${className ?? ""}`}>
        <span>{alt}</span>
      </div>
    );
  }
  return <img alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
