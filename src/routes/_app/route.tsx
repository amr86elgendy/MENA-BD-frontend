import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { Header } from '@/layout/header'
import { LoaderComponent } from '@/components/ui/loader'
import { getIsAuthenticatedFromStore, useAuthStore } from '@/store/auth'
import { getMeQueryOptions, refreshAccessToken } from '@/apis/auth'

export const Route = createFileRoute('/_app')({
  beforeLoad: async ({ context: { queryClient } }) => {
    const isAuthenticated = getIsAuthenticatedFromStore()
    const rememberMe = useAuthStore.getState().rememberMe || false
    console.log('beforeLoad route app')

    // Check if user is authenticated
    if (isAuthenticated) {
      console.log('user is authenticated')
      try {
        // Try to get user data
        const getMeData = await queryClient.ensureQueryData(getMeQueryOptions())
        return { getMeData }
      } catch (error) {
        // If getMe fails, try to refresh token
        try {
          await refreshAccessToken()
          const getMeData =
            await queryClient.ensureQueryData(getMeQueryOptions())
          return { getMeData }
        } catch {
          // Both failed - user is not authenticated, redirect to home
          throw redirect({
            to: '/',
          })
        }
      }
    }

    // User is not authenticated
    // If remember me is set, try to refresh token
    if (rememberMe) {
      console.log('remember me is set')
      try {
        await refreshAccessToken()
        const getMeData = await queryClient.ensureQueryData(getMeQueryOptions())
        return { getMeData }
      } catch (error) {
        // Refresh failed - clear remember me
        localStorage.removeItem('remember-me')
        useAuthStore.getState().logUserOut()
      }
    }
  },
  component: RootLayout,
  pendingComponent: LoaderComponent,
})

function RootLayout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}
