'use client';

import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import ProductsTable from '@/components/dashboard/products/product-table';
import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalContent } from '@/components/dashboard/ui/modal-components/modal-content';
import { ModalHeader } from '@/components/dashboard/ui/modal-components/modal-header';
import { TableStatus } from '@/components/dashboard/ui/table-components';
import { Button } from '@/components/ui/Button';
import {
  PackageIcon,
  Plus,
  Store01Icon,
  UserGroup02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import { useState } from 'react';

export default function ProdutosPage() {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  return (
    <main>
      <div className='flex justify-between items-center my-8'>
        <DashboardTitle title='Produtos' />
        <Button size='sm'>
          Adicionar Produto
          <HugeiconsIcon icon={Plus} size={16} color='currentColor' />
        </Button>
      </div>

      <div className='my-10 flex gap-3 flex-wrap'>
        <DashboardStatCard
          title='Total de Produtos'
          value='340.465 Kz'
          percentage='48%'
          isIncrease
        />

        <DashboardStatCard
          icon={PackageIcon}
          title='Total de Vendas'
          value='120.450 Kz'
          percentage='24%'
          isIncrease
        />

        <DashboardStatCard
          icon={Store01Icon}
          title='Vendidas Hoje'
          value='8.450 Kz'
          percentage='12%'
          isIncrease={false}
        />

        <DashboardStatCard
          icon={UserGroup02Icon}
          title='Ativos/Inativo'
          value='1.240'
          percentage='88%'
          isIncrease
        />
      </div>

      <div className='flex gap-3 mb-6'>
        <Button
          size='sm'
          variant='outline'
          onClick={() => setIsDetailsOpen(true)}
        >
          Ver detalhes do produto
        </Button>
        <Button size='sm' variant='outline' onClick={() => setIsEditOpen(true)}>
          Editar produto
        </Button>
      </div>

      <ProductsTable />

      <Modal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)}>
        <ModalContent onClose={() => setIsDetailsOpen(false)}>
          <ModalHeader
            title='Detalhes do produto'
            description=' Cadastre-se em poucos passos e acesse fornecedores e compradores
              verificados em toda Angola'
          />

          <div className='flex gap-20 items-start'>
            <div className='flex gap-5'>
              <Image
                src={'/auth-image.png'}
                alt={'Product name here'}
                width={328}
                height={251}
                objectFit='cover'
                className='w-82 border border-border h-62.75 rounded-[12px] object-cover bg-secondary-background'
              ></Image>
              <div>
                <h2 className='text-xl font-bold text-text-primary mb-3'>
                  Sapato Loro Piana
                </h2>
                <TableStatus status='active' />
                <div className='flex-col flex gap-1.5 mt-4'>
                  <p className='text-text-secondary font-medium text-xs'>
                    Categoria:{' '}
                    <span className='text-text-primary'>Calçado</span>
                  </p>
                  <p className='text-text-secondary font-medium text-xs'>
                    Data de cadastro:
                    <span className='text-text-primary'> 12/04/2024</span>
                  </p>
                  <p className='text-text-secondary font-medium text-xs'>
                    Ultima Atualização:
                    <span className='text-text-primary'> 12/04/2024</span>
                  </p>
                </div>
              </div>
            </div>
            <div className='flex gap-3 flex-wrap'>
              <div className='bg-white rounded-[8px] py-3 px-2 border border-border w-53.25'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-full border border-border text-icon p-2 bg-[#F7F7FF]'>
                      <HugeiconsIcon
                        icon={PackageIcon}
                        size={20}
                        color='currentColor'
                      />
                    </div>
                    <h3 className='text-text-primary font-medium text-sm'>
                      {'Preço Na App'}
                    </h3>
                  </div>
                  <div></div>
                </div>

                <span className='text-[20px] font-bold text-text-primary my-3 block'>
                  340.465 Kz
                </span>
                <div className='flex items-center justify-between gap-2'>
                  <p className='text-text-secondary font-medium text-xs'></p>
                </div>
              </div>
              <div className='bg-white rounded-[8px] py-3 px-2 border border-border w-53.25'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-full border border-border text-icon p-2 bg-[#F7F7FF]'>
                      <HugeiconsIcon
                        icon={PackageIcon}
                        size={20}
                        color='currentColor'
                      />
                    </div>
                    <h3 className='text-text-primary font-medium text-sm'>
                      Lojas
                    </h3>
                  </div>
                  <div></div>
                </div>

                <span className='text-[20px] font-bold text-text-primary my-3 block'>
                  304
                </span>
                <div className='flex items-center justify-between gap-2'>
                  <p className='text-text-secondary font-medium text-xs'>
                    Lojas disponíveis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ModalContent>
      </Modal>

      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)}>
        <Modal.Content onClose={() => setIsEditOpen(false)}>
          <ModalHeader
            title='Editar Produto'
            description=' Cadastre-se em poucos passos e acesse fornecedores e compradores
              verificados em toda Angola'
          />
          <div></div>
        </Modal.Content>
      </Modal>
    </main>
  );
}
