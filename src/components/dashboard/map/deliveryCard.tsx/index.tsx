import {
  Call02Icon,
  MapsLocation01Icon,
  PackageIcon,
  Store01Icon,
  User02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/Button';
import { ArrowRight01Icon } from '@hugeicons-pro/core-stroke-rounded';
import Image from 'next/image';

type DeliveryCardProps = {
  orderNumber: string;
  status: string;
  progress: number;
  origin: string;
  destination: string;
  courier: {
    image: string;
    name: string;
    phone: string;
  };
};

export function DeliveryCard(props: DeliveryCardProps) {
  return (
    <div className='rounded-lg border border-border bg-white p-3 shadow-sm'>
      <DeliveryHeader orderNumber={props.orderNumber} status={props.status} />

      <DeliveryProgress progress={props.progress} />

      <DeliveryLocations
        origin={props.origin}
        destination={props.destination}
      />

      <DeliveryCourier {...props.courier} />
    </div>
  );
}

type DeliveryHeaderProps = {
  orderNumber: string;
  status: string;
};

export function DeliveryHeader({ orderNumber, status }: DeliveryHeaderProps) {
  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-2'>
        <div className='rounded-md border border-border bg-white p-1 shadow-sm text-icon'>
          <HugeiconsIcon icon={PackageIcon} size={18} color='currentColor' />
        </div>

        <span className='text-xs font-medium text-text-primary'>
          #{orderNumber}
        </span>
      </div>

      <div className='flex items-center gap-2 rounded-full bg-primary/20 px-2 py-1.5 text-primary'>
        <div className='h-2.5 w-2.5 rounded-full bg-primary' />

        <span className='text-xs font-medium'>{status}</span>

        <HugeiconsIcon icon={ArrowRight01Icon} size={18} color='currentColor' />
      </div>
    </div>
  );
}

type DeliveryCourierProps = {
  image: string;
  name: string;
  phone: string;
};

export function DeliveryCourier({ image, name, phone }: DeliveryCourierProps) {
  return (
    <>
      <div className='my-5 border-b border-border' />

      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <Avatar className='size-9' src={image} alt={name} />

          <div>
            <h3 className='font-medium text-sm leading-2'>{name}</h3>

            <span className='text-text-secondary text-xs leading-0'>
              {phone}
            </span>
          </div>
        </div>

        <Button className='p-0 h-7 w-7 items-center justify-center rounded-full'>
          <HugeiconsIcon icon={Call02Icon} size={16} color='currentColor' />
        </Button>
      </div>
    </>
  );
}

type DeliveryLocationsProps = {
  origin: string;
  destination: string;
};

export function DeliveryLocations({
  origin,
  destination,
}: DeliveryLocationsProps) {
  return (
    <div className='mt-6 flex items-start justify-between'>
      <div className='flex gap-2'>
        <HugeiconsIcon
          icon={MapsLocation01Icon}
          size={20}
          className='text-icon mt-0.5 shrink-0'
        />

        <span className='text-xs leading-4 text-text-secondary'>{origin}</span>
      </div>

      <div className='w-[40%]'>
        <div className='flex gap-2 items-center'>
          <HugeiconsIcon
            icon={User02Icon}
            size={20}
            className='text-icon mt-0.5 shrink-0'
          />

          <span className='text-xs leading-4 text-text-secondary'>
            {destination}
          </span>
        </div>
      </div>
    </div>
  );
}

type DeliveryProgressProps = {
  progress?: number;
};

export function DeliveryProgress({ progress = 40 }: DeliveryProgressProps) {
  return (
    <div className='relative flex items-center w-full mt-6'>
      <div className=' w-5.5 h-5.5 flex items-center justify-center border border-primary rounded-full '>
        <div className='bg-primary w-4.5 h-4.5 flex items-center justify-center text-white rounded-full'>
          <HugeiconsIcon icon={Store01Icon} size={16} color='currentColor' />
        </div>
      </div>

      <div className='relative mx-1 flex-1 h-0.5'>
        <div className='absolute inset-0 border-t-2 border-dashed border-text-secondary' />

        <div
          className='absolute left-0 top-0 h-0.5 bg-primary'
          style={{ width: `${progress}%` }}
        />

        <div
          className='absolute -top-6.5 -translate-x-1/2'
          style={{ left: `${progress}%` }}
        >
          <div className='relative'>
            <Image
              height={26}
              width={19}
              src={'/dashboard/marker.svg'}
              alt={'marker'}
            ></Image>
          </div>
        </div>
      </div>
      <div className=' w-5.5 h-5.5 flex items-center justify-center border border-border rounded-full '>
        <div className='bg-text-secondary w-4.5 h-4.5 flex items-center justify-center text-white rounded-full'>
          <HugeiconsIcon icon={User02Icon} size={16} color='currentColor' />
        </div>
      </div>
    </div>
  );
}
