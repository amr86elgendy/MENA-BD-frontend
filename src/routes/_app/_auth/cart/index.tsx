import { createFileRoute, Link } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trash2, ShoppingCart, Loader2 } from 'lucide-react'
import { useCart, useRemoveFromCart, useClearCart } from '@/apis/cart'

export const Route = createFileRoute('/_app/_auth/cart/')({
  component: CartPage,
})

function CartPage() {
  const { data: cartData, isLoading, error } = useCart()
  const removeFromCart = useRemoveFromCart()
  const clearCart = useClearCart()

  const handleRemove = async (itemId: number) => {
    try {
      await removeFromCart.mutateAsync(itemId)
    } catch (err) {
      console.error('Failed to remove item:', err)
    }
  }

  const handleClearCart = async () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      try {
        await clearCart.mutateAsync()
      } catch (err) {
        console.error('Failed to clear cart:', err)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center py-20">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
            <p className="text-gray-600">Loading cart...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
            <p className="text-gray-600 mb-8">
              {error.message || 'Failed to load cart'}
            </p>
            <Link to="/">
              <Button className="bg-primary hover:bg-primary/90">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const cart = cartData?.data
  const cartItems = cart?.items || []

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center py-20">
            <ShoppingCart className="w-24 h-24 text-gray-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Start adding items to your cart to continue
            </p>
            <Link to="/">
              <Button className="bg-primary hover:bg-primary/90">
                Browse Companies
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-600">
            {cart?.itemCount || 0} {cart?.itemCount === 1 ? 'item' : 'items'} in
            your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {item.report.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        Company: {item.company.nameEn}
                      </p>
                      <p className="text-xs text-gray-500 mb-2">
                        {item.report.description}
                      </p>
                      {item.language && (
                        <Badge variant="secondary" className="text-xs">
                          Language: {item.language}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">
                          ${((item.price * item.quantity) / 100).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {item.quantity} × ${(item.price / 100).toFixed(2)} USD
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRemove(item.id)}
                        disabled={removeFromCart.isPending}
                        className="text-red-600 hover:text-red-700"
                      >
                        {removeFromCart.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={handleClearCart}
                disabled={clearCart.isPending}
                className="text-red-600 hover:text-red-700"
              >
                {clearCart.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Clearing...
                  </>
                ) : (
                  'Clear Cart'
                )}
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">
                    ${cart ? (cart.subtotal / 100).toFixed(2) : '0.00'}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (5%)</span>
                  <span className="font-semibold">
                    ${cart ? (cart.tax / 100).toFixed(2) : '0.00'}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">
                      ${cart ? (cart.total / 100).toFixed(2) : '0.00'}
                    </span>
                  </div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                  Proceed to Checkout
                </Button>
                <Link to="/" className="block">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
