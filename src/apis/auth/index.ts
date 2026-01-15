import { useMutation, useQuery, queryOptions } from '@tanstack/react-query'
import { useAuthStore } from '@/store/auth'
import { clientApi } from '../client'

export type LoginResponse = {
  message?: string
  accessToken: string
}

export type User = {
  id: number
  email: string
  name: string
  role: 'USER' | 'ADMIN'
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export type RegisterRequest = {
  email: string
  name: string
}

export type LoginRequest = {
  email: string
  password: string
}

// Query keys
export const authKeys = {
  all: ['auth'] as const,
  me: () => [...authKeys.all, 'me'] as const,
}

/**
 * Register a new user
 */
const register = async (
  data: RegisterRequest,
): Promise<{ message: string; user: User }> => {
  try {
    const { data: responseData } = await clientApi.post<{
      message: string
      user: User
    }>('/api/auth/register', data)
    return responseData
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to register',
    )
  }
}

export function useRegister() {
  return useMutation({
    mutationFn: register,
  })
}

/**
 * Login user
 */
const login = async (data: LoginRequest): Promise<LoginResponse> => {
  try {
    const { data: responseData } = await clientApi.post<LoginResponse>(
      '/api/auth/login',
      data,
    )
    return responseData
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to login',
    )
  }
}

export function useLogin() {
  const authenticateUser = useAuthStore((state) => state.authenticateUser)

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      authenticateUser(data)
    },
  })
}

/**
 * Get current user
 */
export const getMe = async (): Promise<User> => {
  try {
    const { data } = await clientApi.get<{ user: User }>('/api/auth/me')
    return data.user
  } catch (error: any) {
    if (error.response?.status === 401) {
      throw new Error('Unauthorized')
    }
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to get user',
    )
  }
}

export const getMeQueryOptions = () =>
  queryOptions({
    queryKey: authKeys.me(),
    queryFn: getMe,
    retry: false,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  })

/**
 * Hook to get current user
 */
export function useMe(options?: { enabled?: boolean }) {
  return useQuery({
    ...getMeQueryOptions(),
    enabled: options?.enabled !== false,
  })
}

/**
 * Refresh access token
 */
export const refreshAccessToken = async (): Promise<LoginResponse> => {
  try {
    const { data } = await clientApi.post<LoginResponse>(
      '/api/auth/refresh',
      {},
    )

    if (data?.accessToken) {
      useAuthStore
        .getState()
        .authenticateUser({ accessToken: data.accessToken })
      return { accessToken: data.accessToken }
    }

    throw new Error('No access token in refresh response')
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to refresh token',
    )
  }
}

/**
 * Logout user
 */
const logout = async (): Promise<{ message: string }> => {
  try {
    const { data } = await clientApi.post<{ message: string }>(
      '/api/auth/logout',
    )
    return data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to logout',
    )
  }
}

export function useLogout() {
  const logUserOut = useAuthStore((state) => state.logUserOut)

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      logUserOut()
      localStorage.removeItem('remember-me')
    },
  })
}

/**
 * Setup password (after admin verification)
 */
export type SetupPasswordRequest = {
  token: string
  password: string
}

const setupPassword = async (
  data: SetupPasswordRequest,
): Promise<{ message: string }> => {
  try {
    const { data: responseData } = await clientApi.post<{ message: string }>(
      '/api/auth/setup-password',
      data,
    )
    return responseData
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to setup password',
    )
  }
}

export function useSetupPassword() {
  return useMutation({
    mutationFn: setupPassword,
  })
}

/**
 * Forgot password
 */
export type ForgotPasswordRequest = {
  email: string
}

const forgotPassword = async (
  data: ForgotPasswordRequest,
): Promise<{ message: string }> => {
  try {
    const { data: responseData } = await clientApi.post<{ message: string }>(
      '/api/auth/forgot-password',
      data,
    )
    return responseData
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to send password reset email',
    )
  }
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: forgotPassword,
  })
}

/**
 * Reset password
 */
export type ResetPasswordRequest = {
  token: string
  password: string
}

const resetPassword = async (
  data: ResetPasswordRequest,
): Promise<{ message: string }> => {
  try {
    const { data: responseData } = await clientApi.post<{ message: string }>(
      '/api/auth/reset-password',
      data,
    )
    return responseData
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to reset password',
    )
  }
}

export function useResetPassword() {
  return useMutation({
    mutationFn: resetPassword,
  })
}
