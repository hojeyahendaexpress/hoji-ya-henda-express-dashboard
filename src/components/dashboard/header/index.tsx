'use client';

import { DashboardNotificationButton } from './notification/DashboardNotificationButton';
import SearchAreaHeader from './searchArea';
import DashboardHeaderUserProfile from './user';

export default function HeaderDashboard() {
  return (
    <header className='bg-white p-4 px-8 flex items-center justify-between'>
      <SearchAreaHeader />

      <div className='flex gap-7 items-center'>
        <DashboardNotificationButton
          count={0}
          onClick={() => console.log('Notificações')}
        />
        <div className='w-px bg-border h-7'></div>
        <DashboardHeaderUserProfile />
      </div>
    </header>
  );
}
