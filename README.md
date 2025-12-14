# New Domiz - Platforma nieruchomości

Platforma internetowa dla agencji nieruchomości w Polsce, umożliwiająca przeglądanie, wyszukiwanie i zarządzanie ofertami nieruchomości.

## Technologie

- **Next.js 14** (App Router) - Framework React
- **TypeScript** - Typowanie statyczne
- **Tailwind CSS** - Stylowanie
- **Prisma** - ORM dla PostgreSQL
- **PostgreSQL** - Baza danych
- **NextAuth.js** - Uwierzytelnianie

## Funkcjonalności MVP (Phase 1)

### Dla użytkowników:
- ✅ Przeglądanie ofert nieruchomości
- ✅ Wyszukiwanie z filtrami (lokalizacja, cena, powierzchnia, liczba pokoi, typ)
- ✅ Szczegółowe strony ofert z galerią zdjęć
- ✅ Formularz kontaktowy dla każdej oferty
- ✅ Responsywny design

### Dla administratorów:
- ✅ Panel administracyjny
- ✅ CRUD operacje na ofertach
- ✅ Zarządzanie statusami ofert (Szkic, Opublikowane, Sprzedane)

## Instalacja

1. **Sklonuj repozytorium i zainstaluj zależności:**

```bash
npm install
```

2. **Skonfiguruj bazę danych:**

Skonfiguruj zmienną środowiskową `DATABASE_URL` w pliku `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/newdomiz?schema=public"
```

3. **Uruchom migracje Prisma:**

```bash
npx prisma migrate dev
```

4. **Wygeneruj klienta Prisma:**

```bash
npx prisma generate
```

5. **Uruchom serwer deweloperski:**

```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem [http://localhost:3000](http://localhost:3000)

## Struktura projektu

```
/app
  /api          # API routes
  /oferty       # Strony ofert
  /admin        # Panel administracyjny
/components
  /ui           # Komponenty UI (Button, Input, Card)
  /layout       # Komponenty layoutu (Header, Footer)
  /properties   # Komponenty związane z nieruchomościami
  /forms        # Formularze
/lib            # Narzędzia i utilities
/prisma         # Schemat bazy danych
```

## Baza danych

Projekt używa Prisma jako ORM. Schemat bazy danych znajduje się w `prisma/schema.prisma`.

### Główne modele:
- `User` - Użytkownicy (użytkownicy, agenci, administratorzy)
- `Property` - Nieruchomości
- `Image` - Zdjęcia nieruchomości
- `Lead` - Zapytania od klientów
- `Favorite` - Ulubione oferty
- `SavedSearch` - Zapisane wyszukiwania

## API Endpoints

### Properties
- `GET /api/properties` - Lista ofert z filtrami
- `GET /api/properties/[id]` - Szczegóły oferty
- `POST /api/properties` - Utworzenie oferty (admin)
- `PUT /api/properties/[id]` - Aktualizacja oferty (admin)
- `DELETE /api/properties/[id]` - Usunięcie oferty (admin)

### Leads
- `POST /api/leads` - Utworzenie zapytania

## Następne kroki (Phase 2+)

- [ ] Uwierzytelnianie użytkowników (NextAuth.js)
- [ ] Ulubione oferty dla zalogowanych użytkowników
- [ ] Zapisane wyszukiwania i powiadomienia email
- [ ] Integracja z Google Maps
- [ ] Wirtualne wycieczki 360°
- [ ] Kalkulator kredytu hipotecznego
- [ ] Porównywanie ofert
- [ ] Blog/poradnik
- [ ] Profil agenta
- [ ] Integracja z zewnętrznymi portalami (Otodom, OLX)

## Licencja

Projekt prywatny - New Domiz
