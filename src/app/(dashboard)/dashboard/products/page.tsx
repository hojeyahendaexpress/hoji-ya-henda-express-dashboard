'use client';

import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import ProductsTable from '@/components/dashboard/products/product-table';
import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalHeader } from '@/components/dashboard/ui/modal-components/modal-header';
import { Button } from '@/components/ui/Button';
import {
  PackageIcon,
  Plus,
  Store01Icon,
  UserGroup02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';

export default function ProdutosPage() {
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
        <Button size='sm' variant='outline' onClick={() => setIsEditOpen(true)}>
          Editar produto
        </Button>
      </div>

      <ProductsTable />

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
