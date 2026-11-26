import HeaderDashboard from '@/components/dashboard/header';
import DashboardSidebar from '@/components/dashboard/sidebar';
import { KeepAlive } from '@/components/ui/keep-alive';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AlertProvider } from '@/providers/alert-provider';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AlertProvider>
      <KeepAlive />
      <SidebarProvider>
        <div className='flex min-h-dvh w-full bg-secondary-background'>
          <DashboardSidebar />

          <div className='flex min-w-0 flex-1 flex-col'>
            <HeaderDashboard />

            <main className='min-w-0 flex-1 p-5'>{children}</main>
          </div>
        </div>
      </SidebarProvider>
    </AlertProvider>
  );
}
