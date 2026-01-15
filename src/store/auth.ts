import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type LoginResponse = {
  message?: string
  accessToken: string
}

type AuthState = {
  accessToken: string | null
  isAuthenticated: boolean
  rememberMe: boolean
  authenticateUser: (data: LoginResponse) => void
  logUserOut: () => void
  setRememberMe: (value: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      isAuthenticated: false,
      rememberMe: false,
      authenticateUser: (data: LoginResponse) =>
        set(() => ({
          isAuthenticated: true,
          accessToken: data.accessToken,
        })),
      logUserOut: () =>
        set(() => ({
          accessToken: null,
          isAuthenticated: false,
        })),
      setRememberMe: (value: boolean) => set(() => ({ rememberMe: value })),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.rememberMe ? state.accessToken : null,
        isAuthenticated: state.rememberMe ? state.isAuthenticated : false,
        rememberMe: state.rememberMe,
      }),
    },
  ),
)

export function getAccessTokenFromStore(): string | null {
  return useAuthStore.getState().accessToken
}

export function getIsAuthenticatedFromStore(): boolean {
  return useAuthStore.getState().isAuthenticated
}
