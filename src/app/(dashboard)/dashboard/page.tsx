import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import RequestTable from '@/components/dashboard/ui/table-components/request-table';
import {
  PackageIcon,
  Store01Icon,
  UserGroup02Icon,
} from '@hugeicons-pro/core-solid-rounded';
export default function DashboardPage() {
  return (
    <main>
      <DashboardTitle title='Dashboard' />

      <div className='my-10 flex gap-3 flex-wrap'>
        <DashboardStatCard
          title='Receitas'
          value='340.465 Kz'
          percentage='48%'
          isIncrease
        />

        <DashboardStatCard
          icon={PackageIcon}
          title='Pedidos'
          value='1.245'
          percentage='24%'
          isIncrease
        />

        <DashboardStatCard
          icon={Store01Icon}
          title='Lojas'
          value='86'
          percentage='12%'
          isIncrease={false}
        />

        <DashboardStatCard
          icon={UserGroup02Icon}
          title='Usuários'
          value='4.320'
          percentage='18%'
          isIncrease
        />
      </div>
      <RequestTable />
    </main>
  );
}
