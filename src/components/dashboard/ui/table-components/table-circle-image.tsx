'use client';

import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface TableCircleImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

export function TableCircleImage({
  src,
  alt,
  className,
}: TableCircleImageProps) {
  return (
    <Avatar
      src={src ?? undefined}
      alt={alt}
      className={cn(
        'size-10 rounded-full object-cover border-none!',
        className
      )}
    />
  );
}
