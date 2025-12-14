#!/bin/bash
# Fix Prisma 7 compatibility with Next.js

echo "🔧 Naprawianie kompatybilności Prisma 7 z Next.js..."

# Utwórz katalog jeśli nie istnieje
mkdir -p node_modules/.prisma/client

# Utwórz plik default.js
cat > node_modules/.prisma/client/default.js << 'EOF'
// Prisma 7 compatibility shim for Next.js
// Eksportuj PrismaClient bezpośrednio z @prisma/client
module.exports = require('@prisma/client')
EOF

echo "✅ Utworzono node_modules/.prisma/client/default.js"
echo "🔄 Uruchom ponownie: npm run dev"

