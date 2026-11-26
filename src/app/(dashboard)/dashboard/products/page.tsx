'use client';

import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import { CreateProductButton } from '@/components/dashboard/products/create-product-button';
import ProductsTable from '@/components/dashboard/products/product-table';
import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import {
  PackageIcon,
  Store01Icon,
  UserGroup02Icon,
} from '@hugeicons-pro/core-solid-rounded';

export default function ProdutosPage() {
  return (
    <main>
      <div className='flex justify-between items-center my-8'>
        <DashboardTitle title='Produtos' />
        <CreateProductButton />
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

      <ProductsTable />
    </main>
  );
}
