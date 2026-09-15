'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { useToast } from '@/hooks/use-toast';
import { getErrorMessage } from '@/lib/error-handler';
import { useAuthControllerAdminLogin } from '@/services/generated/api';
import { ApiError } from '@/types/api-error';

const loginSchema = z.object({
  email: z.email('Escreva um email válido'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export function useLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();

  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { mutate: login, isPending: isLoggingIn } = useAuthControllerAdminLogin(
    {
      mutation: {
        onSuccess: () => {
          const redirectTo = searchParams.get('redirect') || '/dashboard';
          router.replace(redirectTo);
        },
        onError: (error: AxiosError) => {
          const message = getErrorMessage(error as ApiError);

          toast.show({
            title: message,
            type: 'error',
          });
        },
      },
    }
  );

  const onSubmit = (data: LoginFormValues) => {
    login({ data });
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  return {
    form,
    onSubmit,
    isLoggingIn,
    showPassword,
    toggleShowPassword,
  };
}
