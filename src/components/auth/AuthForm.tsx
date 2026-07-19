'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  LockPasswordIcon,
  Mail01Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { useForm } from 'react-hook-form';

import { z } from 'zod';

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
import { useState } from 'react';

const authSchema = z.object({
  email: z.email('Escreva um email válido'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
});

type AuthFormData = z.infer<typeof authSchema>;

export function AuthForm() {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  function onSubmit(data: AuthFormData) {
    console.log(data);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>E-mail</FormLabel>

              <FormControl>
                <Input
                  leftItem={
                    <HugeiconsIcon
                      icon={Mail01Icon}
                      size={24}
                      color='currentColor'
                    />
                  }
                  placeholder='Escreva o seu email'
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='password'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Senha</FormLabel>

              <FormControl>
                <Input
                  leftItem={
                    <HugeiconsIcon
                      icon={LockPasswordIcon}
                      size={24}
                      color='currentColor'
                    />
                  }
                  rightItem={
                    <button
                      type='button'
                      onClick={() => setShowPassword((prev) => !prev)}
                      className='flex items-center justify-center'
                    >
                      <HugeiconsIcon
                        icon={showPassword ? ViewOffSlashIcon : ViewIcon}
                        size={24}
                        color='currentColor'
                      />
                    </button>
                  }
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Escreva a sua senha'
                  {...field}
                />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button type='submit' className='w-full mt-4'>
          Confirmar
        </Button>
      </form>
    </Form>
  );
}
