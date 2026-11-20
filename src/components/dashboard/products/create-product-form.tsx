'use client';

import {
  Money03Icon,
  PackageIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

import { ColorPickerField } from '@/components/dashboard/products/color-picker-field';
import { SizeSelector } from '@/components/dashboard/products/size-selector';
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
import { Textarea } from '@/components/ui/textarea';

import { useCreateProductForm } from '@/hooks/dashboard/products/use-create-product-form';
import {
  useProductCategoryControllerFind,
  useProductCategoryControllerFindCategories,
  useStoreControllerFind,
} from '@/services/generated/api';

interface ProductFormProps {
  onCancel: () => void;
  isEditing?: boolean;
}

export function CreateProductForm({
  onCancel,
  isEditing,
}: ProductFormProps) {
  const { data: categoriesData, isLoading: isLoadingCategories } =
    useProductCategoryControllerFindCategories({
      page: 1,
      limit: 100,
    });
  const { data: storesData, isLoading: isLoadingStores } =
    useStoreControllerFind({ page: 1, limit: 100 });

  const { form, onSubmit, isCreatingProduct, images, setImages } =
    useCreateProductForm({ onSuccess: onCancel });

  const selectedCategoryId = form.watch('category');

  const {
    data: subcategoriesData,
    isLoading: isLoadingSubcategories,
  } = useProductCategoryControllerFind(
    {
      parentId: selectedCategoryId,
    },
    {
      query: {
        enabled: !!selectedCategoryId,
      },
    }
  );

  const categories = categoriesData?.categories ?? [];
  const stores = storesData?.stores ?? [];
  const subcategories = subcategoriesData?.categories ?? [];

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className='space-y-6'>
        <div className='grid grid-cols-2 gap-4'>
          <FormField
            control={form.control}
            name='category'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoria do produto</FormLabel>
                <FormControl>
                  <SelectWithIcon
                    placeholder='Selecione a categoria'
                    options={categories.map((category) => ({
                      label: category.name,
                      value: category.id,
                    }))}
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value ?? '');
                      form.setValue('subcategory', '');
                    }}
                    disabled={
                      isLoadingCategories || categories.length === 0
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
              <FormControl>
                <Dropzone
                  value={images}
                  onChange={setImages}
                  maxFiles={6}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='grid grid-cols-2 gap-4'>
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome do produto</FormLabel>
                <FormControl>
                  <Input
                    leftItem={
                      <HugeiconsIcon
                        icon={PackageIcon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='Escreva o nome do produto'
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='storePrice'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preço da loja</FormLabel>
                <FormControl>
                  <Input
                    inputMode='numeric'
                    leftItem={
                      <HugeiconsIcon
                        icon={Money03Icon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='0 Kz'
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='appPrice'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preço na app</FormLabel>
                <FormControl>
                  <Input
                    inputMode='numeric'
                    leftItem={
                      <HugeiconsIcon
                        icon={Money03Icon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='0 Kz'
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='store'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Loja pertencente</FormLabel>
                <FormControl>
                  <SelectWithIcon
                    placeholder='Selecione a loja'
                    options={stores.map((store) => ({
                      label: store.name,
                      value: store?.id,
                    }))}
                    value={field.value}
                    onValueChange={(value) =>
                      field.onChange(value ?? '')
                    }
                    disabled={isLoadingStores || stores.length === 0}
                    isLoading={isLoadingStores}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='subcategory'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subcategoria</FormLabel>
                <FormControl>
                  <SelectWithIcon
                    placeholder='Selecione a subcategoria'
                    options={subcategories.map((sub) => ({
                      label: sub.name,
                      value: sub.id,
                    }))}
                    value={field.value}
                    onValueChange={(value) =>
                      field.onChange(value ?? '')
                    }
                    disabled={
                      !selectedCategoryId || isLoadingSubcategories
                    }
                    isLoading={isLoadingSubcategories}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name='description'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição do produto</FormLabel>
              <FormControl>
                <Textarea
                  rows={5}
                  placeholder='Descreva o produto'
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='grid grid-cols-2 gap-4'>
          <FormField
            control={form.control}
            name='colors'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cores disponíveis</FormLabel>
                <FormControl>
                  <ColorPickerField
                    value={field.value ?? []}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='sizes'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tamanhos disponíveis</FormLabel>
                <FormControl>
                  <SizeSelector
                    value={field.value ?? []}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className='flex items-center justify-end my-6 gap-4'>
          <Button type='button' onClick={onCancel} variant='tertiary'>
            Cancelar
          </Button>
          <Button
            type='submit'
            isLoading={isCreatingProduct}
            disabled={isCreatingProduct}
          >
            {isEditing ? 'Salvar alterações' : 'Cadastrar produto'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
