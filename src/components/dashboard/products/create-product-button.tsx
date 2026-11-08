'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Plus } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { CreateProductModal } from './create-product-modal';
export function CreateProductButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button size='sm' onClick={() => setIsOpen(true)}>
        Adicionar Produto
        <HugeiconsIcon icon={Plus} size={16} color='currentColor' />
      </Button>

      <CreateProductModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
