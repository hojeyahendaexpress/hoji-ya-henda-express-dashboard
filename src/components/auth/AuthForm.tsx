'use client';

import {
  LockPasswordIcon,
  Mail01Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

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
import { useLoginForm } from '@/hooks/auth/use-login-form';

export function AuthForm() {
  const { form, onSubmit, isLoggingIn, showPassword, toggleShowPassword } =
    useLoginForm();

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
                      onClick={toggleShowPassword}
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

        <Button
          type='submit'
          className='w-full mt-4'
          isLoading={isLoggingIn}
          disabled={isLoggingIn}
        >
          Confirmar
        </Button>
      </form>
    </Form>
  );
}
