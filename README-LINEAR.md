# Integracja z Linear - Instrukcja

## 🔍 Sprawdzenie integracji

Przed importem zadań, sprawdź czy integracja działa:

```bash
node test-linear-connection.js
```

Skrypt sprawdzi:
- ✅ Czy klucze API są ustawione
- ✅ Czy połączenie z Linear API działa
- ✅ Czy Team ID jest poprawne
- ✅ Czy można utworzyć zadanie testowe

## 📋 Jak uzyskać klucze API

### 1. Personal API Key

1. Zaloguj się do [Linear](https://linear.app)
2. Przejdź do **Settings** (ikonka użytkownika w prawym dolnym rogu)
3. Wybierz **API**
4. Kliknij **Create API key**
5. Skopiuj wygenerowany klucz (zaczyna się od `lin_api_`)

### 2. Team ID

**Opcja A - Przez skrypt testowy:**
```bash
# Ustaw tylko LINEAR_API_KEY
export LINEAR_API_KEY="twój-klucz"

# Uruchom test - pokaże listę zespołów z ID
node test-linear-connection.js
```

**Opcja B - Przez DevTools:**
1. Otwórz Linear w przeglądarce
2. Otwórz DevTools (F12)
3. Przejdź do zakładki **Network**
4. Filtruj: `graphql`
5. Otwórz dowolny request
6. W **Payload** znajdź `teamId` lub `team` w zmiennych

**Opcja C - Przez URL:**
- Team ID jest często widoczny w URL: `linear.app/team/[TEAM-ID]/...`

## ⚙️ Konfiguracja

### Opcja 1: Zmienne środowiskowe (Terminal)

```bash
export LINEAR_API_KEY="lin_api_xxxxxxxxxxxxxxxxxxxxx"
export LINEAR_TEAM_ID="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

### Opcja 2: Plik .env.local

1. Skopiuj `.env.linear.example` do `.env.local`
2. Wypełnij wartości
3. Next.js automatycznie załaduje zmienne z `.env.local`

**Uwaga:** Dla skryptów Node.js (nie Next.js), musisz użyć `dotenv`:

```bash
npm install dotenv
```

I na początku skryptu:
```javascript
require('dotenv').config({ path: '.env.local' });
```

## 🚀 Import zadań

Gdy wszystko jest skonfigurowane:

```bash
# 1. Sprawdź połączenie
node test-linear-connection.js

# 2. Zaimportuj zadania
node import-to-linear.js
```

## 📊 Co zostanie zaimportowane

- ✅ **25 zadań** z statusem "Todo" (Phase 2)
- ❌ **10 zadań** z statusem "Done" (Phase 1 MVP) - **NIE** będą importowane

Jeśli chcesz zaimportować wszystkie zadania, zmień w `import-to-linear.js`:
```javascript
const tasksToImport = tasksData.tasks; // zamiast todoTasks
```

## 🐛 Rozwiązywanie problemów

### Błąd: "fetch nie jest dostępny"
- Użyj Node.js 18+ (masz v20.19.3 ✅)
- Lub zainstaluj: `npm install node-fetch`

### Błąd: "Unauthorized"
- Sprawdź czy klucz API jest poprawny
- Upewnij się że klucz nie wygasł
- Sprawdź czy masz uprawnienia do tworzenia zadań w zespole

### Błąd: "Team not found"
- Sprawdź czy LINEAR_TEAM_ID jest poprawne
- Uruchom `test-linear-connection.js` aby zobaczyć dostępne zespoły

### Błąd: "Rate limit exceeded"
- Linear ma limity API
- Skrypt ma opóźnienie 500ms między requestami
- Poczekaj chwilę i spróbuj ponownie

## 📝 Struktura zadań w Linear

Każde zadanie będzie miało:
- **Tytuł** - z pliku JSON
- **Opis** - z pliku JSON
- **Priorytet** - mapowany (High=1, Medium=2, Low=3)
- **Status** - "Todo" (dla zadań do zrobienia)

Możesz później dodać:
- Etykiety (labels)
- Przypisanie do użytkownika
- Milestone'y
- Zależności

## 🔗 Przydatne linki

- [Linear API Documentation](https://developers.linear.app/docs)
- [Linear GraphQL API](https://api.linear.app/graphql)
- [Linear Settings](https://linear.app/settings/api)

