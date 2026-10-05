import { TableText } from '@/components/dashboard/ui/table-components';
import { useProductControllerFind } from '@/services/generated/api';

export default function ProductCount({ categoryId }: { categoryId: string }) {
  const { data, isLoading } = useProductControllerFind({
    categoryIds: [categoryId],
    page: 1,
    limit: 1,
  });

  return <TableText value={isLoading ? ' ' : String(data?.total ?? 0)} />;
}
