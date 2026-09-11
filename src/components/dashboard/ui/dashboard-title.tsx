interface DashboardTitleProps {
  title: string;
}

export default function DashboardTitle({ title }: DashboardTitleProps) {
  return <h3 className='text-base font-medium'>{title}</h3>;
}
