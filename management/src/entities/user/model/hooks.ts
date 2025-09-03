import {useQuery} from '@tanstack/react-query';
import {fetchUserById} from '../api/user-api';

export const useUser = (userId: string) => {
  return useQuery(
    {
      queryKey: ['user', userId],
      queryFn: () => fetchUserById(userId),
      enabled: !!userId
    }
  );
};