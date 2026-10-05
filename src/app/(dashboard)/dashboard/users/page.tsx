'use client';

import DashboardTitle from '@/components/dashboard/ui/dashboard-title';

import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import { User03Icon } from '@hugeicons-pro/core-solid-rounded';

import {
  UserBlock02Icon,
  UserCheck02Icon,
  UserMinus02Icon,
} from '@hugeicons-pro/core-solid-sharp';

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
          icon={UserMinus02Icon}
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
    </main>
  );
}
