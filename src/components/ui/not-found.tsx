import { Link } from '@tanstack/react-router'
import { Button } from './button'

export function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center space-y-4 px-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">404</h1>
        <p className="mt-2 text-lg text-gray-600">Page Not Found</p>
        <p className="mt-1 text-sm text-gray-500">
          The page you're looking for doesn't exist.
        </p>
      </div>
      <Button size="lg">
        <Link to="/">Go Home</Link>
      </Button>
    </section>
  )
}
