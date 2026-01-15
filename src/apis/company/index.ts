import { useQuery, useSuspenseQuery } from '@tanstack/react-query'
import { clientApi } from '../client'

export type Company = {
  id: number
  nameEn: string
  nameAr: string | null
  registrationNumber: string
  legalForm: string
  industry: string
  foundedDate: string | null
  size: string | null
  address: string
  city: string
  country: {
    code: string
    nameEn: string
    nameAr: string
  }
  phone: string
  email: string
  website: string | null
  description: string | null
  services: string[]
  createdAt: string
}

export type CompanySearchResponse = {
  success: boolean
  data: Company[]
  pagination: {
    total: number
    limit: number
    offset: number
    hasMore: boolean
  }
}

export type CompanyDetailsResponse = {
  success: boolean
  data: Company
}

/**
 * Search companies
 */
export async function searchCompanies(
  query: string,
  countryCode?: string,
): Promise<CompanySearchResponse> {
  try {
    const params: Record<string, string> = {}
    if (query) {
      params.q = query
    }
    if (countryCode) {
      params.country = countryCode
    }

    const { data } = await clientApi.get<CompanySearchResponse>(
      '/api/companies/search',
      { params },
    )
    return data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to search companies',
    )
  }
}

/**
 * Get company details by ID
 */
export async function getCompanyById(
  id: number,
): Promise<CompanyDetailsResponse> {
  try {
    const { data } = await clientApi.get<CompanyDetailsResponse>(
      `/api/companies/${id}`,
    )
    return data
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error('Company not found')
    }
    throw new Error(
      error.response?.data?.error || error.message || 'Failed to get company',
    )
  }
}

/**
 * Get company reports
 */
export async function getCompanyReports(companyId: number) {
  try {
    const { data } = await clientApi.get(`/api/companies/${companyId}/reports`)
    return data
  } catch (error: any) {
    throw new Error(
      error.response?.data?.error ||
        error.message ||
        'Failed to get company reports',
    )
  }
}

// Query keys
export const companyKeys = {
  all: ['companies'] as const,
  lists: () => [...companyKeys.all, 'list'] as const,
  list: (filters: { query?: string; countryCode?: string }) =>
    [...companyKeys.lists(), filters] as const,
  details: () => [...companyKeys.all, 'detail'] as const,
  detail: (id: number) => [...companyKeys.details(), id] as const,
  reports: (id: number) => [...companyKeys.detail(id), 'reports'] as const,
}

/**
 * Search companies query
 */
export function useSearchCompanies(query: string, countryCode?: string) {
  return useQuery({
    queryKey: companyKeys.list({ query, countryCode }),
    queryFn: () => searchCompanies(query, countryCode),
    enabled: !!query || !!countryCode, // Only run if there's a query or country
    staleTime: 30000, // Consider data fresh for 30 seconds
  })
}

/**
 * Get company by ID (suspense)
 */
export function useCompany(id: number) {
  return useSuspenseQuery({
    queryKey: companyKeys.detail(id),
    queryFn: () => getCompanyById(id),
  })
}

/**
 * Get company reports
 */
export function useCompanyReports(companyId: number) {
  return useQuery({
    queryKey: companyKeys.reports(companyId),
    queryFn: () => getCompanyReports(companyId),
    enabled: !!companyId,
  })
}
