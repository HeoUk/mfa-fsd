import React from 'react';
import type { User } from '../model/types';

interface UserAvatarProps {
  user: User;
  size?: number;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ user, size = 100 }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        boxShadow: '0 0 8px rgba(0, 0, 0, 0.15)',
        border: '2px solid #429efa',
        display: 'inline-block',
      }}
    >
      <img
        src={user.avatarUrl}
        alt={`${user.name} avatar`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>
  );
};
