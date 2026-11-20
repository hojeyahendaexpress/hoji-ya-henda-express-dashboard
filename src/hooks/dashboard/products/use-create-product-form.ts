'use client';

import { useProductControllerCreate } from '@/services/generated/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

const productSchema = z.object({
  category: z.string().min(1, 'Selecione a categoria'),
  subcategory: z.string().min(1, 'Selecione a subcategoria'),
  store: z.string().min(1, 'Selecione a loja'),
  name: z.string().min(2, 'O nome do produto é obrigatório'),
  storePrice: z.string().min(1, 'Informe o preço da loja'),
  appPrice: z.string().min(1, 'Informe o preço na app'),
  description: z.string().min(10, 'Escreva uma descrição'),
  colors: z.array(z.string()).optional(),
  sizes: z.array(z.string()).optional(),
  images: z
    .array(z.instanceof(File))
    .min(1, 'Adicione pelo menos uma imagem'),
});

export type ProductFormValues = z.infer<typeof productSchema>;

interface UseCreateProductFormProps {
  defaultValues?: Partial<ProductFormValues>;
  onSuccess?: () => void;
}

export function useCreateProductForm({
  defaultValues,
  onSuccess,
}: UseCreateProductFormProps = {}) {
  const { mutateAsync: createProduct, isPending: isCreatingProduct } =
    useProductControllerCreate();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      category: '',
      subcategory: '',
      store: '',
      name: '',
      storePrice: '',
      appPrice: '',
      description: '',
      colors: [],
      sizes: [],
      images: [],
      ...defaultValues,
    },
  });

  const images = useWatch({ control: form.control, name: 'images' });

  const setImages = (files: File[]) =>
    form.setValue('images', files, {
      shouldValidate: true,
      shouldDirty: true,
    });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await createProduct({
        data: {
          categoryId: values.category,
          subCategoryId: values.subcategory || null,
          storeId: values.store,
          name: values.name,
          description: values.description,
          basePrice: values.appPrice,
          storePrice: values.storePrice,
          isActive: true,
          files: values.images,
        },
      });

      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error('Erro ao criar produto:', error);
    }
  });

  return {
    form,
    onSubmit,
    isCreatingProduct,
    images,
    setImages,
  };
}
