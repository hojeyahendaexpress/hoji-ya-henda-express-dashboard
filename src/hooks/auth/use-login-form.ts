'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { KEYS } from '@/constants/keys';
import { useToast } from '@/hooks/ui/use-toast';
import { getErrorMessage } from '@/lib/error-handler';
import { setCookie } from '@/lib/utils/set-cookie';
import { useAuthControllerAdminLogin } from '@/services/generated/api';
import { useAuthStore } from '@/store/auth/auth-store';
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

  const { setAuth } = useAuthStore();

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
        onSuccess: ({ accessToken }) => {
          setAuth({ accessToken });
          setCookie({
            key: KEYS.ACCESS_TOKEN,
            value: accessToken,
          });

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
