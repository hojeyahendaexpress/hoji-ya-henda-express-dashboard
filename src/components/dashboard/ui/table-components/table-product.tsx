'use client';

import { type VariantProps } from 'class-variance-authority';

import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { productImagesVariants } from './table-products-images';

interface TableProductProps extends VariantProps<typeof productImagesVariants> {
  image?: string;
  name: string;
  className?: string;
}

export function TableProduct({
  image,
  name,
  size,
  className,
}: TableProductProps) {
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <Avatar
        src={image}
        alt={`Product ${name}`}
        className={cn(
          productImagesVariants({ size }),
          'border border-background object-cover'
        )}
      />
      <p className='text-xs text-text-primary font-medium leading-5'>{name}</p>
    </div>
  );
}
