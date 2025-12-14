# New Domiz - Lista zadań do Linear

## Phase 1 MVP - Ukończone ✅

### Setup i konfiguracja
- ✅ Konfiguracja projektu Next.js 14 z TypeScript, Tailwind CSS, Prisma
- ✅ Schemat bazy danych Prisma (wszystkie modele)
- ✅ System designu zgodny z wytycznymi z Miro
- ✅ Komponenty UI (Button, Input, Card, Header, Footer, PropertyCard)

### Frontend
- ✅ Strona główna z wszystkimi sekcjami
- ✅ Lista ofert z filtrowaniem
- ✅ Szczegóły oferty z galerią i formularzem
- ✅ Panel administracyjny (podstawowy)

### Backend
- ✅ API routes dla properties (GET, POST, PUT, DELETE)
- ✅ API routes dla leads (POST)
- ✅ Formularze lead generation

---

## Phase 2 - Do zrobienia

### Priorytet Wysoki 🔴

1. **Uwierzytelnianie użytkowników**
   - Implementacja NextAuth.js
   - Logowanie/rejestracja
   - Sesje i role (USER, AGENT, ADMIN)
   - Ochrona API routes

2. **Integracja Google Maps**
   - Interaktywna mapa z pinami
   - Clustering ofert
   - Wyszukiwanie w promieniu
   - Nearby amenities

3. **Upload i zarządzanie zdjęciami**
   - Integracja z Cloudinary
   - Upload wielu zdjęć
   - Optymalizacja obrazów
   - Lightbox gallery

4. **Panel zarządzania leadami**
   - Filtrowanie i sortowanie
   - Przypisywanie do agentów
   - Zmiana statusu
   - Eksport do CRM

5. **Powiadomienia email**
   - Integracja z SendGrid/Mailchimp
   - Powiadomienia o nowych leadach
   - Potwierdzenia formularzy

6. **Accessibility (WCAG 2.1 AA)**
   - ARIA labels
   - Keyboard navigation
   - Screen reader support
   - Kontrast kolorów

7. **Bezpieczeństwo i GDPR**
   - Cookie consent
   - Polityka prywatności
   - Eksport/usuwanie danych
   - Audit logging

### Priorytet Średni 🟡

8. **Ulubione oferty**
   - Zapisywanie dla zalogowanych użytkowników
   - Lista ulubionych w profilu

9. **Zapisane wyszukiwania i powiadomienia**
   - Zapisywanie kryteriów wyszukiwania
   - Email alerts dla nowych ofert

10. **Plany mieszkania i dokumenty**
    - Upload planów
    - Dokumenty PDF do pobrania
    - Tracking pobrań

11. **Kalkulator kredytu hipotecznego**
    - Obliczanie rat
    - Integracja z ofertami banków (opcjonalnie)

12. **Profile agentów**
    - Strony profilowe
    - Portfolio sprzedanych nieruchomości

13. **Rezerwacja wizyt online**
    - System rezerwacji
    - Integracja z kalendarzem

14. **Formularz wyceny nieruchomości**
    - Formularz wyceny
    - Zapisywanie ValuationRequest

15. **Analytics i statystyki**
    - Dashboard z metrykami
    - Integracja z GA4

16. **Zaawansowane wyszukiwanie**
    - Dodatkowe filtry (balkon, winda, parking)
    - Geolokalizacja "Near me"
    - Sortowanie

17. **Optymalizacja mobilna**
    - Swipe w galerii
    - Bottom sheet dla filtrów
    - Touch gestures

18. **Optymalizacja wydajności**
    - Redis caching
    - Lazy loading
    - Code splitting
    - Image optimization

19. **Testy**
    - Unit tests (Jest)
    - Integration tests
    - E2E tests (Playwright)

### Priorytet Niski 🟢

20. **Wirtualne wycieczki 360°**
    - Integracja z systemem wirtualnych wycieczek

21. **Porównywanie ofert**
    - Side-by-side comparison
    - 3+ oferty jednocześnie

22. **Live chat**
    - Widget live chat
    - Historia wiadomości

23. **Blog/poradnik**
    - Sekcja bloga
    - Kategorie i wyszukiwanie

24. **Opinie i recenzje**
    - System recenzji
    - Moderacja przez admina

25. **Integracja z portalami (Otodom, OLX)**
    - Automatyczna synchronizacja

---

## Bugfixy i ulepszenia

### Priorytet Wysoki 🔴

- **Obsługa błędów bazy danych**
  - Graceful degradation gdy DB nie jest dostępna

- **Walidacja formularzy**
  - Server-side validation (Zod schemas)

### Priorytet Średni 🟡

- **Environment variables validation**
  - Walidacja przy starcie aplikacji

### Priorytet Niski 🟢

- **Seed data**
  - Skrypt do wypełnienia bazy przykładowymi danymi

---

## Format importu do Linear

Zadania są dostępne w pliku `linear-tasks.json` w formacie JSON, który można zaimportować do Linear.

### Jak zaimportować do Linear:

1. **Przez Linear API** (jeśli masz dostęp):
   - Użyj skryptu do importu przez API Linear

2. **Ręcznie**:
   - Skopiuj zadania z pliku `linear-tasks.json`
   - Utwórz nowe zadania w Linear
   - Użyj etykiet i priorytetów zgodnie z opisem

3. **Przez CSV** (jeśli Linear to obsługuje):
   - Możesz przekonwertować JSON na CSV

### Etykiety sugerowane w Linear:
- `Phase 1`, `Phase 2`
- `MVP`
- `Setup`, `Frontend`, `Backend`, `API`
- `Authentication`, `Security`
- `Maps`, `Media`, `Forms`
- `Admin`, `User Features`
- `Bugfix`, `Improvement`
- `High Priority`, `Medium Priority`, `Low Priority`

