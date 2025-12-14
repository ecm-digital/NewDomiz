# Instrukcja importu zadań do Linear

## Opcja 1: Import przez Linear API (Automatyczny)

### Wymagania:
1. Klucz API Linear (możesz wygenerować w Settings > API)
2. ID zespołu (Team ID) w Linear
3. Node.js zainstalowany

### Kroki:

1. **Zainstaluj zależności:**
```bash
npm install node-fetch
```

2. **Ustaw zmienne środowiskowe:**
```bash
export LINEAR_API_KEY="your-linear-api-key"
export LINEAR_TEAM_ID="your-team-id"
```

3. **Uruchom skrypt:**
```bash
node import-to-linear.js
```

Skrypt automatycznie utworzy wszystkie zadania z pliku `linear-tasks.json` w Twoim zespole Linear.

---

## Opcja 2: Import ręczny (Rekomendowane dla małej liczby zadań)

### Kroki:

1. Otwórz plik `linear-tasks.md` lub `linear-tasks.json`
2. Dla każdego zadania z statusem "Todo":
   - Kliknij "New Issue" w Linear
   - Skopiuj tytuł zadania
   - Skopiuj opis
   - Ustaw priorytet (High/Medium/Low)
   - Dodaj etykiety zgodnie z listą w pliku

### Sugerowane etykiety w Linear:
- `Phase 1`, `Phase 2`
- `MVP`
- `Setup`, `Frontend`, `Backend`, `API`
- `Authentication`, `Security`
- `Maps`, `Media`, `Forms`
- `Admin`, `User Features`
- `Bugfix`, `Improvement`

---

## Opcja 3: Import przez CSV (jeśli Linear to obsługuje)

Możesz przekonwertować `linear-tasks.json` na CSV i zaimportować przez interfejs Linear.

### Format CSV:
```csv
Title,Description,Priority,Status,Labels
"Uwierzytelnianie użytkowników","Implementacja NextAuth.js...",High,Todo,"Phase 2,Authentication"
```

---

## Struktura zadań

### Phase 1 MVP - Ukończone ✅
Wszystkie zadania z statusem "Done" są już zaimplementowane i można je oznaczyć jako ukończone w Linear.

### Phase 2 - Do zrobienia
Zadania z statusem "Todo" są gotowe do zaimportowania i realizacji.

### Priorytety:
- **High** 🔴 - Krytyczne funkcjonalności
- **Medium** 🟡 - Ważne, ale nie krytyczne
- **Low** 🟢 - Nice to have

---

## Uwagi

- Zadania są pogrupowane tematycznie
- Każde zadanie ma opis z wymaganiami
- Sugerowane etykiety pomagają w organizacji
- Priorytety pomagają w planowaniu sprintów

Po zaimportowaniu możesz:
- Przypisać zadania do członków zespołu
- Utworzyć milestone'y dla Phase 1 i Phase 2
- Dodać szacunki czasowe
- Utworzyć zależności między zadaniami

