import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { HeroSection } from '@/components/home/hero-section'
import { HowItWorks } from '@/components/home/how-it-works'
import { SearchResults } from '@/components/home/search-results'
import { InvestigationRequestModal } from '@/components/investigation-request-modal'
import { useSearchCompanies } from '@/apis/company'
import { useCountries } from '@/apis/country'
import { type Company } from '@/apis/company'

export const Route = createFileRoute('/_app/_home/')({
  component: HomePage,
})

interface CompanyDisplay {
  id: string
  name: string
  nameArabic: string
  country: string
  city: string
  industry: string
  employees: string
  status: 'active' | 'inactive'
  registrationNumber: string
}

function HomePage() {
  const [hasSearched, setHasSearched] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCountryCode, setSelectedCountryCode] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { data: countries } = useCountries()
  const { data, isLoading, error } = useSearchCompanies(
    searchQuery,
    selectedCountryCode,
  )

  const handleSearch = (countryCode: string, companyName: string) => {
    setHasSearched(true)
    setSearchQuery(companyName)
    setSelectedCountryCode(countryCode)
  }

  // Transform API response to match component interface
  const searchResults: CompanyDisplay[] =
    data?.data?.map((company: Company) => ({
      id: company.id.toString(),
      name: company.nameEn,
      nameArabic: company.nameAr || '',
      country: company.country.nameEn,
      city: company.city,
      industry: company.industry || 'N/A',
      employees: company.size || 'N/A',
      status: 'active' as const,
      registrationNumber: company.registrationNumber,
    })) || []

  // Get country name from code
  const getCountryName = (countryCode: string) => {
    const country = countries?.find((c) => c.code === countryCode)
    return country?.nameEn || countryCode
  }

  return (
    <div className="min-h-screen bg-white">
      <main>
        <HeroSection onSearch={handleSearch} />
        {hasSearched && (
          <SearchResults
            results={searchResults}
            searchQuery={searchQuery}
            country={getCountryName(selectedCountryCode)}
            onRequestInvestigation={() => setIsModalOpen(true)}
            isLoading={isLoading}
            error={error?.message || null}
          />
        )}
        <HowItWorks />
      </main>
      <InvestigationRequestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      <footer className="bg-primary text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">
                MENA Business Directory
              </h3>
              <p className="text-gray-300">
                Your trusted source for verified company information across the
                MENA region.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="/about" className="hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/services" className="hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="#" className="hover:text-white">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Email: info@menabusiness.com</li>
                <li>Phone: +971 4 123 4567</li>
                <li>Dubai, UAE</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2025 MENA Business Directory. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

