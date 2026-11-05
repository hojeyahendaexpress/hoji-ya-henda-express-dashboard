'use client';

import {
  CallIcon,
  Clock01Icon,
  IdentityCardIcon,
  MapsLocation02Icon,
  Store01Icon,
  User02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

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
import { useStoreForm } from '@/hooks/dashboard/stores/use-store-form';
import { useProductCategoryControllerFind } from '@/services/generated/api';

interface StoreFormProps {
  onCancel: () => void;
}

export function StoreForm({ onCancel }: StoreFormProps) {
  const { data, isLoading: isLoadingCategories } =
    useProductCategoryControllerFind({ page: 1, limit: 100 });

  const categories = data?.categories ?? [];
  const { form, onSubmit, isCreating, images, setImages } =
    useStoreForm();

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} className='space-y-6'>
        <div className='grid grid-cols-2 gap-4'>
          <FormField
            control={form.control}
            name='category'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoria da loja</FormLabel>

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
                      isLoadingCategories || categories.length === 0
                    }
                    isLoading={isLoadingCategories}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome da loja</FormLabel>

                <FormControl>
                  <Input
                    leftItem={
                      <HugeiconsIcon
                        icon={Store01Icon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='Escreva o nome da loja'
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='nif'
            render={({ field }) => (
              <FormItem>
                <FormLabel>NIF da loja</FormLabel>

                <FormControl>
                  <Input
                    leftItem={
                      <HugeiconsIcon
                        icon={IdentityCardIcon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='Escreva o NIF da loja'
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='representativeName'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome do representante</FormLabel>

                <FormControl>
                  <Input
                    leftItem={
                      <HugeiconsIcon
                        icon={User02Icon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='Escreva o nome do representante'
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='representativePhone'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefone do representante</FormLabel>

                <FormControl>
                  <Input
                    leftItem={
                      <HugeiconsIcon
                        icon={CallIcon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='+244 900 000 000'
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='storePhone'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefone da loja</FormLabel>

                <FormControl>
                  <Input
                    leftItem={
                      <HugeiconsIcon
                        icon={CallIcon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='+244 900 000 000'
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='location'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Localização da loja</FormLabel>

                <FormControl>
                  <Input
                    leftItem={
                      <HugeiconsIcon
                        icon={MapsLocation02Icon}
                        size={20}
                        color='currentColor'
                      />
                    }
                    placeholder='Escreva a localização da loja'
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
              name='openingTime'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Abrimos as</FormLabel>

                  <FormControl>
                    <Input
                      type='time'
                      leftItem={
                        <HugeiconsIcon
                          icon={Clock01Icon}
                          size={20}
                          color='currentColor'
                        />
                      }
                      {...field}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='closingTime'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fechamos as</FormLabel>

                  <FormControl>
                    <Input
                      type='time'
                      leftItem={
                        <HugeiconsIcon
                          icon={Clock01Icon}
                          size={20}
                          color='currentColor'
                        />
                      }
                      {...field}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <FormField
          control={form.control}
          name='images'
          render={() => (
            <FormItem>
              <FormLabel>Imagens da loja</FormLabel>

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

        <div className='flex items-center justify-end my-6 gap-4'>
          <Button
            onClick={onCancel}
            className=''
            variant={'tertiary'}
          >
            Cancelar
          </Button>
          <Button
            type='submit'
            className=''
            isLoading={isCreating}
            disabled={isCreating}
          >
            Cadastrar loja
          </Button>
        </div>
      </form>
    </Form>
  );
}
