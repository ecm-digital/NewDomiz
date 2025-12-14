# 📋 Zadania z Linear - Projekt Domiz

## ✅ Phase 1 MVP - Ukończone (10 zadań)

### ECM-38 - Konfiguracja projektu
Zainicjalizowano projekt Next.js 14 z TypeScript, Tailwind CSS, Prisma i wszystkimi zależnościami

### ECM-39 - Schemat bazy danych
Utworzono pełny schemat Prisma z modelami: User, Property, Image, Lead, Favorite, SavedSearch, Agent, VirtualTour, Document, ValuationRequest

### ECM-40 - System designu (Style Guide)
Skonfigurowano Tailwind CSS z custom design tokens zgodnie z wytycznymi z Miro (kolory, typografia, spacing, border radius)

### ECM-41 - Komponenty UI
Utworzono komponenty: Button, Input, Card, Header, Footer, PropertyCard

### ECM-42 - Strona główna
Zaimplementowano stronę główną z sekcjami: hero search, wyróżnione oferty, kategorie, statystyki, CTA

### ECM-43 - Lista ofert
Strona /oferty z filtrowaniem po lokalizacji, cenie, powierzchni, liczbie pokoi, typie nieruchomości

### ECM-44 - Szczegóły oferty
Strona /oferty/[id] z galerią zdjęć, parametrami technicznymi, lokalizacją, formularzem kontaktowym

### ECM-45 - API Routes
Utworzono API endpoints: GET/POST /api/properties, GET/PUT/DELETE /api/properties/[id], POST /api/leads

### ECM-46 - Panel administracyjny
Podstawowy panel /admin do zarządzania ofertami (CRUD operacje)

### ECM-47 - Formularze lead generation
Formularz kontaktowy dla ofert (PropertyInquiryForm) z walidacją i obsługą błędów

---

## 🔐 Phase 2 - Uwierzytelnianie i bezpieczeństwo

### ECM-8 - Uwierzytelnianie użytkowników (Priorytet: 🔴)
Implementacja NextAuth.js z obsługą logowania/rejestracji, sesji, ról (USER, AGENT, ADMIN)

### ECM-9 - Ochrona API routes (Priorytet: 🔴)
Dodanie middleware do ochrony API routes - sprawdzanie autoryzacji dla operacji admin/agent

### ECM-30 - Accessibility (WCAG 2.1 AA) (Priorytet: 🔴)
Pełna zgodność z WCAG: ARIA labels, keyboard navigation, screen reader support, kontrast kolorów

### ECM-31 - Bezpieczeństwo i GDPR (Priorytet: 🔴)
Cookie consent, polityka prywatności, eksport/usuwanie danych użytkownika, audit logging

---

## 🗺️ Phase 2 - Integracje i mapy

### ECM-12 - Integracja Google Maps (Priorytet: 🔴)
Dodanie interaktywnej mapy z pinami ofert, clustering, wyszukiwanie w promieniu, nearby amenities

### ECM-13 - Upload i zarządzanie zdjęciami (Priorytet: 🔴)
Integracja z Cloudinary, upload wielu zdjęć, optymalizacja, lightbox gallery, oznaczenie zdjęcia głównego

---

## 📊 Phase 2 - Zarządzanie i analityka

### ECM-21 - Panel zarządzania leadami (Priorytet: 🔴)
Panel admin do zarządzania leadami: filtrowanie, przypisywanie do agentów, zmiana statusu, eksport do CRM

### ECM-22 - Powiadomienia email (Priorytet: 🔴)
Integracja z SendGrid/Mailchimp, wysyłanie powiadomień o nowych leadach, potwierdzenia formularzy

### ECM-26 - Analytics i statystyki (Priorytet: 🟡)
Dashboard z metrykami: wyświetlenia, leady, konwersje, popularne wyszukiwania, integracja z GA4

---

## ⭐ Phase 2 - Funkcje użytkownika

### ECM-10 - Ulubione oferty (Priorytet: 🟡)
Funkcjonalność zapisywania ofert do ulubionych dla zalogowanych użytkowników

### ECM-11 - Zapisane wyszukiwania i powiadomienia (Priorytet: 🟡)
Zapisywanie kryteriów wyszukiwania i wysyłanie emaili z nowymi ofertami pasującymi do zapisanych wyszukiwań

