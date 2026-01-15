import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { getIsAuthenticatedFromStore } from '@/store/auth'
import { LoaderComponent } from '@/components/ui/loader'

export const Route = createFileRoute('/_app/_auth')({
  beforeLoad: async () => {
    const isAuthenticated = getIsAuthenticatedFromStore()

    if (!isAuthenticated) {
      throw redirect({
        to: '/',
      })
    }
  },
  component: AuthLayout,
  pendingComponent: LoaderComponent,
})

function AuthLayout() {
  return <Outlet />
}
