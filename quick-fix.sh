#!/bin/bash
echo "🔧 Szybka naprawa błędu PrismaClient..."
echo ""
echo "1️⃣  Zatrzymuję procesy Next.js..."
pkill -f "next dev" 2>/dev/null || echo "   (żaden proces nie był uruchomiony)"
sleep 1
echo ""
echo "2️⃣  Czyszczę cache .next..."
rm -rf .next
echo "   ✅ Cache wyczyszczony"
echo ""
echo "3️⃣  Sprawdzam Prisma Client..."
if [ -d "node_modules/@prisma/client" ]; then
  echo "   ✅ Prisma Client jest wygenerowany"
else
  echo "   ⚠️  Generuję Prisma Client..."
  npx prisma generate
fi
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ GOTOWE!"
echo ""
echo "Teraz uruchom serwer:"
echo "   npm run dev"
echo ""
echo "I otwórz: http://localhost:3000/oferty"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
