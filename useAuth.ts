import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { api } from '@/lib/api';
import { useAuthStore } from './useAuthStore';
import { AuthResponse, LoginPayload, RegisterPayload } from '@/types/auth';

interface ApiErrorBody {
  message: string;
  errorCode: string;
}

function extractErrorMessage(error: unknown): string {
  const axiosError = error as AxiosError<ApiErrorBody>;
  return axiosError.response?.data?.message || 'Something went wrong. Please try again.';
}

export function useRegister() {
  const setSession = useAuthStore((s) => s.setSession);
  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const res = await api.post<AuthResponse>('/auth/register', payload);
      return res.data;
    },
    onSuccess: (data) => setSession(data.data.user, data.data.accessToken),
  });
}

export function useLogin() {
  const setSession = useAuthStore((s) => s.setSession);
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const res = await api.post<AuthResponse>('/auth/login', payload);
      return res.data;
    },
    onSuccess: (data) => setSession(data.data.user, data.data.accessToken),
  });
}

export function useLogout() {
  const clearSession = useAuthStore((s) => s.clearSession);
  return useMutation({
    mutationFn: async () => api.post('/auth/logout'),
    onSettled: () => clearSession(),
  });
}

export { extractErrorMessage };
