import { Avatar } from '@/components/ui/avatar';

export default function DashboardHeaderUserProfile() {
  return (
    <div className='flex gap-3 items-center'>
      <Avatar src={'https://i.pravatar.cc/300'} />
      <div>
        <h3 className='text-sm font-semibold leading-none'>Aguinaldo Camone</h3>
        <span className='text-text-secondary text-xs leading-none'>
          aguinaldocambriz@gmail.com
        </span>
      </div>
    </div>
  );
}
