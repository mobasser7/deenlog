import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMe, getEntries, login, logout, register, saveCheckin, setLike, getLikeCount, updateName } from '../api';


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

/** The total number of likes, { count }. Public, so it also works when logged out. */
export function useLikeCount() {
  return useQuery({
    queryKey: ['likeCount'],
    queryFn: getLikeCount,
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
      queryClient.resetQueries({ queryKey: ['me'] });
      queryClient.removeQueries({ queryKey: ['entries'] });
    },
  });
}

export function useRegister() {
  
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, password, displayName }) => register(email, password, displayName),
    onSuccess:() =>{ queryClient.invalidateQueries({ queryKey: ['me'] })},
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

/**
 * Changes the display name. On success the cached user gets the name the server
 * saved, so the greeting and the menu update without another request.
 */
export function useUpdateName() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (displayName) => updateName(displayName),
    onSuccess: (data) => {
      queryClient.setQueryData(['me'], (old) => old && { ...old, displayName: data.displayName });
    },
  });
}

/**
 * Likes or unlikes the site. Optimistic: the cached user (the heart) and the
 * cached like count (the number) change right away; if the request fails, both
 * old values come back. Call it with the wanted value: mutate(true) or mutate(false).
 */
export function useSetLike() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (liked) => setLike(liked),

    onMutate: async (liked) => {
      // Stop running fetches from overwriting our guesses.
      await queryClient.cancelQueries({ queryKey: ['me'] });
      await queryClient.cancelQueries({ queryKey: ['likeCount'] });

      const previousMe = queryClient.getQueryData(['me']);
      const previousCount = queryClient.getQueryData(['likeCount']);

      // +1 for a new like, -1 for a removed like, 0 if nothing really changes.
      const wasLiked = Boolean(previousMe?.isLiked);
      const delta = liked === wasLiked ? 0 : liked ? 1 : -1;

      queryClient.setQueryData(['me'], (old) => old && { ...old, isLiked: liked });
      queryClient.setQueryData(
        ['likeCount'],
        (old) => old && { ...old, count: Math.max(0, old.count + delta) },
      );

      return { previousMe, previousCount };
    },

    // Put both saved copies back when the request fails.
    onError: (_error, _liked, context) => {
      queryClient.setQueryData(['me'], context.previousMe);
      queryClient.setQueryData(['likeCount'], context.previousCount);
    },

    // Success or failure: re-read both so the cache matches the server.
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      queryClient.invalidateQueries({ queryKey: ['likeCount'] });
    },
  });
}