'use client';

import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalContent } from '@/components/dashboard/ui/modal-components/modal-content';
import { ModalHeader } from '@/components/dashboard/ui/modal-components/modal-header';
import ModalScrollbar from '@/components/dashboard/ui/modal-components/modal-scrollbar';
import { Button } from '@/components/ui/Button';
import { Dropzone } from '@/components/ui/dropzone';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/Form';
import { Input } from '@/components/ui/Input';
import { SelectWithIcon } from '@/components/ui/select-with-icon';
import { useToast } from '@/hooks/ui/use-toast';
import {
  useProductCategoryControllerCreate,
  useProductCategoryControllerFind,
} from '@/services/generated/api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

const subcategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe um nome com pelo menos 2 caracteres.'),
  parentId: z.string().min(1, 'Selecione a categoria.'),
  images: z
    .array(
      z.custom<File>(
        (file) => typeof File !== 'undefined' && file instanceof File
      )
    )
    .min(1, 'Adicione a imagem da subcategoria.'),
});

type SubcategoryFormValues = z.infer<typeof subcategorySchema>;

export default function CreateSubcategoryModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const createSubcategory = useProductCategoryControllerCreate();
  const { data, isLoading: isLoadingCategories } =
    useProductCategoryControllerFind({ page: 1, limit: 100 });

  const categories = data?.categories ?? [];

  const form = useForm<SubcategoryFormValues>({
    resolver: zodResolver(subcategorySchema),
    defaultValues: { name: '', parentId: '', images: [] },
  });

  const images = useWatch({ control: form.control, name: 'images' });

  const submit = form.handleSubmit(async (values) => {
    try {
      await createSubcategory.mutateAsync({
        data: {
          name: values.name,
          parentId: values.parentId,
          image: values.images[0],
        },
      });
      await queryClient.invalidateQueries({
        queryKey: ['/product-category'],
      });
      toast.show({
        title: 'Subcategoria cadastrada com sucesso',
        type: 'success',
      });
      form.reset();
      onClose();
    } catch {
      toast.show({
        title: 'Não foi possível cadastrar a subcategoria',
        type: 'error',
      });
    }
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent className='min-w-229.75' onClose={onClose}>
        <ModalHeader
          title='Cadastrar Subcategoria'
          description='Preencha os dados e adicione uma imagem para a subcategoria.'
        />
        <ModalScrollbar>
          <Form {...form}>
            <form onSubmit={submit} className='space-y-6'>
              <div className='grid grid-cols-2 gap-6 items-center'>
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da subcategoria</FormLabel>
                      <FormControl>
                        <Input
                          placeholder='Escreva o nome da subcategoria'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name='parentId'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Categoria</FormLabel>
                      <FormControl>
                        <SelectWithIcon
                          placeholder='Selecione a categoria'
                          options={categories.map((category) => ({
                            label: category.name,
                            value: category.id,
                          }))}
                          value={field.value}
                          onValueChange={(value) =>
                            field.onChange(value ?? '')
                          }
                          disabled={
                            isLoadingCategories ||
                            categories.length === 0
                          }
                          isLoading={isLoadingCategories}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name='images'
                render={() => (
                  <FormItem>
                    <FormLabel>Imagem da subcategoria</FormLabel>
                    <FormControl>
                      <Dropzone
                        value={images}
                        onChange={(files) =>
                          form.setValue('images', files, {
                            shouldValidate: true,
                            shouldDirty: true,
                          })
                        }
                        maxFiles={1}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='flex justify-end mb-8'>
                <Button
                  type='submit'
                  isLoading={createSubcategory.isPending}
                  disabled={
                    isLoadingCategories || categories.length === 0
                  }
                >
                  Cadastrar Subcategoria
                </Button>
              </div>
            </form>
          </Form>
        </ModalScrollbar>
      </ModalContent>
    </Modal>
  );
}
