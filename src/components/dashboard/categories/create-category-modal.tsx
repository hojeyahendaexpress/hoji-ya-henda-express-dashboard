'use client';

import { CategoryIconField } from '@/components/dashboard/categories/category-icon-field';
import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalContent } from '@/components/dashboard/ui/modal-components/modal-content';
import { ModalHeader } from '@/components/dashboard/ui/modal-components/modal-header';
import ModalScrollbar from '@/components/dashboard/ui/modal-components/modal-scrollbar';
import { Button } from '@/components/ui/Button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/Form';
import { Input } from '@/components/ui/Input';
import { useCreateCategoryForm } from '@/hooks/categories/use-create-category-form';
import type { ProductCategoryResponseDTO } from '@/services/generated/model/productCategoryResponseDTO';

interface CreateCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: ProductCategoryResponseDTO | null;
}

export default function CreateCategoryModal({
  isOpen,
  onClose,
  category,
}: CreateCategoryModalProps) {
  const { form, onSubmit, cancel, isSubmitting } =
    useCreateCategoryForm(onClose, category);

  return (
    <Modal isOpen={isOpen} onClose={cancel}>
      <ModalContent className='min-w-229.75' onClose={cancel}>
        <ModalHeader
          title={
            category ? 'Editar Categoria' : 'Cadastrar Categoria'
          }
          description='Adicione o nome e o ícone da categoria.'
        />
        <ModalScrollbar>
          <Form {...form}>
            <form onSubmit={onSubmit} className='space-y-6'>
              <div className='grid grid-cols-1 items-start gap-4 sm:grid-cols-2'>
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da categoria</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder='Escreva o nome da categoria'
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <CategoryIconField />
              </div>

              <div className='mb-10 flex justify-end gap-3'>
                <Button
                  type='button'
                  variant='tertiary'
                  onClick={cancel}
                  disabled={isSubmitting}
                >
                  Cancelar
                </Button>
                <Button
                  type='submit'
                  disabled={isSubmitting}
                  isLoading={isSubmitting}
                >
                  {category
                    ? 'Salvar alterações'
                    : 'Cadastrar categoria'}
                </Button>
              </div>
            </form>
          </Form>
        </ModalScrollbar>
      </ModalContent>
    </Modal>
  );
}
