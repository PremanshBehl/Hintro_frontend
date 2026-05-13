import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { useUser } from '../store/UserContext';
import type { UserProfile, DashboardData, CallStats, CallHistoryResponse } from '../types/api';

export const useProfile = () => {
  const { userId } = useUser();
  return useQuery<UserProfile>({
    queryKey: ['profile', userId],
    queryFn: async () => {
      const { data } = await apiClient.get('/api/auth/profile', {
        headers: { 'x-user-id': userId },
      });
      return data;
    },
  });
};

export const useDashboard = () => {
  const { userId } = useUser();
  return useQuery<DashboardData>({
    queryKey: ['dashboard', userId],
    queryFn: async () => {
      const { data } = await apiClient.get('/api/auth/dashboard', {
        headers: { 'x-user-id': userId },
      });
      return data;
    },
  });
};

export const useCallStats = () => {
  const { userId } = useUser();
  return useQuery<CallStats>({
    queryKey: ['callStats', userId],
    queryFn: async () => {
      const { data } = await apiClient.get('/api/call-sessions/stats', {
        headers: { 'x-user-id': userId },
      });
      return data;
    },
  });
};

export const useCallHistory = (limit: number = 10) => {
  const { userId } = useUser();
  return useQuery<CallHistoryResponse>({
    queryKey: ['callHistory', userId, limit],
    queryFn: async () => {
      const { data } = await apiClient.get(`/api/call-sessions?limit=${limit}`, {
        headers: { 'x-user-id': userId },
      });
      return data;
    },
  });
};
