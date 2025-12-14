import { notFound } from 'next/navigation'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PropertyInquiryForm } from '@/components/forms/PropertyInquiryForm'

async function getProperty(id: string) {
  try {
    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: {
            order: 'asc',
          },
        },
        agent: {
          include: {
            user: true,
          },
        },
        virtualTours: true,
        documents: true,
      },
    })

    return property
  } catch (error) {
    console.error('Error fetching property:', error)
    return null
  }
}

async function getSimilarProperties(propertyId: string, propertyType: string, city: string) {
  try {
    const properties = await prisma.property.findMany({
      where: {
        id: { not: propertyId },
        propertyType: propertyType as any,
        city: city,
        status: 'PUBLISHED',
      },
      take: 3,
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
    return []
  }
}

export default async function PropertyDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const property = await getProperty(params.id)

  if (!property) {
    notFound()
  }

  const similarProperties = await getSimilarProperties(
    property.id,
    property.propertyType,
    property.city
  )

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pl-PL', {
      style: 'currency',
      currency: 'PLN',
      maximumFractionDigits: 0,
    }).format(price)
  }

  const primaryImage = property.images.find(img => img.isPrimary) || property.images[0]
  const otherImages = property.images.filter(img => img.id !== primaryImage?.id).slice(0, 4)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600">
        <a href="/" className="hover:text-[#00429d]">Strona główna</a>
        {' / '}
        <a href="/oferty" className="hover:text-[#00429d]">Lista ofert</a>
        {' / '}
        <span className="text-gray-900">{property.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {primaryImage && (
              <div className="md:col-span-2 relative h-96 bg-gray-200 rounded-lg overflow-hidden">
                <Image
                  src={primaryImage.url}
                  alt={primaryImage.alt || property.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            {otherImages.map((image) => (
              <div key={image.id} className="relative h-48 bg-gray-200 rounded-lg overflow-hidden">
                <Image
                  src={image.url}
                  alt={image.alt || property.title}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Title and Location */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{property.title}</h1>
            <div className="flex items-center text-gray-600">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{property.address}, {property.city}{property.district && `, ${property.district}`}</span>
            </div>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-[#00429d] mb-1">{property.area} m²</div>
              <div className="text-sm text-gray-600">Powierzchnia</div>
            </Card>
            {property.rooms && (
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-[#00429d] mb-1">{property.rooms}</div>
                <div className="text-sm text-gray-600">Pokoje</div>
              </Card>
            )}
            {property.floor && (
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-[#00429d] mb-1">{property.floor}</div>
                <div className="text-sm text-gray-600">Piętro</div>
              </Card>
            )}
            <Card className="p-4 text-center">
              <div className="text-2xl font-bold text-[#00429d] mb-1">
                {property.transactionType === 'SALE' ? 'Sprzedaż' : 'Wynajem'}
              </div>
              <div className="text-sm text-gray-600">Transakcja</div>
            </Card>
          </div>

          {/* Description */}
          <Card className="p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Opis</h2>
            <div className="prose text-gray-700 whitespace-pre-line">
              {property.description}
            </div>
          </Card>

          {/* Map Placeholder */}
          {property.latitude && property.longitude && (
            <Card className="p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Lokalizacja</h2>
              <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Mapa będzie tutaj (wymaga konfiguracji Google Maps API)</p>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 space-y-6">
            {/* Price Card */}
            <Card className="p-6">
              <div className="text-4xl font-bold text-[#00429d] mb-2">
                {formatPrice(property.price)}
              </div>
              <div className="text-gray-600 mb-6">
                {formatPrice(property.price / property.area)} / m²
              </div>

              {/* Agent Info */}
              {property.agent && (
                <div className="border-t border-gray-200 pt-6 mb-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gray-300 rounded-full mr-3"></div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {property.agent.user.name || 'Agent'}
                      </div>
                      <div className="text-sm text-gray-600">Agent nieruchomości</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button variant="primary" className="w-full">
                      Zadzwoń
                    </Button>
                    <Button variant="secondary" className="w-full">
                      Wyślij wiadomość
                    </Button>
                  </div>
                </div>
              )}

              {/* Contact Form */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Zapytaj o ofertę</h3>
                <PropertyInquiryForm propertyId={property.id} />
              </div>
            </Card>

            {/* Similar Properties */}
            {similarProperties.length > 0 && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Podobne oferty</h3>
                <div className="space-y-4">
                  {similarProperties.map((similar) => (
                    <a
                      key={similar.id}
                      href={`/oferty/${similar.id}`}
                      className="block hover:opacity-80 transition-opacity"
                    >
                      <div className="flex space-x-4">
                        {similar.images[0] && (
                          <div className="relative w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={similar.images[0].url}
                              alt={similar.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-gray-900 truncate">
                            {similar.title}
                          </div>
                          <div className="text-lg font-bold text-[#00429d]">
                            {formatPrice(similar.price)}
                          </div>
                          <div className="text-sm text-gray-600">
                            {similar.area} m²
                            {similar.rooms && ` • ${similar.rooms} pokoi`}
                          </div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

