'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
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
  colors: z.array(z.string()).min(1, 'Adicione pelo menos uma cor'),
  sizes: z
    .array(z.string())
    .min(1, 'Selecione pelo menos um tamanho'),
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
  const [isCreating, setIsCreating] = useState(false);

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

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      setIsCreating(true);

      // data já vem completo e validado:
      // data.images -> File[] (sempre atualizado)
      // data.colors -> string[] (hex, ex.: '#4f46e5')
      // data.sizes  -> string[] (ex.: ['M', 'L'])
      console.log('Dados do produto:', data);

      // TODO: chamar a API aqui
      // await createProduct.mutateAsync({ data: { ...data } });

      form.reset();
      setImages([]);
      onSuccess?.();
    } finally {
      setIsCreating(false);
    }
  });

  return {
    form,
    onSubmit,
    isCreating,
    images,
    setImages,
  };
}
