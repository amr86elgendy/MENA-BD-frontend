// API client for authenticated requests with automatic token refresh

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Track ongoing refresh requests to prevent multiple simultaneous refresh attempts
let isRefreshing = false
let refreshSubscribers: Array<(token: string) => void> = []

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  refreshSubscribers.push(cb)
}

const onRefreshed = (token: string) => {
  refreshSubscribers.forEach((cb) => cb(token))
  refreshSubscribers = []
}

/**
 * Get access token from store
 */
async function getAccessToken(): Promise<string | null> {
  if (typeof window === 'undefined') return null

  // Try to get from Zustand store
  try {
    const { getAccessTokenFromStore } = await import('@/store/auth')
    return getAccessTokenFromStore()
  } catch {
    // Fallback to localStorage if store not available
    return localStorage.getItem('accessToken')
  }
}

/**
 * Make authenticated API request with automatic token refresh
 */
export async function authFetch(
  url: string,
  options: RequestInit = {},
): Promise<Response> {
  const token = await getAccessToken()

  const headers = new Headers(options.headers)
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }
  headers.set('Content-Type', 'application/json')

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
    credentials: 'include', // Include cookies for refresh token
  })

  // Handle 401 - token expired, try to refresh
  if (response.status === 401 && !(options as any)._retry) {
    ;(options as any)._retry = true

    // If already refreshing, queue this request
    if (isRefreshing) {
      return new Promise((resolve) => {
        subscribeTokenRefresh((newToken: string) => {
          headers.set('Authorization', `Bearer ${newToken}`)
          resolve(
            fetch(`${API_BASE_URL}${url}`, {
              ...options,
              headers,
              credentials: 'include',
            }),
          )
        })
      })
    }

    isRefreshing = true

    try {
      // Try to refresh token
      const refreshResponse = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!refreshResponse.ok) {
        throw new Error('Failed to refresh token')
      }

      const refreshData = await refreshResponse.json()
      const { accessToken } = refreshData

      if (!accessToken) {
        throw new Error('No access token in refresh response')
      }

      // Update store with new token
      const { useAuthStore } = await import('@/store/auth')
      useAuthStore.getState().authenticateUser({ accessToken })

      // Notify all queued requests
      onRefreshed(accessToken)

      // Retry original request with new token
      headers.set('Authorization', `Bearer ${accessToken}`)
      return fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers,
        credentials: 'include',
      })
    } catch (refreshError) {
      // Refresh failed - logout user
      const { useAuthStore } = await import('@/store/auth')
      useAuthStore.getState().logUserOut()
      localStorage.removeItem('remember-me')

      // Redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }

      throw refreshError
    } finally {
      isRefreshing = false
    }
  }

  return response
}
