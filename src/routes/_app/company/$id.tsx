import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  BuildingIcon,
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  GlobeIcon,
  ArrowLeftIcon,
} from 'lucide-react'
import { PremiumSection } from '@/components/premium-section'
import { maskCRN } from '@/lib/utils'
import { useCompany, useCompanyReports } from '@/apis/company'
import { useAddToCart } from '@/apis/cart'
import { useAuthStore } from '@/store/auth'

export const Route = createFileRoute('/_app/company/$id')({
  component: CompanyDetailsPage,
})

function CompanyDetailsPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const companyId = parseInt(id)

  const { data: companyResponse, isLoading, error } = useCompany(companyId)
  const { data: reportsResponse } = useCompanyReports(companyId)
  const addToCart = useAddToCart()

  if (isNaN(companyId)) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-red-600 mb-2">Error</h2>
            <p className="text-gray-600">Invalid company ID</p>
          </div>
        </main>
      </div>
    )
  }

  const companyData = companyResponse?.data
  const company = companyData
    ? {
        id: companyData.id.toString(),
        name: companyData.nameEn,
        nameArabic: companyData.nameAr || '',
        country: companyData.country.nameEn,
        city: companyData.city,
        address: companyData.address,
        industry: companyData.industry || 'N/A',
        employees: companyData.size || 'N/A',
        status: 'active' as const,
        registrationNumber: companyData.registrationNumber,
        foundedDate: companyData.foundedDate || 'N/A',
        legalForm: companyData.legalForm || 'N/A',
        phone: companyData.phone || 'N/A',
        email: companyData.email || 'N/A',
        website: companyData.website || '',
        description: companyData.description || 'No description available.',
        services: companyData.services || [],
      }
    : null

  const premiumItems =
    reportsResponse?.data
      ?.filter((report: any) => report.canPurchase)
      .map((report: any) => ({
        id: report.id.toString(),
        title: report.name,
        description: report.description,
        price: report.price || 0,
        turnaroundDays: report.turnaround,
      })) || []

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  const handleAddToCart = async (
    itemId: string,
    price: number,
    language?: string,
  ) => {
    if (!company) return

    // Check if user is authenticated
    if (!isAuthenticated) {
      const shouldLogin = confirm(
        'You need to be logged in to add items to cart. Would you like to login?',
      )
      if (shouldLogin) {
        navigate({
          to: '/login',
          search: { redirect: `/company/${company.id}` },
        })
      }
      return
    }

    try {
      await addToCart.mutateAsync({
        reportId: parseInt(itemId),
        companyId: parseInt(company.id),
        quantity: 1,
        language,
      })
      alert('Item added to cart successfully')
    } catch (err: any) {
      console.error('Failed to add to cart:', err)
      if (
        err.message?.includes('Unauthorized') ||
        err.message?.includes('401')
      ) {
        const shouldLogin = confirm(
          'Your session has expired. Would you like to login again?',
        )
        if (shouldLogin) {
          navigate({
            to: '/login',
            search: { redirect: `/company/${company.id}` },
          })
        }
      } else {
        alert(err.message || 'Failed to add item to cart')
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <p className="text-gray-600">Loading company details...</p>
          </div>
        </main>
      </div>
    )
  }

  if (error || !company) {
    return (
      <div className="min-h-screen bg-gray-50">
        <main className="max-w-7xl mx-auto px-6 py-8">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/' })}
            className="mb-6 text-primary"
          >
            <ArrowLeftIcon className="mr-2 h-4 w-4" />
            Back to Search Results
          </Button>
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-red-600 mb-2">Error</h2>
            <p className="text-gray-600">
              {error instanceof Error
                ? error.message
                : error || 'Company not found'}
            </p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/' })}
          className="mb-6 text-primary"
        >
          <ArrowLeftIcon className="mr-2 h-4 w-4" />
          Back to Search Results
        </Button>

        {/* Company Header */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
                    <BuildingIcon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-3xl text-primary">
                      {company.name}
                    </CardTitle>
                    <div
                      className="text-xl text-gray-600 mt-1 font-arabic"
                      dir="rtl"
                    >
                      {company.nameArabic}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        variant={
                          company.status === 'active' ? 'default' : 'secondary'
                        }
                        className={
                          company.status === 'active' ? 'bg-green-600' : ''
                        }
                      >
                        {company.status}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        CRN: {maskCRN(company.registrationNumber)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Company Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-primary">
                  Company Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {company.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">
                      Year Established
                    </p>
                    <p className="font-semibold text-gray-900">
                      {company.foundedDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Legal Form</p>
                    <p className="font-semibold text-gray-900">
                      {company.legalForm}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Services */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-primary">
                  Services & Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {company.services.map((service: string, index: number) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-sm py-1 px-3"
                    >
                      {service}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Premium Reports Section */}
            <PremiumSection
              items={premiumItems}
              onAddToCart={handleAddToCart}
              companyId={company.id}
              companyName={company.name}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-primary">
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 text-[#002b5c] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Address</p>
                    <p className="text-gray-900">{company.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <PhoneIcon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <p className="text-gray-900">{company.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MailIcon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="text-gray-900">{company.email}</p>
                  </div>
                </div>
                {company.website && (
                  <div className="flex items-start gap-3">
                    <GlobeIcon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Website</p>
                      <a
                        href={`https://${company.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {company.website}
                      </a>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
