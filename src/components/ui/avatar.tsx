'use client';

import { User03Icon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { cva, type VariantProps } from 'class-variance-authority';
import Image from 'next/image';
import { useMemo, useState } from 'react';

import { cn } from '@/lib/utils';

const avatarVariants = cva(
  'relative bg-input flex border border-border shrink-0 items-center justify-center overflow-hidden rounded-full  text-icon font-semibold select-none',
  {
    variants: {
      size: {
        sm: 'size-8 text-xs',
        md: 'size-10.5 text-sm',
        lg: 'size-14 text-lg',
        xl: 'size-20 text-2xl',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

const iconSizes = {
  sm: 16,
  md: 20,
  lg: 28,
  xl: 36,
} as const;

interface AvatarProps extends VariantProps<typeof avatarVariants> {
  src?: string | null;
  alt?: string;
  name?: string;
  className?: string;
}

export function Avatar({ src, alt, name, size, className }: AvatarProps) {
  const [imageError, setImageError] = useState(false);

  const initials = useMemo(() => {
    if (!name) return '';

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join('')
      .toUpperCase();
  }, [name]);

  const showImage = Boolean(src && !imageError);
  const imageSizes = {
    sm: '32px',
    md: '42px',
    lg: '56px',
    xl: '80px',
  } as const;
  return (
    <div className={cn(avatarVariants({ size }), className)}>
      {showImage ? (
        <Image
          src={src ?? ''}
          alt={alt ?? name ?? 'Avatar'}
          fill
          className='object-cover'
          sizes={imageSizes[size ?? 'md']}
          onError={() => setImageError(true)}
        />
      ) : initials ? (
        <span>{initials}</span>
      ) : (
        <HugeiconsIcon icon={User03Icon} size={iconSizes[size ?? 'md']} />
      )}
    </div>
  );
}
