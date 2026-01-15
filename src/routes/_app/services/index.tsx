import { createFileRoute } from '@tanstack/react-router'
import {
  FileText,
  MapPin,
  DollarSign,
  Users,
  PenTool,
  Newspaper,
  Scale,
  TrendingUp,
} from 'lucide-react'

export const Route = createFileRoute('/_app/services/')({
  component: ServicesPage,
})

function ServicesPage() {
  const services = [
    {
      icon: <FileText className="w-10 h-10 text-primary" />,
      title: 'Business Activities Report',
      description:
        'Detailed breakdown of all registered business activities, trade classifications, and industry codes.',
      price: 'Starting at $25',
      turnaround: '2-3 days',
    },
    {
      icon: <MapPin className="w-10 h-10 text-primary" />,
      title: 'Commercial Address Verification',
      description:
        'Verified commercial address with full details including building, street, district, and postal information.',
      price: 'Starting at $15',
      turnaround: '1-2 days',
    },
    {
      icon: <DollarSign className="w-10 h-10 text-primary" />,
      title: 'Company Capital Structure',
      description:
        'Complete capital structure including authorized capital, paid-up capital, and share distribution details.',
      price: 'Starting at $30',
      turnaround: '3-5 days',
    },
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: 'Partners & Shareholders Report',
      description:
        'Full list of partners and shareholders with ownership percentages, nationalities, and contribution details.',
      price: 'Starting at $45',
      turnaround: '5-7 days',
    },
    {
      icon: <PenTool className="w-10 h-10 text-primary" />,
      title: 'Authorized Signatories',
      description:
        'Verified list of authorized signatories with their powers, limitations, and signature specimens.',
      price: 'Starting at $35',
      turnaround: '4-6 days',
    },
    {
      icon: <Newspaper className="w-10 h-10 text-primary" />,
      title: 'Media Report',
      description:
        'Comprehensive media coverage analysis including news articles, press releases, and public mentions. Available in English, Arabic, or both.',
      price: 'Starting at $50',
      turnaround: '7-10 days',
    },
    {
      icon: <Scale className="w-10 h-10 text-primary" />,
      title: 'Litigation Records',
      description:
        'Complete litigation history including court cases, judgments, and pending legal matters.',
      price: 'Starting at $60',
      turnaround: '7-10 days',
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-primary" />,
      title: 'Credit Rating & Score',
      description:
        'Professional credit assessment with rating, score, payment behavior, and risk analysis.',
      price: 'Starting at $75',
      turnaround: '5-7 days',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Comprehensive business intelligence and company information services
            tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Premium Reports & Documents
            </h2>
            <p className="text-gray-600 text-lg">
              Access detailed company information and reports to make informed
              business decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-500">Price:</span>
                    <span className="font-semibold text-primary">
                      {service.price}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Turnaround:</span>
                    <span className="text-sm text-gray-700">
                      {service.turnaround}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Additional Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Custom Reports
              </h3>
              <p className="text-gray-600 mb-4">
                Need specific information not covered by our standard reports?
                We can create custom reports tailored to your exact
                requirements.
              </p>
              <a
                href="/contact"
                className="text-primary hover:underline font-semibold"
              >
                Contact us for a quote →
              </a>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Fresh Investigation
              </h3>
              <p className="text-gray-600 mb-4">
                Can't find the company you're looking for? Request a fresh
                investigation and we'll gather the information you need.
              </p>
              <a
                href="/contact"
                className="text-primary hover:underline font-semibold"
              >
                Request investigation →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
