'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useToast } from '@/hooks/ui/use-toast';
import { getErrorMessage } from '@/lib/error-handler';
import { ApiError } from '@/types/api-error';
// import { useStoreControllerCreate } from '@/services/generated/api';

export const STORE_CATEGORIES = [
  { label: 'Alimentação', value: 'alimentação' },
  { label: 'Vestuário', value: 'vestuário' },
  { label: 'Eletrónica', value: 'eletrónica' },
  { label: 'Casa e Decoração', value: 'casa-decoração' },
  { label: 'Beleza e Saúde', value: 'beleza-saudê' },
  { label: 'Outros', value: 'outros' },
] as const;

const storeSchema = z.object({
  category: z.string().min(1, 'Selecione uma categoria'),
  name: z.string().min(2, 'O nome da loja é obrigatório'),
  nif: z.string().min(5, 'NIF inválido'),
  representativeName: z
    .string()
    .min(2, 'O nome do representante é obrigatório'),
  representativePhone: z.string().min(9, 'Telefone inválido'),
  storePhone: z.string().min(9, 'Telefone inválido'),
  location: z.string().min(2, 'A localização é obrigatória'),
  openingTime: z.string().min(1, 'Informe a hora de abertura'),
  closingTime: z.string().min(1, 'Informe a hora de fecho'),
  images: z.array(z.instanceof(File)).min(1, 'Adicione pelo menos uma imagem'),
});

export type StoreFormValues = z.infer<typeof storeSchema>;

export function useStoreForm() {
  const toast = useToast();

  const [isCreating, setIsCreating] = useState(false);

  const form = useForm<StoreFormValues>({
    resolver: zodResolver(storeSchema),
    defaultValues: {
      category: '',
      name: '',
      nif: '',
      representativeName: '',
      representativePhone: '',
      storePhone: '',
      location: '',
      openingTime: '',
      closingTime: '',
      images: [],
    },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    try {
      setIsCreating(true);

      const formData = new FormData();
      formData.append('category', data.category);
      formData.append('name', data.name);
      formData.append('nif', data.nif);
      formData.append('representativeName', data.representativeName);
      formData.append('representativePhone', data.representativePhone);
      formData.append('storePhone', data.storePhone);
      formData.append('location', data.location);
      formData.append('openingTime', data.openingTime);
      formData.append('closingTime', data.closingTime);
      data.images.forEach((file) => formData.append('images', file));

      // await createStore({ data: formData });

      toast.show({ title: 'Loja cadastrada com sucesso', type: 'success' });
      form.reset();
    } catch (error) {
      toast.show({ title: getErrorMessage(error as ApiError), type: 'error' });
    } finally {
      setIsCreating(false);
    }
  });

  const images = form.watch('images');

  const setImages = (files: File[]) =>
    form.setValue('images', files, { shouldValidate: true, shouldDirty: true });

  return {
    form,
    onSubmit,
    isCreating,
    images,
    setImages,
  };
}
