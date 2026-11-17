import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMe, getEntries, login, logout, register, saveCheckin } from '../api';


export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  });
}

export function useEntries() {
  return useQuery({
    queryKey: ['entries'],
    queryFn: getEntries,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ email, password }) => login(email, password),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      queryClient.removeQueries({ queryKey: ['entries'] });
    },
  });
}

export function useRegister() {

  return useMutation({
    mutationFn: ({ email, password, displayName }) => register(email, password, displayName),

  });
}

export function useSaveCheckin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (entry) => saveCheckin(entry),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
    },
  });
}