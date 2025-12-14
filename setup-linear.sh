#!/bin/bash

echo "🔧 Konfiguracja Linear API dla New Domiz"
echo "=========================================="
echo ""

# Sprawdź czy .env.local istnieje
if [ ! -f .env.local ]; then
    echo "📝 Tworzę plik .env.local..."
    touch .env.local
    echo "# Linear API Configuration" >> .env.local
    echo "" >> .env.local
fi

echo "📋 Instrukcja:"
echo ""
echo "1. Przejdź do: https://linear.app/settings/security"
echo "2. Kliknij '+ New API key'"
echo "3. Nadaj nazwę (np. 'New Domiz')"
echo "4. Skopiuj klucz (zaczyna się od lin_api_)"
echo ""
read -p "Wklej tutaj swój LINEAR_API_KEY: " api_key

if [ -z "$api_key" ]; then
    echo "❌ Klucz nie może być pusty!"
    exit 1
fi

# Dodaj/aktualizuj LINEAR_API_KEY w .env.local
if grep -q "LINEAR_API_KEY" .env.local; then
    sed -i '' "s/^LINEAR_API_KEY=.*/LINEAR_API_KEY=\"$api_key\"/" .env.local
    echo "✅ Zaktualizowano LINEAR_API_KEY w .env.local"
else
    echo "LINEAR_API_KEY=\"$api_key\"" >> .env.local
    echo "✅ Dodano LINEAR_API_KEY do .env.local"
fi

echo ""
echo "🧪 Testuję połączenie z Linear API..."
export LINEAR_API_KEY="$api_key"
node test-linear-connection.js

echo ""
echo "💡 Jeśli test się powiódł, możesz teraz:"
echo "   1. Skopiuj Team ID z listy powyżej"
echo "   2. Uruchom ponownie: ./setup-linear.sh"
echo "   3. Wklej Team ID gdy zostaniesz poproszony"
