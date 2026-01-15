import * as React from 'react'
import { SearchIcon, Loader2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { useCountries } from '@/apis/country'

interface HeroSectionProps {
  onSearch: (countryCode: string, companyName: string) => void
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  const { data: countries, isLoading } = useCountries()
  const [countryCode, setCountryCode] = React.useState<string>('')
  const [companyName, setCompanyName] = React.useState('')

  // Set default country when countries are loaded
  React.useEffect(() => {
    if (countries && countries.length > 0 && !countryCode) {
      setCountryCode(countries[0].code)
    }
  }, [countries, countryCode])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (companyName.trim() && countryCode) {
      onSearch(countryCode, companyName)
    }
  }

  return (
    <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Business skyline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#002b5c]/95 to-[#003d7a]/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Search over 1 million
        </h1>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          verified MENA companies
        </h2>
        <p className="text-xl text-white/90 mb-8">
          Search by company name, CRN, or country
        </p>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Country Dropdown - Separate Box */}
            <div className="relative">
              <Select
                value={countryCode}
                onValueChange={setCountryCode}
                disabled={isLoading || !countries || countries.length === 0}
              >
                <SelectTrigger className="cursor-pointer border-0 text-base w-[200px] font-medium bg-white h-full rounded-lg shadow-sm">
                  <SelectValue
                    placeholder={isLoading ? 'Loading...' : 'Select country'}
                  />
                </SelectTrigger>
                <SelectContent align="start" sideOffset={4}>
                  <SelectGroup>
                    {isLoading ? (
                      <div className="flex items-center justify-center p-4">
                        <Loader2 className="h-4 w-4 animate-spin" />
                      </div>
                    ) : countries && countries.length > 0 ? (
                      countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.nameEn}
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="" disabled>
                        No countries available
                      </SelectItem>
                    )}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Search Input and Button - Separate Box */}
            <div className="flex-1 flex gap-3 bg-white rounded-lg shadow-xl p-2">
              <Input
                type="text"
                placeholder="Enter company name or partial name..."
                className="h-12 border-0 flex-1 text-base"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
              <Button
                type="submit"
                size="lg"
                className="h-12 px-8 bg-primary hover:bg-primary/90 text-white whitespace-nowrap"
              >
                <SearchIcon className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
