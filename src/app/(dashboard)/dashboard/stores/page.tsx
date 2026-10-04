'use client';

import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import { CreateStoreModal } from '@/components/dashboard/stores/create-store-modal';
import StoresTable from '@/components/dashboard/stores/stores-table';
import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import { Button } from '@/components/ui/Button';
import {
  PackageIcon,
  Plus,
  ShoppingBag01Icon,
  Store01Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

import { useStoreModal } from '@/hooks/dashboard/stores/use-store-modal';

export default function StoresPage() {
  const { isOpen, openModal, closeModal } = useStoreModal();

  return (
    <main>
      <div className='flex justify-between items-center my-8'>
        <DashboardTitle title='Lojas' />
        <Button size='sm' onClick={openModal}>
          Cadastrar Lojas
          <HugeiconsIcon icon={Plus} size={16} color='currentColor' />
        </Button>
      </div>

      <div className='my-10 flex gap-3 flex-wrap'>
        <DashboardStatCard
          title='Total de Lojas'
          value='86'
          percentage='12%'
          isIncrease
        />

        <DashboardStatCard
          icon={PackageIcon}
          title='Total de Produtos'
          value='1.845'
          percentage='85%'
          isIncrease
        />

        <DashboardStatCard
          icon={ShoppingBag01Icon}
          title='Total de Vendas'
          value='340.465 Kz'
          percentage='24%'
          isIncrease
        />

        <DashboardStatCard
          icon={Store01Icon}
          title='Lojas Ativas'
          value='72'
          percentage='52%'
          isIncrease={false}
        />
      </div>

      <StoresTable />

      <CreateStoreModal isOpen={isOpen} onClose={closeModal} />
    </main>
  );
}
