import { useAuthControllerAdminLogin } from '@/services/generated/api';

export function useLogin() {
  const { mutate, isPending, isError } = useAuthControllerAdminLogin();

  return {
    login: mutate,
    isPendingLogin: isPending,
    isErrorLogin: isError,
  };
}
