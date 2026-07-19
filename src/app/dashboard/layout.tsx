import HeaderDashboard from '@/components/dashboard/header';
import DashboardSidebar from '@/components/dashboard/sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <div className='flex min-h-dvh bg-secondary-background'>
        <DashboardSidebar />

        <div className='flex flex-1 flex-col'>
          <HeaderDashboard />
          <main className='flex-1 p-6'>{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
