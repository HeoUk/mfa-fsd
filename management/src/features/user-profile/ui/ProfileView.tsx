import React from 'react';
import { UserAvatar } from '@/entities/user/ui/UserAvatar';

interface ProfileViewProps {
  userId: string;
  userName: string;
  avatarUrl: string;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ userName, avatarUrl, userId }) => {
  return (
    <div>
      <UserAvatar user={{ id: userId, name: userName, avatarUrl }} size={500} />
      <h2>{userName}</h2>
    </div>
  );
};
