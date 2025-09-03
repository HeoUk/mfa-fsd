import axios from 'axios';
import type { User } from '../model/types';

export const fetchUserById = async (userId: string): Promise<User> => {
  const response = await axios.get(`/api/users/${userId}`);
  return response.data;
};
