import { invalidateCategoryQueries } from '@/hooks/categories/invalidate-category-queries';
import { useToast } from '@/hooks/ui/use-toast';
import { getErrorMessage } from '@/lib/error-handler';
import {
  useProductCategoryControllerCreate,
  useProductCategoryControllerUpdate,
} from '@/services/generated/api';
import { ProductCategoryResponseDTOIcon } from '@/services/generated/model';
import type { ProductCategoryResponseDTO } from '@/services/generated/model/productCategoryResponseDTO';
import type { ApiError } from '@/types/api-error';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const createCategorySchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome da categoria'),
  icon: z.string().trim().optional(),
});

export type CreateCategoryFormValues = z.infer<
  typeof createCategorySchema
>;

export function useCreateCategoryForm(
  onClose: () => void,
  category?: ProductCategoryResponseDTO | null
) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const createCategory = useProductCategoryControllerCreate();
  const updateCategory = useProductCategoryControllerUpdate();
  const getIcon = (icon: ProductCategoryResponseDTO['icon']) =>
    typeof icon === 'string' ? icon : '';

  const form = useForm<CreateCategoryFormValues>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      name: category?.name ?? '',
      icon: getIcon(category?.icon as ProductCategoryResponseDTOIcon),
    },
  });

  useEffect(() => {
    form.reset({
      name: category?.name ?? '',
      icon: getIcon(category?.icon as ProductCategoryResponseDTOIcon),
    });
  }, [category, form]);
  const onSubmit = form.handleSubmit(async (values) => {
    try {
      if (category) {
        await updateCategory.mutateAsync({
          id: category.id,
          data: { name: values.name, icon: values.icon || undefined },
        });
      } else {
        await createCategory.mutateAsync({
          data: { name: values.name, icon: values.icon || undefined },
        });
      }
      await invalidateCategoryQueries(queryClient);

      form.reset();
      onClose();
    } catch (error) {
      toast.show({
        title: getErrorMessage(error as ApiError),
        type: 'error',
      });
    }
  });

  const cancel = () => {
    form.reset();
    onClose();
  };

  return {
    form,
    onSubmit,
    cancel,
    isSubmitting:
      createCategory.isPending || updateCategory.isPending,
  };
}
