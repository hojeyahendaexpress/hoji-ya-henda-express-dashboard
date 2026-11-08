'use client';

import { useStoreControllerCreate } from '@/services/generated/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

import { useToast } from '@/hooks/ui/use-toast';
import { getErrorMessage } from '@/lib/error-handler';
import { ApiError } from '@/types/api-error';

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
  openingTime: z.string().optional(),
  // .min(1, 'Informe a hora de abertura'),
  closingTime: z.string().optional(),
  // .min(1, 'Informe a hora de fecho'),
  images: z
    .array(z.instanceof(File))
    .min(1, 'Adicione pelo menos uma imagem'),
});

export type StoreFormValues = z.infer<typeof storeSchema>;

export function useStoreForm() {
  const toast = useToast();
  const createStore = useStoreControllerCreate();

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

      const [thumbnail, cover] = data.images;

      await createStore.mutateAsync({
        data: {
          name: data.name,
          primaryColor: '#7476ed',
          status: 'PENDING',
          nif: data.nif,
          representativeName: data.representativeName,
          representativePhone: data.representativePhone,
          phoneNumber: data.storePhone,
          categoryId: data.category,
          address: {
            label: data.location,
            confirmedAddress: data.location,
            type: 'WORK',
          },
          thumbnail,
          cover: cover ?? thumbnail,
        },
      });
      toast.show({
        title: 'Loja cadastrada com sucesso',
        type: 'success',
      });
      form.reset();
      setImages([]);
    } catch (error) {
      toast.show({
        title: getErrorMessage(error as ApiError),
        type: 'error',
      });
    } finally {
      setIsCreating(false);
    }
  });

  const images = useWatch({ control: form.control, name: 'images' });

  const setImages = (files: File[]) =>
    form.setValue('images', files, {
      shouldValidate: true,
      shouldDirty: true,
    });

  return {
    form,
    onSubmit,
    isCreating,
    images,
    setImages,
  };
}
