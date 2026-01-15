import { useQuery } from '@tanstack/react-query'
import { clientApi } from '../client'

export type Country = {
  id: number
  code: string
  nameEn: string
  nameAr: string
}

export type CountriesResponse = {
  success: boolean
  data: Country[]
}

/**
 * Get all active countries
 */
export async function getCountries(): Promise<CountriesResponse> {
  try {
    const { data } = await clientApi.get<CountriesResponse>('/api/countries')
    return data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to fetch countries',
    )
  }
}

// Query keys
export const countryKeys = {
  all: ['countries'] as const,
  lists: () => [...countryKeys.all, 'list'] as const,
  list: (filters?: { isActive?: boolean }) =>
    [...countryKeys.lists(), filters] as const,
}

/**
 * Get all active countries
 */
export function useCountries() {
  return useQuery<CountriesResponse, Error, Country[]>({
    queryKey: countryKeys.list({ isActive: true }),
    queryFn: getCountries,
    select: (data) => data.data, // Extract the data array
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
  })
}
