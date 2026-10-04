import { Avatar } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetProfile } from '@/hooks/api/profile/use-get-profile';

export default function DashboardHeaderUserProfile() {
  const { profile, isProfileLoading } = useGetProfile();

  if (isProfileLoading) {
    return <DashboardHeaderUserProfileSkeleton />;
  }

  return (
    <div className='flex gap-3 items-center'>
      <Avatar src={profile?.profile.avatarUrl as string | null} />
      <div>
        <h3 className='text-sm font-semibold leading-none'>{profile?.name}</h3>
        <span className='text-text-secondary text-xs leading-none'>
          hojeyahendaexpress@gmail.com
        </span>
      </div>
    </div>
  );
}

export function DashboardHeaderUserProfileSkeleton() {
  return (
    <div className='flex gap-3 items-center'>
      <Skeleton className='size-11 rounded-full' />
      <div className='flex flex-col gap-1.5'>
        <Skeleton className='h-3.5 w-28 rounded' />
        <Skeleton className='h-3 w-40 rounded' />
      </div>
    </div>
  );
}
