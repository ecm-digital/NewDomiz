import { PropertyCard } from '@/components/properties/PropertyCard'
import { PropertyFilters } from '@/components/properties/PropertyFilters'
import { prisma } from '@/lib/prisma'
import { PropertyType, TransactionType } from '@prisma/client'

interface SearchParams {
  type?: string
  city?: string
  priceMin?: string
  priceMax?: string
  areaMin?: string
  areaMax?: string
  rooms?: string
  transactionType?: string
}

async function getProperties(searchParams: SearchParams) {
  try {
    const where: any = {
      status: 'PUBLISHED',
    }

    if (searchParams.type) {
      where.propertyType = searchParams.type as PropertyType
    }

    if (searchParams.transactionType) {
      where.transactionType = searchParams.transactionType as TransactionType
    }

    if (searchParams.city) {
      where.city = {
        contains: searchParams.city,
        mode: 'insensitive',
      }
    }

    if (searchParams.priceMin || searchParams.priceMax) {
      where.price = {}
      if (searchParams.priceMin) {
        where.price.gte = parseFloat(searchParams.priceMin)
      }
      if (searchParams.priceMax) {
        where.price.lte = parseFloat(searchParams.priceMax)
      }
    }

    if (searchParams.areaMin || searchParams.areaMax) {
      where.area = {}
      if (searchParams.areaMin) {
        where.area.gte = parseFloat(searchParams.areaMin)
      }
      if (searchParams.areaMax) {
        where.area.lte = parseFloat(searchParams.areaMax)
      }
    }

    if (searchParams.rooms) {
      where.rooms = parseInt(searchParams.rooms)
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        images: {
          where: {
            isPrimary: true,
          },
          take: 1,
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return properties
  } catch (error) {
    console.error('Error fetching properties:', error)
    return []
  }
}

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const properties = await getProperties(searchParams)

  // Zlicz aktywne filtry
  const activeFiltersCount = Object.keys(searchParams).length

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Lista ofert
        </h1>
        <p className="text-gray-600">
          Znaleziono {properties.length} {properties.length === 1 ? 'ofertę' : properties.length < 5 ? 'oferty' : 'ofert'}
          {activeFiltersCount > 0 && ` (${activeFiltersCount} ${activeFiltersCount === 1 ? 'filtr' : 'filtry'})`}
        </p>
      </div>

      {/* Komponent filtrów */}
      <PropertyFilters />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.length > 0 ? (
          properties.map((property) => (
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
          <div className="col-span-3 text-center py-12">
            <div className="mb-4">
              <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg mb-4">
              Nie znaleziono ofert spełniających kryteria wyszukiwania.
            </p>
            <p className="text-gray-400 text-sm mb-6">
              Spróbuj zmienić lub usunąć niektóre filtry
            </p>
            <a href="/oferty" className="inline-block bg-[#00429d] hover:bg-[#003080] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
              Zobacz wszystkie oferty
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

