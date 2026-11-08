import { Skeleton } from '@/components/ui/skeleton';

export function ProductDetailsSkeleton() {
  return (
    <div className='flex items-start gap-10' aria-busy='true'>
      <div className='flex shrink-0 gap-5'>
        <Skeleton className='h-62.75 w-82 rounded-[12px]' />
        <div className='flex flex-col gap-3'>
          <Skeleton className='h-6 w-40' />
          <Skeleton className='h-6 w-20 rounded-full' />
          <div className='mt-4 flex flex-col gap-2'>
            <Skeleton className='h-3 w-32' />
            <Skeleton className='h-3 w-40' />
            <Skeleton className='h-3 w-36' />
          </div>
        </div>
      </div>

      <div className='grid grid-cols-3 gap-3'>
        {Array.from({ length: 6 }).map((item, i) => (
          <div
            key={i}
            className='w-full rounded-[8px] border border-border bg-white px-2 py-3'
          >
            <div className='flex items-center gap-3'>
              <Skeleton className='size-9 rounded-full' />
              <Skeleton className='h-4 w-24' />
            </div>
            <Skeleton className='my-3 h-6 w-20' />
            <Skeleton className='h-3 w-28' />
          </div>
        ))}
      </div>
    </div>
  );
}
