import { TableText } from '@/components/dashboard/ui/table-components';

export default function ProductCount({ count }: { count: number }) {
  return <TableText value={String(count)} />;
}
