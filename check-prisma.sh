#!/bin/bash

echo "🔍 Sprawdzanie konfiguracji Prisma..."
echo ""

# Check if lib/prisma.ts has correct content
LINES=$(wc -l < lib/prisma.ts)
echo "📄 lib/prisma.ts: $LINES linii"
if [ "$LINES" -eq 10 ]; then
  echo "   ✅ Plik ma poprawną długość (10 linii)"
else
  echo "   ⚠️  Plik ma $LINES linii (powinno być 10)"
  echo "   💡 Może być potrzebny git pull lub git stash"
fi
echo ""

# Check if Prisma Client is generated
if [ -d "node_modules/@prisma/client" ]; then
  echo "📦 Prisma Client: ✅ Wygenerowany"
else
  echo "📦 Prisma Client: ❌ Nie znaleziono"
  echo "   💡 Uruchom: npx prisma generate"
fi
echo ""

# Check if .next cache exists
if [ -d ".next" ]; then
  echo "🗂️  Cache .next: ⚠️  Istnieje"
  echo "   💡 Usuń cache: rm -rf .next"
else
  echo "🗂️  Cache .next: ✅ Wyczyszczony"
fi
echo ""

# Check if .env exists
if [ -f ".env" ]; then
  echo "⚙️  .env: ✅ Istnieje"
  if grep -q "DATABASE_URL" .env; then
    echo "   ✅ DATABASE_URL jest ustawiony"
  else
    echo "   ⚠️  Brak DATABASE_URL"
  fi
else
  echo "⚙️  .env: ❌ Nie znaleziono"
  echo "   💡 Stwórz plik .env z DATABASE_URL"
fi
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 Rekomendowane kroki:"
echo ""
echo "1. Zatrzymaj serwer dev (Ctrl+C)"
echo "2. Wyczyść cache: rm -rf .next"
echo "3. Uruchom ponownie: npm run dev"
echo ""
echo "Jeśli to nie pomoże:"
echo "4. Zregeneruj Prisma: npx prisma generate"
echo "5. Uruchom ponownie: npm run dev"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
