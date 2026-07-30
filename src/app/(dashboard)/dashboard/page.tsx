import DashboardStatCard from '@/components/dashboard/dashboard-stat-card';
import DashboardTitle from '@/components/dashboard/ui/DashboardTitle';
import RequestTable from '@/components/dashboard/ui/tableComponents/RequestTable';

export default function Dashboard() {
  return (
    <main className=''>
      <div className='my-10'>
        <DashboardTitle title='Dashboard' />
      </div>
      <div className='my-10'>
        <DashboardStatCard></DashboardStatCard>
      </div>
      <RequestTable />
    </main>
  );
}
