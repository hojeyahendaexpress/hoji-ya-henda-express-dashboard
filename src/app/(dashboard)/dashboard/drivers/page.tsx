'use client';

import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import DriversTable from '@/components/dashboard/drivers/drivers-table';
import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import { drivers } from '@/data/drivers';
import {
  User03Icon,
  UserBlock02Icon,
  UserCheck02Icon,
  UserMinus01Icon,
} from '@hugeicons-pro/core-solid-rounded';

import { Button } from '@/components/ui/Button';
import { Plus } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

export default function DrivesPage() {
  return (
    <main>
      <div className='flex justify-between items-center my-8'>
        <DashboardTitle title='Motoristas' />
        <Button size='sm' onClick={() => {}}>
          Cadastrar Motorista
          <HugeiconsIcon icon={Plus} size={16} color='currentColor' />
        </Button>
      </div>

      <div className='my-10 flex flex-wrap gap-3'>
        <DashboardStatCard
          icon={User03Icon}
          title='Total de motoristas'
          value={String(drivers.length)}
          percentage='12%'
          isIncrease
        />
        <DashboardStatCard
          icon={UserCheck02Icon}
          title='Motoristas em atividade'
          value={String(
            drivers.filter((driver) => driver.status === 'active').length
          )}
          percentage='08%'
          isIncrease
        />
        <DashboardStatCard
          icon={UserBlock02Icon}
          title='Motoristas da empresa'
          value={String(
            drivers.filter((driver) => driver.companyDriver).length
          )}
          percentage='05%'
          isIncrease
        />
        <DashboardStatCard
          icon={UserMinus01Icon}
          title='Prestadores de serviço'
          value={String(
            drivers.filter((driver) => !driver.companyDriver).length
          )}
          percentage='04%'
          isIncrease
        />
      </div>

      <DriversTable />
    </main>
  );
}
