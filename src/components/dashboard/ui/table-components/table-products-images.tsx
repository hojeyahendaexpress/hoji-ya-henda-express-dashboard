'use client';

import { cva, type VariantProps } from 'class-variance-authority';

import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export const productImagesVariants = cva('', {
  variants: {
    size: {
      sm: 'h-7 w-7',
      md: 'h-8 w-8',
      lg: 'h-12 w-12',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

interface TableProductsImagesProps extends VariantProps<
  typeof productImagesVariants
> {
  images: string[];
  maxVisible?: number;
  className?: string;
}

export function TableProductsImages({
  images,
  maxVisible = 3,
  size,
  className,
}: TableProductsImagesProps) {
  const visibleImages = images.slice(0, maxVisible);
  const remainingImages = images.length - visibleImages.length;

  return (
    <div className={cn('flex items-center', className)}>
      {visibleImages.map((src, index) => (
        <Avatar
          key={src}
          src={src}
          alt={`Product ${index + 1}`}
          className={cn(
            productImagesVariants({ size }),
            'border border-background object-cover',
            index !== 0 && '-ml-2'
          )}
        />
      ))}

      {remainingImages > 0 && (
        <div
          style={{ zIndex: 999 }}
          className={cn(
            productImagesVariants({ size }),
            '-ml-2 relative flex items-center justify-center rounded-full border border-white bg-[#F0F3F7] text-xs font-medium text-text-primary'
          )}
        >
          +{remainingImages}
        </div>
      )}
    </div>
  );
}
