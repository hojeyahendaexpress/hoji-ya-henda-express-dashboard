import { useProductCategoryControllerCreate } from '@/services/generated/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const createCategorySchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome da categoria'),
  icon: z.string().trim().optional(),
});

export type CreateCategoryFormValues = z.infer<
  typeof createCategorySchema
>;

export function useCreateCategoryForm(onClose: () => void) {
  const queryClient = useQueryClient();
  const createCategory = useProductCategoryControllerCreate();

  const form = useForm<CreateCategoryFormValues>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: { name: '', icon: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await createCategory.mutateAsync({
      data: { name: values.name, icon: values.icon || undefined },
    });
    await queryClient.invalidateQueries({
      queryKey: ['/product-category'],
    });

    form.reset();
    onClose();
  });

  const cancel = () => {
    form.reset();
    onClose();
  };

  return {
    form,
    onSubmit,
    cancel,
    isSubmitting: createCategory.isPending,
  };
}
