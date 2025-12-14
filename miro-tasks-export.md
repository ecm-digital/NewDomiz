# Zadania z Linear - Projekt Domiz

## Phase 1 - Done

1. 🔴 **ECM-47** - ✅ Phase 1 MVP - Formularze lead generation
   - Status: Backlog
   - Formularz kontaktowy dla ofert (PropertyInquiryForm) z walidacją i obsługą błędów

2. 🔴 **ECM-46** - ✅ Phase 1 MVP - Panel administracyjny
   - Status: Backlog
   - Podstawowy panel /admin do zarządzania ofertami (CRUD operacje)

3. 🔴 **ECM-45** - ✅ Phase 1 MVP - API Routes
   - Status: Backlog
   - Utworzono API endpoints: GET/POST /api/properties, GET/PUT/DELETE /api/properties/\[id\], POST /api/leads

4. 🔴 **ECM-44** - ✅ Phase 1 MVP - Szczegóły oferty
   - Status: Backlog
   - Strona /oferty/\[id\] z galerią zdjęć, parametrami technicznymi, lokalizacją, formularzem kontaktowym

5. 🔴 **ECM-43** - ✅ Phase 1 MVP - Lista ofert
   - Status: Backlog
   - Strona /oferty z filtrowaniem po lokalizacji, cenie, powierzchni, liczbie pokoi, typie nieruchomości

6. 🔴 **ECM-42** - ✅ Phase 1 MVP - Strona główna
   - Status: Backlog
   - Zaimplementowano stronę główną z sekcjami: hero search, wyróżnione oferty, kategorie, statystyki, CTA

7. 🔴 **ECM-41** - ✅ Phase 1 MVP - Komponenty UI
   - Status: Backlog
   - Utworzono komponenty: Button, Input, Card, Header, Footer, PropertyCard

8. 🔴 **ECM-40** - ✅ Phase 1 MVP - System designu (Style Guide)
   - Status: Backlog
   - Skonfigurowano Tailwind CSS z custom design tokens zgodnie z wytycznymi z Miro (kolory, typografia, spacing, border radius)

9. 🔴 **ECM-39** - ✅ Phase 1 MVP - Schemat bazy danych
   - Status: Backlog
   - Utworzono pełny schemat Prisma z modelami: User, Property, Image, Lead, Favorite, SavedSearch, Agent, VirtualTour, Document, ValuationRequest

10. 🔴 **ECM-38** - ✅ Phase 1 MVP - Konfiguracja projektu
   - Status: Backlog
   - Zainicjalizowano projekt Next.js 14 z TypeScript, Tailwind CSS, Prisma i wszystkimi zależnościami


## Phase 2 - Todo

1. 🟡 **ECM-33** - 🧪 Phase 2 - Testy
   - Status: Backlog
   - Unit tests (Jest), integration tests, E2E tests (Playwright) dla krytycznych scenariuszy

2. 🟡 **ECM-32** - ⚡ Phase 2 - Optymalizacja wydajności
   - Status: Backlog
   - Redis caching, lazy loading, code splitting, image optimization, CDN, database query optimization

3. 🔴 **ECM-31** - 🔒 Phase 2 - Bezpieczeństwo i GDPR
   - Status: Backlog
   - Cookie consent, polityka prywatności, eksport/usuwanie danych użytkownika, audit logging

4. 🔴 **ECM-30** - ♿ Phase 2 - Accessibility (WCAG 2.1 AA)
   - Status: Backlog
   - Pełna zgodność z WCAG: ARIA labels, keyboard navigation, screen reader support, kontrast kolorów

5. 🟡 **ECM-29** - 📱 Phase 2 - Optymalizacja mobilna
   - Status: Backlog
   - Ulepszenia UX na mobile: swipe w galerii, bottom sheet dla filtrów, touch gestures

6. 🟡 **ECM-28** - 🔍 Phase 2 - Zaawansowane wyszukiwanie
   - Status: Backlog
   - Filtry dodatkowe: balkon, winda, parking, ogród, geolokalizacja 'Near me', sortowanie

7. 🟢 **ECM-27** - 🌐 Phase 2 - Integracja z portalami (Otodom, OLX)
   - Status: Backlog
   - Automatyczna synchronizacja ofert z zewnętrznymi portalami nieruchomości

8. 🟡 **ECM-26** - 📈 Phase 2 - Analytics i statystyki
   - Status: Backlog
   - Dashboard z metrykami: wyświetlenia, leady, konwersje, popularne wyszukiwania, integracja z GA4

9. 🟢 **ECM-25** - ⭐ Phase 2 - Opinie i recenzje klientów
   - Status: Backlog
   - System recenzji dla agentów/agencji, moderacja przez admina, wyświetlanie na stronie głównej

