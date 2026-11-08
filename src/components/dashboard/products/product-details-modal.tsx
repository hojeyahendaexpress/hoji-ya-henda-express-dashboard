'use client';

import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalContent } from '@/components/dashboard/ui/modal-components/modal-content';
import { ModalHeader } from '@/components/dashboard/ui/modal-components/modal-header';
import { TableStatus } from '@/components/dashboard/ui/table-components';
import { useProductDetails } from '@/hooks/dashboard/products/use-product-details';
import type { ProductDetails } from '@/types/product-details';
import {
  CustomizeIcon,
  Money04Icon,
  PackageSentIcon,
  Store01Icon,
  ViewIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import type { ComponentProps, ReactNode } from 'react';
import { ProductConversionChart } from './product-conversion-chart';
import { ProductDetailsSkeleton } from './product-details-modal-skeleton';
import { ProductPerformanceChart } from './product-performance-chart';

type Icon = ComponentProps<typeof HugeiconsIcon>['icon'];

interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  productId: string | null;
  description?: string;
}

interface SummaryProps {
  product: ProductDetails;
  children: ReactNode;
}

interface MetaProps {
  label: string;
  value: string;
}

interface StatCardProps {
  icon: Icon;
  title: string;
  value: string;
  description?: string;
  valueClassName?: string;
}

function Summary({ product, children }: SummaryProps) {
  return (
    <div className='flex gap-5'>
      <Image
        src={product.imageUrl}
        alt={product.name}
        width={328}
        height={251}
        className='w-82 border border-border h-62.75 rounded-[12px] object-cover bg-secondary-background'
      />
      <div>
        <h2 className='text-xl font-bold text-text-primary mb-3'>
          {product.name}
        </h2>
        <TableStatus
          status={product.isActive ? 'active' : 'inactive'}
        />
        <div className='flex-col flex gap-1.5 mt-4'>{children}</div>
      </div>
    </div>
  );
}

function Meta({ label, value }: MetaProps) {
  return (
    <p className='text-text-secondary font-medium text-xs'>
      {label}: <span className='text-text-primary'>{value}</span>
    </p>
  );
}

function Stats({ children }: { children: ReactNode }) {
  return <div className='grid grid-cols-3 gap-3'>{children}</div>;
}

function StatCard({
  icon,
  title,
  value,
  description,
  valueClassName = 'text-text-primary',
}: StatCardProps) {
  return (
    <div className='bg-white rounded-[8px] py-3 px-2 border border-border w-full'>
      <div className='flex items-center gap-3'>
        <div className='rounded-full border border-border text-icon p-2 bg-[#F7F7FF]'>
          <HugeiconsIcon icon={icon} size={20} color='currentColor' />
        </div>
        <h3 className='text-text-primary font-medium text-sm'>
          {title}
        </h3>
      </div>
      <span
        className={`text-[20px] font-bold ${valueClassName} my-3 block`}
      >
        {value}
      </span>
      {description && (
        <p className='text-text-secondary font-medium text-xs'>
          {description}
        </p>
      )}
    </div>
  );
}

function ProductDetailsModalRoot({
  isOpen,
  onClose,
  productId,
  description,
}: ProductDetailsModalProps) {
  const { product, isLoading, isError } = useProductDetails(
    isOpen ? productId : null
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent className='max-w-[95vw]' onClose={onClose}>
        <ModalHeader
          title='Detalhes do produto'
          description={description}
        />

        {isLoading ? (
          <ProductDetailsSkeleton />
        ) : isError ? (
          <p className='text-text-secondary font-medium text-sm'>
            Não foi possível carregar os detalhes do produto.
          </p>
        ) : product ? (
          <div className='flex gap-20 items-start'>
            <Summary product={product}>
              <Meta label='Categoria' value={product.category} />
              <Meta
                label='Data de cadastro'
                value={product.createdAt}
              />
              <Meta
                label='Última atualização'
                value={product.updatedAt}
              />
            </Summary>

            <Stats>
              <StatCard
                icon={Money04Icon}
                title='Preço na App'
                value={product.price}
                description='Preço atual do produto'
              />
              <StatCard
                icon={Store01Icon}
                title='Lojas'
                value={product.stores}
                description='Lojas disponíveis'
              />
              <StatCard
                icon={PackageSentIcon}
                title='Quantidade Vendida'
                value={product.quantitySold}
                description='Total de unidades'
              />
              <StatCard
                icon={ViewIcon}
                title='Visualizações'
                value={product.views}
                description='Total de visualizações'
              />
              <StatCard
                icon={Money04Icon}
                title='Conversão'
                value={product.conversionRate}
                description='Vendas/Visualizações'
              />
              <StatCard
                icon={CustomizeIcon}
                title='Estado'
                value={product.status}
                description={
                  product.isActive
                    ? 'Produto disponível'
                    : 'Produto indisponível'
                }
                valueClassName={
                  product.isActive
                    ? 'text-[#00C853]'
                    : 'text-text-primary'
                }
              />
            </Stats>
          </div>
        ) : null}
        <div className='mt-6 grid grid-cols-[2fr_1fr] gap-6'>
          <ProductPerformanceChart />
          <ProductConversionChart />
        </div>
      </ModalContent>
    </Modal>
  );
}

const ProductDetailsModal = Object.assign(ProductDetailsModalRoot, {
  Summary,
  Meta,
  Stats,
  StatCard,
});

export default ProductDetailsModal;
