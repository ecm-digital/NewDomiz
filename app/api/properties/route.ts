import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { PropertyType, TransactionType, PropertyStatus } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const skip = (page - 1) * limit

    const where: any = {
      status: 'PUBLISHED',
    }

    // Filters
    if (searchParams.get('type')) {
      where.propertyType = searchParams.get('type') as PropertyType
    }

    if (searchParams.get('transactionType')) {
      where.transactionType = searchParams.get('transactionType') as TransactionType
    }

    if (searchParams.get('city')) {
      where.city = {
        contains: searchParams.get('city'),
        mode: 'insensitive',
      }
    }

    if (searchParams.get('priceMin') || searchParams.get('priceMax')) {
      where.price = {}
      if (searchParams.get('priceMin')) {
        where.price.gte = parseFloat(searchParams.get('priceMin')!)
      }
      if (searchParams.get('priceMax')) {
        where.price.lte = parseFloat(searchParams.get('priceMax')!)
      }
    }

    if (searchParams.get('areaMin') || searchParams.get('areaMax')) {
      where.area = {}
      if (searchParams.get('areaMin')) {
        where.area.gte = parseFloat(searchParams.get('areaMin')!)
      }
      if (searchParams.get('areaMax')) {
        where.area.lte = parseFloat(searchParams.get('areaMax')!)
      }
    }

    if (searchParams.get('rooms')) {
      where.rooms = parseInt(searchParams.get('rooms')!)
    }

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        skip,
        take: limit,
        include: {
          images: {
            where: {
              isPrimary: true,
            },
            take: 1,
          },
          agent: {
            include: {
              user: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.property.count({ where }),
    ])

    return NextResponse.json({
      data: properties,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error('Error fetching properties:', error)
    return NextResponse.json(
      { error: 'Failed to fetch properties' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Add authentication check for admin role
    const body = await request.json()

    const property = await prisma.property.create({
      data: {
        title: body.title,
        description: body.description,
        price: body.price,
        area: body.area,
        rooms: body.rooms,
        floor: body.floor,
        propertyType: body.propertyType,
        transactionType: body.transactionType,
        status: body.status || 'DRAFT',
        address: body.address,
        city: body.city,
        district: body.district,
        latitude: body.latitude,
        longitude: body.longitude,
        agentId: body.agentId,
      },
    })

    return NextResponse.json(property, { status: 201 })
  } catch (error) {
    console.error('Error creating property:', error)
    return NextResponse.json(
      { error: 'Failed to create property' },
      { status: 500 }
    )
  }
}

