import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, getUserInfo, logout as logoutApi } from '@/lib/api/user';

interface UserState {
  // 用户信息
  user: User | null;
  setUser: (user: User | null) => void;
  
  // Token
  token: string | null;
  setToken: (token: string | null) => void;
  
  // 登录状态
  isLoggedIn: boolean;
  
  // 加载状态
  loading: boolean;
  setLoading: (loading: boolean) => void;
  
  // Actions
  fetchUserInfo: () => Promise<void>;
  login: (token: string, user: User) => void;
  logout: () => Promise<void>;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user, isLoggedIn: !!user }),
      
      token: null,
      setToken: (token) => set({ token, isLoggedIn: !!token }),
      
      isLoggedIn: false,
      
      loading: false,
      setLoading: (loading) => set({ loading }),
      
      fetchUserInfo: async () => {
        const { token } = get();
        if (!token) return;
        
        set({ loading: true });
        try {
          const user = await getUserInfo();
          set({ user });
        } catch (error) {
          console.error('Failed to fetch user info:', error);
          set({ token: null, user: null, isLoggedIn: false });
        } finally {
          set({ loading: false });
        }
      },
      
      login: (token, user) => {
        set({ token, user, isLoggedIn: true });
      },
      
      logout: async () => {
        set({ loading: true });
        try {
          await logoutApi();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          set({ token: null, user: null, isLoggedIn: false, loading: false });
        }
      },
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
);
