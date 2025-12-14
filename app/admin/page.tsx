import { prisma } from '@/lib/prisma'
import { PropertyCard } from '@/components/properties/PropertyCard'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

async function getProperties() {
  try {
    const properties = await prisma.property.findMany({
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

export default async function AdminPage() {
  const properties = await getProperties()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Panel administracyjny</h1>
        <Link href="/admin/properties/new">
          <Button variant="primary">Dodaj nową ofertę</Button>
        </Link>
      </div>

      <div className="mb-6">
        <p className="text-gray-600">
          Zarządzaj ofertami nieruchomości. Znaleziono {properties.length} {properties.length === 1 ? 'ofertę' : 'ofert'}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div key={property.id} className="relative">
            <PropertyCard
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
            <div className="absolute top-2 left-2">
              <span className={`px-2 py-1 rounded text-xs font-medium ${
                property.status === 'PUBLISHED' 
                  ? 'bg-green-100 text-green-800' 
                  : property.status === 'DRAFT'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {property.status === 'PUBLISHED' ? 'Opublikowane' : 
                 property.status === 'DRAFT' ? 'Szkic' : 
                 property.status === 'SOLD' ? 'Sprzedane' : 'Wynajęte'}
              </span>
            </div>
            <div className="mt-2 flex space-x-2">
              <Link href={`/admin/properties/${property.id}/edit`} className="flex-1">
                <Button variant="secondary" size="sm" className="w-full">
                  Edytuj
                </Button>
              </Link>
              <form action={`/api/properties/${property.id}`} method="DELETE" className="flex-1">
                <Button variant="ghost" size="sm" type="submit" className="w-full text-red-600 hover:bg-red-50">
                  Usuń
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

