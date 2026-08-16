import { DeliveryCard } from '@/components/dashboard/map/deliveryCard.tsx';
import { MapView } from '@/components/dashboard/map/Map';
import { DashboardSquare03Icon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

export default function MapPage() {
  return (
    <div className='flex  h-full gap-2'>
      <div className='bg-white px-3 py-8 rounded-[18px] min-w-93'>
        <span className='text-text-primary font-medium mb-5.5 block'>Mapa</span>
        <div className='w-full border-b border-border flex items-center gap-5.5'>
          <div className='text-primary flex items-center gap-2 border-b-2 border-primary pb-1'>
            <HugeiconsIcon
              icon={DashboardSquare03Icon}
              size={18}
              color='currentColor'
            />
            <span className='text-xs font-medium'>Todos</span>
          </div>
          <div className='text-primary flex items-center gap-2 pb-1'>
            <div className='bg-primary w-2.5 h-2.5 rounded-full'></div>
            <span className='text-xs font-medium text-text-secondary'>
              Entregando
            </span>
          </div>
          <div className='text-primary flex items-center gap-2  pb-1'>
            <div className='bg-success w-2.5 h-2.5 rounded-full'></div>
            <span className='text-xs font-medium text-text-secondary'>
              Concluídos
            </span>
          </div>
        </div>
        <div className='mt-5.5'>
          <DeliveryCard
            orderNumber='192667'
            status='Entregando'
            progress={42}
            origin='Calena Rua da Malha 375 Avenida Rostov'
            destination='Jorge Neto'
            courier={{
              image: 'https://i.pravatar.cc/300',
              name: 'Miranda Belmonte',
              phone: '+244 934 819 255',
            }}
          />
        </div>
      </div>

      <div className='overflow-hidden rounded-[18px] border border-border w-full'>
        <MapView />
      </div>
    </div>
  );
}