### ECM-17 - Porównywanie ofert (Priorytet: 🟢)
Funkcjonalność porównywania 3+ ofert side-by-side z kluczowymi parametrami

---

## 🏠 Phase 2 - Media i dokumenty

### ECM-14 - Wirtualne wycieczki 360° (Priorytet: 🟢)
Integracja z systemem wirtualnych wycieczek, wyświetlanie na stronie szczegółów oferty

### ECM-15 - Plany mieszkania i dokumenty (Priorytet: 🟡)
Upload i wyświetlanie planów mieszkania, dokumentów PDF (do pobrania), tracking pobrań

---

## 👤 Phase 2 - Profile i komunikacja

### ECM-18 - Profile agentów (Priorytet: 🟡)
Strony profilowe agentów z zdjęciem, bio, specjalizacją, portfolio sprzedanych nieruchomości

### ECM-19 - Rezerwacja wizyt online (Priorytet: 🟡)
System rezerwacji wizyt z agentami, integracja z kalendarzem (Calendly lub własny system)

### ECM-20 - Live chat (Priorytet: 🟢)
Widget live chat z agentami lub supportem, historia wiadomości

---

## 💰 Phase 2 - Narzędzia

### ECM-16 - Kalkulator kredytu hipotecznego (Priorytet: 🟡)
Kalkulator do obliczania rat kredytu, integracja z ofertami banków (opcjonalnie)

### ECM-23 - Formularz wyceny nieruchomości (Priorytet: 🟡)
Formularz do bezpłatnej wyceny online, zapisywanie ValuationRequest, przypisywanie do agentów

---

## 🔍 Phase 2 - Wyszukiwanie i optymalizacja

### ECM-28 - Zaawansowane wyszukiwanie (Priorytet: 🟡)
Filtry dodatkowe: balkon, winda, parking, ogród, geolokalizacja 'Near me', sortowanie

### ECM-29 - Optymalizacja mobilna (Priorytet: 🟡)
Ulepszenia UX na mobile: swipe w galerii, bottom sheet dla filtrów, touch gestures

### ECM-32 - Optymalizacja wydajności (Priorytet: 🟡)
Redis caching, lazy loading, code splitting, image optimization, CDN, database query optimization

---

## 📰 Phase 2 - Content i marketing

### ECM-24 - Blog/poradnik (Priorytet: 🟢)
Sekcja bloga z artykułami, kategoriami, wyszukiwaniem, powiązanymi artykułami

### ECM-25 - Opinie i recenzje klientów (Priorytet: 🟢)
System recenzji dla agentów/agencji, moderacja przez admina, wyświetlanie na stronie głównej

---

## 🌐 Phase 2 - Integracje zewnętrzne

### ECM-27 - Integracja z portalami (Otodom, OLX) (Priorytet: 🟢)
Automatyczna synchronizacja ofert z zewnętrznymi portalami nieruchomości

---

## 🧪 Phase 2 - Testy i jakość

### ECM-33 - Testy (Priorytet: 🟡)
Unit tests (Jest), integration tests, E2E tests (Playwright) dla krytycznych scenariuszy

---

## 🐛 Bugfix

### ECM-34 - Obsługa błędów bazy danych (Priorytet: 🔴)
Dodanie proper error handling gdy baza danych nie jest dostępna, graceful degradation

### ECM-35 - Walidacja formularzy (Priorytet: 🔴)
Dodanie walidacji po stronie serwera dla wszystkich formularzy (Zod schemas)

---

## 🔧 Improvement

### ECM-36 - Seed data (Priorytet: 🟢)
Utworzenie skryptu seed do wypełnienia bazy przykładowymi danymi (użytkownicy, oferty, agenci)

### ECM-37 - Environment variables validation (Priorytet: 🟡)
Dodanie walidacji zmiennych środowiskowych przy starcie aplikacji

---

## 📊 Statystyki

- **Phase 1 (Ukończone):** 10 zadań ✅
- **Phase 2 (Do zrobienia):** 26 zadań
- **Bugfix:** 2 zadania
- **Improvement:** 2 zadania
- **Razem:** 40 zadań

### Priorytety:
- 🔴 Wysoki: 12 zadań
- 🟡 Średni: 18 zadań
- 🟢 Niski: 10 zadań

