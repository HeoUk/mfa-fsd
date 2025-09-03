import React from 'react';
import {useUserProfile} from '@/features/user-profile/model/hooks';
import {ProfileView} from '@/features/user-profile/ui/ProfileView';
import {DefaultUser} from "@/entities/user/model/constants";
import {Center} from "@chakra-ui/react";

export default function UserProfilePage() {
  const userId = '1234'; // 예시로 고정 사용자 ID

  // const { data: user, isLoading, error } = useUserProfile(userId);
  // if (isLoading) return <div>Loading...</div>;
  // if (error) return <div>Error loading user profile</div>;

  const user = DefaultUser;

  return user ? (
    <Center
      height="100%"
      fontSize="20px"
      fontWeight="500"
    >
      <ProfileView userId={user.id} userName={user.name} avatarUrl={user.avatarUrl}/>
    </Center>
  ) : null;
};


