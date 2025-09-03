import { useUser } from '@/entities/user/model/hooks';

export const useUserProfile = (userId: string) => {
  // user 엔티티 훅 재사용 + 추가 기능(예: 편집 상태 관리 등)
  const userQuery = useUser(userId);

  // ...추가 상태, 함수 관리 가능

  return userQuery;
};
