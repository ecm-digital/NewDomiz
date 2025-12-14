import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { PropertyCard } from '@/components/properties/PropertyCard'
import { PropertySearchForm } from '@/components/forms/PropertySearchForm'
import { prisma } from '@/lib/prisma'

async function getFeaturedProperties() {
  try {
    const properties = await prisma.property.findMany({
      where: {
        status: 'PUBLISHED',
      },
      take: 6,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        images: {
          where: {
            isPrimary: true,
          },
          take: 1,
        },
      },
    })
    return properties
  } catch (error) {
    console.error('Error fetching properties:', error)
    return []
  }
}

export default async function HomePage() {
  const featuredProperties = await getFeaturedProperties()

  const categories = [
    {
      title: 'Mieszkania',
      description: 'Znajdź swoje wymarzone mieszkanie',
      href: '/oferty?type=APARTMENT',
      icon: '🏠',
    },
    {
      title: 'Domy',
      description: 'Dom na sprzedaż lub wynajem',
      href: '/oferty?type=HOUSE',
      icon: '🏡',
    },
    {
      title: 'Działki',
      description: 'Działki budowlane i inwestycyjne',
      href: '/oferty?type=LAND',
      icon: '🌳',
    },
    {
      title: 'Komercyjne',
      description: 'Lokale użytkowe i biurowe',
      href: '/oferty?type=COMMERCIAL',
      icon: '🏢',
    },
  ]

  const stats = [
    { number: '500+', label: 'Zrealizowanych transakcji' },
    { number: '98%', label: 'Zadowolonych klientów' },
    { number: '15+', label: 'Lat doświadczenia' },
    { number: '25+', label: 'Ekspertów w zespole' },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00429d]/90 to-[#1E40AF]/80 z-10"></div>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop)',
            }}
          ></div>
        </div>
        
        {/* Content */}
        <div className="relative z-20 w-full container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="max-w-5xl mx-auto">
            {/* Title */}
            <div className="text-center mb-8 md:mb-12">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                Znajdź swoją idealną nieruchomość
              </h1>
            </div>
            
            {/* Search Form */}
            <PropertySearchForm />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Wyróżnione oferty</h2>
            <Link href="/oferty" className="text-[#00429d] hover:underline font-medium">
              Zobacz wszystkie →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.length > 0 ? (
              featuredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  title={property.title}
                  price={property.price}
                  area={property.area}
                  rooms={property.rooms || undefined}
                  city={property.city}
                  district={property.district || undefined}
                  imageUrl={property.images[0]?.url}
                  propertyType={property.propertyType}
                  transactionType={property.transactionType}
                />
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-gray-500">
                Brak dostępnych ofert. Sprawdź później.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Przeglądaj według kategorii
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow text-center"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#00429d] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#00429d] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Chcesz wycenić swoją nieruchomość?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Skorzystaj z naszej bezpłatnej wyceny online
          </p>
          <Button variant="secondary" size="lg">
            Bezpłatna wycena
          </Button>
        </div>
      </section>
    </div>
  )
}
