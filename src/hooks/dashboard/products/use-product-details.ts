'use client';

import {
  formatCount,
  formatDate,
  formatKz,
  formatPercent,
  formatText,
} from '@/lib/utils/format-metrics';
import { useProductControllerGetByDetails } from '@/services/generated/api';
import type { ProductDetails } from '@/types/product-details';

const FALLBACK_IMAGE = '/auth-image.png';

export function useProductDetails(productId: string | null) {
  const { data, isLoading, isError } =
    useProductControllerGetByDetails(productId ?? '', {
      query: { enabled: !!productId },
    });

  const imageUrl = data?.files.find(
    (file) => typeof file.url === 'string' && file.url
  )?.url;

  const views = Number(null) || 0;
  const quantitySold = Number(null) || 0;

  const product: ProductDetails | null = data
    ? {
        id: formatText(data.id),
        name: formatText(data.name),
        imageUrl: formatText(imageUrl, FALLBACK_IMAGE),
        category: formatText(data.category?.name),
        createdAt: formatDate(null),
        updatedAt: formatDate(null),
        price: formatKz(data?.basePrice),
        stores: formatCount(null),
        quantitySold: formatCount(quantitySold),
        views: formatCount(views),
        conversionRate: formatPercent(
          views > 0 ? (quantitySold / views) * 100 : 0
        ),
        status: data.isActive ? 'Ativo' : 'Inativo',
        isActive: data.isActive,
      }
    : null;

  return { product, isLoading, isError };
}
