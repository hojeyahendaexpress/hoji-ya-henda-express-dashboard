import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  DashboardSquare02Icon,
  MapsLocation02Icon,
  PackageIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
export default function DashboardSidebar() {
  return (
    <div>
      <Sidebar>
        <SidebarHeader>
          <div className='py-9 '>
            <Image
              src='/logo.svg'
              alt='logo'
              width={206}
              height={45.00065994262695}
              className='object-cover'
            />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup label='Navegação'>
            <SidebarMenu>
              <SidebarMenuItem
                icon={
                  <HugeiconsIcon
                    icon={DashboardSquare02Icon}
                    size={24}
                    color='currentColor'
                  />
                }
                label='Dashboard'
              />
              <SidebarMenuItem
                icon={
                  <HugeiconsIcon
                    icon={MapsLocation02Icon}
                    size={24}
                    color='currentColor'
                  />
                }
                active
                label='Mapas'
              />
              <SidebarMenuItem
                icon={
                  <HugeiconsIcon
                    icon={PackageIcon}
                    size={24}
                    color='currentColor'
                  />
                }
                label='Produtos'
              />
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </div>
  );
}
