# Krok po kroku - Tworzenie API Key w Linear

## Krok 1: Przejdź do Security & Access Settings

Na ekranie który widzisz:
1. Kliknij na link **"security & access settings"** (jest w sekcji "Member API keys")
2. Lub przejdź bezpośrednio: https://linear.app/settings/security

## Krok 2: Utwórz Personal API Key

1. W sekcji **"Personal API keys"** kliknij **"+ New API key"**
2. Nadaj nazwę kluczowi (np. "New Domiz Integration")
3. Kliknij **"Create API key"**
4. **WAŻNE:** Skopiuj klucz natychmiast - zobaczysz go tylko raz!
   - Klucz zaczyna się od `lin_api_`
   - Wygląda mniej więcej tak: `lin_api_xxxxxxxxxxxxxxxxxxxxx`

## Krok 3: Znajdź Team ID

### Metoda 1: Przez skrypt testowy (NAJŁATWIEJSZE)
```bash
# Ustaw tylko klucz API (Team ID znajdziemy automatycznie)
export LINEAR_API_KEY="lin_api_twój-klucz-tutaj"

# Uruchom test - pokaże listę zespołów z ID
node test-linear-connection.js
```

### Metoda 2: Przez URL Linear
- Otwórz dowolny projekt/zadanie w Linear
- Spójrz na URL - często zawiera Team ID
- Format: `linear.app/team/[TEAM-ID]/...`

### Metoda 3: Przez DevTools
1. Otwórz Linear w przeglądarce
2. F12 → Network
3. Filtruj: `graphql`
4. Otwórz dowolny request
5. W Payload znajdź `teamId`

## Krok 4: Ustaw zmienne i przetestuj

```bash
# Ustaw oba klucze
export LINEAR_API_KEY="lin_api_twój-klucz-tutaj"
export LINEAR_TEAM_ID="twój-team-id-tutaj"

# Przetestuj połączenie
node test-linear-connection.js
```

Jeśli wszystko działa, zobaczysz:
- ✅ Połączenie z Linear API działa!
- ✅ Lista zespołów
- ✅ Zadanie testowe utworzone

## Krok 5: Zaimportuj zadania

```bash
node import-to-linear.js
```

---

## ⚠️ Ważne uwagi

1. **Klucz API jest tajny** - nie udostępniaj go publicznie
2. **Klucz widzisz tylko raz** - zapisz go bezpiecznie
3. **Możesz utworzyć wiele kluczy** - każdy dla innego projektu
4. **Możesz usunąć klucz** - jeśli już go nie potrzebujesz

## 🔒 Bezpieczeństwo

- Nie commituj kluczy do Git
- Używaj zmiennych środowiskowych
- Możesz dodać do `.env.local` (jest w .gitignore)

