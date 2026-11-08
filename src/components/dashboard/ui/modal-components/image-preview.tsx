interface ImagePreviewProps {
  src?: unknown;
  alt?: string;
  className?: string;
}

export function ImagePreview({
  src,
  alt = 'Imagem',
  className,
}: ImagePreviewProps) {
  const url =
    typeof src === 'string' && src.trim() ? src.trim() : null;

  if (!url) return null;

  return (
    <div
      className={`overflow-hidden rounded-lg border border-border ${className ?? 'h-32 w-32'}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={alt}
        className='h-full w-full object-cover'
      />
    </div>
  );
}
