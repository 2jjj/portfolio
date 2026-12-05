import { useState } from "react";

type ProjectImageProps = {
  src: string;
  fallbacks?: string[];
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  decoding?: "async" | "sync" | "auto";
  draggable?: boolean;
};

/** Keeps project screenshots visible when one of the saved captures is missing. */
const ProjectImage = ({
  src,
  fallbacks = [],
  alt,
  className,
  loading = "lazy",
  decoding = "async",
  draggable = false,
}: ProjectImageProps) => {
  const sources = [...new Set([src, ...fallbacks].filter(Boolean))];
  const [failed, setFailed] = useState({ source: src, index: 0 });
  const sourceIndex = failed.source === src ? failed.index : 0;

  const currentSource = sources[sourceIndex];
  if (!currentSource) {
    return (
      <div className={`project-image-fallback ${className ?? ""}`} role="img" aria-label={alt}>
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={currentSource}
      alt={alt}
      className={className}
      loading={loading}
      decoding={decoding}
      draggable={draggable}
      onError={() =>
        setFailed((current) => ({
          source: src,
          index: current.source === src ? current.index + 1 : 1,
        }))
      }
    />
  );
};

export default ProjectImage;
