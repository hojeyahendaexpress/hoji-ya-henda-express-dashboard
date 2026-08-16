import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import DashboardTitle from '@/components/dashboard/ui/DashboardTitle';
import RequestTable from '@/components/dashboard/ui/tableComponents/RequestTable';

export default function DashboardPage() {
  return (
    <main>
      <DashboardTitle title='Dashboard' />

      <div className='my-10 flex gap-3'>
        <DashboardStatCard></DashboardStatCard>
        <DashboardStatCard></DashboardStatCard>
        <DashboardStatCard></DashboardStatCard>
        <DashboardStatCard></DashboardStatCard>
      </div>
      <RequestTable />
    </main>
  );
}
