'use client';

import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import UsersTable from '@/components/dashboard/users/users-table';

import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import {
  User03Icon,
  UserBlock02Icon,
  UserCheck02Icon,
} from '@hugeicons-pro/core-solid-rounded';

import { UserMinus01Icon } from '@hugeicons-pro/core-solid-rounded';

export default function UsersPage() {
  return (
    <main>
      <DashboardTitle title='Usuários' />

      <div className='my-10 flex gap-3 flex-wrap'>
        <DashboardStatCard
          icon={User03Icon}
          title='Total de Usuários'
          value='1.245'
          percentage='12%'
          isIncrease
        />

        <DashboardStatCard
          icon={UserCheck02Icon}
          title='Usuários Ativos'
          value='982'
          percentage='08%'
          isIncrease
        />

        <DashboardStatCard
          icon={UserMinus01Icon}
          title='Usuários Inativos'
          value='198'
          percentage='05%'
          isIncrease={false}
        />

        <DashboardStatCard
          icon={UserBlock02Icon}
          title='Usuários Bloqueados'
          value='65'
          percentage='02%'
          isIncrease={false}
        />
      </div>

      <UsersTable />
    </main>
  );
}
