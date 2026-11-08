import type { QueryClient } from '@tanstack/react-query';

export function invalidateCategoryQueries(queryClient: QueryClient) {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: ['/product-category'],
    }),
    queryClient.invalidateQueries({
      queryKey: ['/product-category/categories'],
    }),
  ]);
}
