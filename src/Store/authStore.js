import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      token: null,

      login: (userData, token) => {
        set({
          user: userData,
          isAuthenticated: true,
          token: token
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null
        });
        localStorage.removeItem('auth-storage');
      },

      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData }
        }));
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage), // NEW: using storage option
    }
  )
);

export default useAuthStore;