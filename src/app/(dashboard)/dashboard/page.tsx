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
        <DashboardStatCard title='Receitas'></DashboardStatCard>
        <DashboardStatCard
          icon={PackageIcon}
          title='Pedidos'
        ></DashboardStatCard>
        <DashboardStatCard icon={Store01Icon} title='Lojas'></DashboardStatCard>
        <DashboardStatCard
          icon={UserGroup02Icon}
          title='Usuários'
        ></DashboardStatCard>
      </div>
      <RequestTable />
    </main>
  );
}
