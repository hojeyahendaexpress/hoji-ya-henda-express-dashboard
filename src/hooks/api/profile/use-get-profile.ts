import { useProfileControllerGetMeProfile } from '@/services/generated/api';

export function useGetProfile() {
  const { data, isLoading, isError } = useProfileControllerGetMeProfile();

  return {
    profile: data,
    isProfileLoading: isLoading,
    isProfileError: isError,
  };
}
