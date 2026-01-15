import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { clientApi } from '../client'

export type CartItem = {
  id: number
  reportId: number
  report: {
    id: number
    name: string
    description: string
    turnaround: string
  }
  companyId: number
  company: {
    id: number
    nameEn: string
    nameAr: string | null
  }
  quantity: number
  price: number
  language: string | null
  createdAt: string
}

export type CartResponse = {
  success: boolean
  data: {
    id: number
    items: CartItem[]
    subtotal: number
    tax: number
    total: number
    itemCount: number
  }
}

export type AddToCartRequest = {
  reportId: number
  companyId: number
  quantity?: number
  language?: string
}

/**
 * Get user's cart
 */
export async function getCart(): Promise<CartResponse> {
  try {
    const { data } = await clientApi.get<CartResponse>('/api/cart')
    return data
  } catch (error: any) {
    if (error.response?.status === 401) {
      throw new Error('Please log in to view your cart')
    }
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to get cart',
    )
  }
}

/**
 * Add item to cart
 */
export async function addItemToCart(
  data: AddToCartRequest,
): Promise<{ success: boolean; data: CartItem }> {
  try {
    const { data: responseData } = await clientApi.post<{
      success: boolean
      data: CartItem
    }>('/api/cart', data)
    return responseData
  } catch (error: any) {
    if (error.response?.status === 401) {
      throw new Error('Please log in to add items to cart')
    }
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to add item to cart',
    )
  }
}

/**
 * Update cart item quantity
 */
export async function updateCartItem(
  itemId: number,
  quantity: number,
): Promise<{ success: boolean; data: CartItem }> {
  try {
    const { data } = await clientApi.put<{ success: boolean; data: CartItem }>(
      `/api/cart/items/${itemId}`,
      { quantity },
    )
    return data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to update cart item',
    )
  }
}

/**
 * Remove item from cart
 */
export async function removeCartItem(
  itemId: number,
): Promise<{ success: boolean; message: string }> {
  try {
    const { data } = await clientApi.delete<{
      success: boolean
      message: string
    }>(`/api/cart/items/${itemId}`)
    return data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to remove item from cart',
    )
  }
}

/**
 * Clear cart
 */
export async function clearCart(): Promise<{
  success: boolean
  message: string
}> {
  try {
    const { data } = await clientApi.delete<{
      success: boolean
      message: string
    }>('/api/cart')
    return data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to clear cart',
    )
  }
}

// Query keys
export const cartKeys = {
  all: ['cart'] as const,
  detail: () => [...cartKeys.all, 'detail'] as const,
}

/**
 * Get user's cart
 */
export function useCart() {
  return useQuery({
    queryKey: cartKeys.detail(),
    queryFn: getCart,
    retry: false, // Don't retry on 401
    staleTime: 30000, // Consider data fresh for 30 seconds
  })
}

/**
 * Add item to cart mutation
 */
export function useAddToCart() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: AddToCartRequest) => addItemToCart(data),
    onSuccess: () => {
      // Invalidate cart query to refetch
      queryClient.invalidateQueries({ queryKey: cartKeys.detail() })
    },
  })
}

/**
 * Update cart item quantity mutation
 */
export function useUpdateCartItem() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: number; quantity: number }) =>
      updateCartItem(itemId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.detail() })
    },
  })
}

/**
 * Remove item from cart mutation
 */
export function useRemoveFromCart() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (itemId: number) => removeCartItem(itemId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.detail() })
    },
  })
}

/**
 * Clear cart mutation
 */
export function useClearCart() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartKeys.detail() })
    },
  })
}