10. 🟢 **ECM-24** - 📰 Phase 2 - Blog/poradnik
   - Status: Backlog
   - Sekcja bloga z artykułami, kategoriami, wyszukiwaniem, powiązanymi artykułami

11. 🟡 **ECM-23** - 📝 Phase 2 - Formularz wyceny nieruchomości
   - Status: Backlog
   - Formularz do bezpłatnej wyceny online, zapisywanie ValuationRequest, przypisywanie do agentów

12. 🔴 **ECM-22** - 📧 Phase 2 - Powiadomienia email
   - Status: Backlog
   - Integracja z SendGrid/Mailchimp, wysyłanie powiadomień o nowych leadach, potwierdzenia formularzy

13. 🔴 **ECM-21** - 📊 Phase 2 - Panel zarządzania leadami
   - Status: Backlog
   - Panel admin do zarządzania leadami: filtrowanie, przypisywanie do agentów, zmiana statusu, eksport do CRM

14. 🟢 **ECM-20** - 💬 Phase 2 - Live chat
   - Status: Backlog
   - Widget live chat z agentami lub supportem, historia wiadomości

15. 🟡 **ECM-19** - 📅 Phase 2 - Rezerwacja wizyt online
   - Status: Backlog
   - System rezerwacji wizyt z agentami, integracja z kalendarzem (Calendly lub własny system)

16. 🟡 **ECM-18** - 👤 Phase 2 - Profile agentów
   - Status: Backlog
   - Strony profilowe agentów z zdjęciem, bio, specjalizacją, portfolio sprzedanych nieruchomości

17. 🟢 **ECM-17** - ⚖️ Phase 2 - Porównywanie ofert
   - Status: Backlog
   - Funkcjonalność porównywania 3+ ofert side-by-side z kluczowymi parametrami

18. 🟡 **ECM-16** - 💰 Phase 2 - Kalkulator kredytu hipotecznego
   - Status: Backlog
   - Kalkulator do obliczania rat kredytu, integracja z ofertami banków (opcjonalnie)

19. 🟡 **ECM-15** - 📄 Phase 2 - Plany mieszkania i dokumenty
   - Status: Backlog
   - Upload i wyświetlanie planów mieszkania, dokumentów PDF (do pobrania), tracking pobrań

20. 🟢 **ECM-14** - 🏠 Phase 2 - Wirtualne wycieczki 360°
   - Status: Backlog
   - Integracja z systemem wirtualnych wycieczek, wyświetlanie na stronie szczegółów oferty

21. 🔴 **ECM-13** - 📸 Phase 2 - Upload i zarządzanie zdjęciami
   - Status: Backlog
   - Integracja z Cloudinary, upload wielu zdjęć, optymalizacja, lightbox gallery, oznaczenie zdjęcia głównego

22. 🔴 **ECM-12** - 🗺️ Phase 2 - Integracja Google Maps
   - Status: Backlog
   - Dodanie interaktywnej mapy z pinami ofert, clustering, wyszukiwanie w promieniu, nearby amenities

23. 🟡 **ECM-11** - 🔔 Phase 2 - Zapisane wyszukiwania i powiadomienia
   - Status: Backlog
   - Zapisywanie kryteriów wyszukiwania i wysyłanie emaili z nowymi ofertami pasującymi do zapisanych wyszukiwań

24. 🟡 **ECM-10** - ⭐ Phase 2 - Ulubione oferty
   - Status: Backlog
   - Funkcjonalność zapisywania ofert do ulubionych dla zalogowanych użytkowników

25. 🔴 **ECM-9** - 🔐 Phase 2 - Ochrona API routes
   - Status: Backlog
   - Dodanie middleware do ochrony API routes - sprawdzanie autoryzacji dla operacji admin/agent

26. 🔴 **ECM-8** - 🔐 Phase 2 - Uwierzytelnianie użytkowników
   - Status: Backlog
   - Implementacja NextAuth.js z obsługą logowania/rejestracji, sesji, ról (USER, AGENT, ADMIN)


## Bugfix

1. 🔴 **ECM-35** - 🐛 Bugfix - Walidacja formularzy
   - Status: Backlog
   - Dodanie walidacji po stronie serwera dla wszystkich formularzy (Zod schemas)

2. 🔴 **ECM-34** - 🐛 Bugfix - Obsługa błędów bazy danych
   - Status: Backlog
   - Dodanie proper error handling gdy baza danych nie jest dostępna, graceful degradation


## Improvement

1. 🟡 **ECM-37** - 🔧 Improvement - Environment variables validation
   - Status: Backlog
   - Dodanie walidacji zmiennych środowiskowych przy starcie aplikacji

2. 🟢 **ECM-36** - 🔧 Improvement - Seed data
   - Status: Backlog
   - Utworzenie skryptu seed do wypełnienia bazy przykładowymi danymi (użytkownicy, oferty, agenci)


