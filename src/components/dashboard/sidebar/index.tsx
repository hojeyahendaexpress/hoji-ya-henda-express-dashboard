'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { dashboardSidebarItems } from './constants/dashboard-sidebar-items';
export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <div>
      <Sidebar>
        <SidebarHeader>
          <div className='py-9 '>
            <Image
              src='/logo.svg'
              alt='logo'
              loading='eager'
              width={206}
              height={45.00065994262695}
              className='object-cover w-auto'
            />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup label='Navegação'>
            <SidebarMenu>
              {dashboardSidebarItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <SidebarMenuItem
                    active={pathname === item.href}
                    label={item.label}
                    icon={
                      <HugeiconsIcon
                        icon={item.icon}
                        size={24}
                        color='currentColor'
                      />
                    }
                  />
                </Link>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
