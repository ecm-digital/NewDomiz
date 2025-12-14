// Prisma 7 compatibility - use dynamic import to avoid circular dependency
// Next.js will compile the TypeScript files from .prisma/client

const globalForPrisma = globalThis as unknown as {
  prisma: any | undefined
}

// Lazy initialization to break circular dependency
let _prisma: any = null

async function getPrisma() {
  if (!_prisma) {
    // Use dynamic import - Next.js will handle TypeScript compilation
    const { PrismaClient } = await import('@prisma/client')
    _prisma = new PrismaClient()
  }
  return _prisma
}

// For server components, we need synchronous access
// So we'll initialize it immediately but handle errors gracefully
function initializePrisma() {
  try {
    // Try to require synchronously first
    const prismaModule = require('@prisma/client')
    const PrismaClient = prismaModule.PrismaClient
    
    if (PrismaClient && typeof PrismaClient === 'function') {
      return new PrismaClient()
    }
    throw new Error('PrismaClient is not a constructor')
  } catch (error: any) {
    // If synchronous import fails, we'll use a proxy that loads on first use
    console.warn('PrismaClient synchronous load failed, using lazy initialization:', error.message)
    
    // Return a proxy that will load PrismaClient on first access
    return new Proxy({}, {
      get(target, prop) {
        if (!_prisma) {
          // Load it now
          const prismaModule = require('@prisma/client')
          const PrismaClient = prismaModule.PrismaClient
          if (!PrismaClient || typeof PrismaClient !== 'function') {
            throw new Error('PrismaClient is not available. Run: npx prisma generate')
          }
          _prisma = new PrismaClient()
        }
        return _prisma[prop as keyof typeof _prisma]
      }
    })
  }
}

export const prisma = globalForPrisma.prisma ?? initializePrisma()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
