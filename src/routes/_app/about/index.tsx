import { createFileRoute } from '@tanstack/react-router'
import { Building2, Users, Target, Award } from 'lucide-react'

export const Route = createFileRoute('/_app/about/')({
  component: AboutPage,
})

function AboutPage() {
  const values = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: 'Our Mission',
      description:
        'To provide comprehensive, accurate, and up-to-date business information across the MENA region, empowering businesses to make informed decisions.',
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: 'Our Vision',
      description:
        'To become the most trusted and comprehensive business intelligence platform in the Middle East and North Africa.',
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: 'Our Team',
      description:
        'A dedicated team of researchers, data analysts, and technology experts committed to delivering excellence.',
    },
    {
      icon: <Building2 className="w-8 h-8 text-primary" />,
      title: 'Our Commitment',
      description:
        'We are committed to maintaining the highest standards of data accuracy, privacy, and customer service.',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Your trusted source for verified company information across the MENA
            region
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Company Overview */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Who We Are
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                MENA Business Directory is a leading provider of comprehensive
                business intelligence and company information across the Middle
                East and North Africa region. We specialize in delivering
                accurate, verified, and up-to-date data about companies,
                enabling businesses, investors, and professionals to make
                informed decisions.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our platform offers access to over 1 million verified companies
                across multiple countries, including the United Arab Emirates,
                Saudi Arabia, Qatar, Egypt, and many others. We provide detailed
                company profiles, business reports, and premium services to meet
                your specific needs.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With years of experience in business intelligence and data
                management, we understand the importance of reliable information
                in today's fast-paced business environment. Our commitment to
                accuracy and customer service sets us apart in the industry.
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose Us
            </h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary mr-3 font-bold">✓</span>
                <span>
                  <strong>Verified Data:</strong> All company information is
                  verified and regularly updated to ensure accuracy.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 font-bold">✓</span>
                <span>
                  <strong>Comprehensive Coverage:</strong> Access to over 1
                  million companies across the MENA region.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 font-bold">✓</span>
                <span>
                  <strong>Expert Support:</strong> Our team of experts is
                  available to assist you with your business intelligence needs.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 font-bold">✓</span>
                <span>
                  <strong>Secure & Private:</strong> We prioritize data security
                  and privacy in all our operations.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-3 font-bold">✓</span>
                <span>
                  <strong>Fast Delivery:</strong> Get the information you need
                  quickly with our efficient service delivery.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
