/**
 * Skrypt testowy do sprawdzenia połączenia z Linear API
 */

const fs = require('fs');
const path = require('path');

// Sprawdź czy node-fetch jest dostępny
let fetch;
try {
  // Node.js 18+ ma wbudowany fetch
  if (typeof globalThis.fetch !== 'undefined') {
    fetch = globalThis.fetch;
    console.log('✅ Używam wbudowanego fetch (Node.js 18+)');
  } else {
    // Fallback do node-fetch
    fetch = require('node-fetch');
    console.log('✅ Używam node-fetch');
  }
} catch (error) {
  console.error('❌ Błąd: fetch nie jest dostępny. Zainstaluj: npm install node-fetch');
  process.exit(1);
}

// Sprawdź zmienne środowiskowe
const LINEAR_API_KEY = process.env.LINEAR_API_KEY;
const LINEAR_TEAM_ID = process.env.LINEAR_TEAM_ID;
const LINEAR_API_URL = 'https://api.linear.app/graphql';

console.log('\n🔍 Sprawdzam konfigurację Linear...\n');

if (!LINEAR_API_KEY) {
  console.log('⚠️  LINEAR_API_KEY nie jest ustawiony');
  console.log('   Aby ustawić: export LINEAR_API_KEY="twój-klucz-api"');
} else {
  console.log('✅ LINEAR_API_KEY jest ustawiony');
  console.log(`   Klucz: ${LINEAR_API_KEY.substring(0, 10)}...`);
}

if (!LINEAR_TEAM_ID) {
  console.log('⚠️  LINEAR_TEAM_ID nie jest ustawiony');
  console.log('   Aby ustawić: export LINEAR_TEAM_ID="twój-team-id"');
} else {
  console.log('✅ LINEAR_TEAM_ID jest ustawiony');
  console.log(`   Team ID: ${LINEAR_TEAM_ID}`);
}

if (!LINEAR_API_KEY || !LINEAR_TEAM_ID) {
  console.log('\n📝 Instrukcja jak uzyskać klucze:');
  console.log('   1. Zaloguj się do Linear: https://linear.app');
  console.log('   2. Przejdź do Settings > API');
  console.log('   3. Wygeneruj nowy Personal API Key');
  console.log('   4. Skopiuj klucz i ustaw: export LINEAR_API_KEY="twój-klucz"');
  console.log('   5. Aby znaleźć Team ID:');
  console.log('      - Otwórz Linear w przeglądarce');
  console.log('      - Otwórz DevTools (F12)');
  console.log('      - W Network znajdź request do GraphQL');
  console.log('      - Team ID będzie w zmiennych zapytania');
  console.log('   6. Ustaw: export LINEAR_TEAM_ID="twój-team-id"');
  console.log('\n💡 Alternatywnie możesz dodać klucze do pliku .env.local');
  process.exit(0);
}

// Test połączenia z Linear API
async function testConnection() {
  console.log('\n🧪 Testuję połączenie z Linear API...\n');

  // Query do pobrania informacji o użytkowniku (test autentykacji)
  const TEST_QUERY = `
    query {
      viewer {
        id
        name
        email
      }
    }
  `;

  try {
    const response = await fetch(LINEAR_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': LINEAR_API_KEY,
      },
      body: JSON.stringify({
        query: TEST_QUERY
      })
    });

    const result = await response.json();

    if (result.errors) {
      console.error('❌ Błąd autentykacji:');
      result.errors.forEach(error => {
        console.error(`   ${error.message}`);
      });
      return false;
    }

    if (result.data?.viewer) {
      console.log('✅ Połączenie z Linear API działa!');
      console.log(`   Użytkownik: ${result.data.viewer.name} (${result.data.viewer.email})`);
      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Błąd połączenia z Linear API:');
    console.error(`   ${error.message}`);
    return false;
  }
}

// Test pobrania listy zespołów
async function testTeams() {
  console.log('\n🧪 Testuję pobranie listy zespołów...\n');

  const TEAMS_QUERY = `
    query {
      teams {
        nodes {
          id
          name
          key
        }
      }
    }
  `;

  try {
    const response = await fetch(LINEAR_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': LINEAR_API_KEY,
      },
      body: JSON.stringify({
        query: TEAMS_QUERY
      })
    });

    const result = await response.json();

    if (result.errors) {
      console.error('❌ Błąd pobierania zespołów:');
      result.errors.forEach(error => {
        console.error(`   ${error.message}`);
      });
      return false;
    }

    if (result.data?.teams?.nodes) {
      const teams = result.data.teams.nodes;
      console.log(`✅ Znaleziono ${teams.length} zespół(ów):`);
      teams.forEach(team => {
        const isSelected = team.id === LINEAR_TEAM_ID ? ' ← wybrany' : '';
        console.log(`   - ${team.name} (${team.key}) - ID: ${team.id}${isSelected}`);
      });

      // Sprawdź czy wybrany team ID istnieje
      const selectedTeam = teams.find(t => t.id === LINEAR_TEAM_ID);
      if (!selectedTeam) {
        console.log(`\n⚠️  LINEAR_TEAM_ID (${LINEAR_TEAM_ID}) nie pasuje do żadnego zespołu!`);
        console.log('   Użyj jednego z ID powyżej.');
        return false;
      }

      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Błąd pobierania zespołów:');
    console.error(`   ${error.message}`);
    return false;
  }
}

// Test tworzenia zadania testowego
async function testCreateIssue() {
  console.log('\n🧪 Testuję tworzenie zadania testowego...\n');

  const CREATE_ISSUE_MUTATION = `
    mutation CreateIssue($input: IssueCreateInput!) {
      issueCreate(input: $input) {
        success
        issue {
          id
          identifier
          title
        }
      }
    }
  `;

  const variables = {
    input: {
      teamId: LINEAR_TEAM_ID,
      title: '🧪 Test zadania z New Domiz',
      description: 'To jest zadanie testowe utworzone przez skrypt integracji. Możesz je usunąć.',
      priority: 2, // Medium
    }
  };

  try {
    const response = await fetch(LINEAR_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': LINEAR_API_KEY,
      },
      body: JSON.stringify({
        query: CREATE_ISSUE_MUTATION,
        variables: variables
      })
    });

    const result = await response.json();

    if (result.errors) {
      console.error('❌ Błąd tworzenia zadania:');
      result.errors.forEach(error => {
        console.error(`   ${error.message}`);
      });
      return false;
    }

    if (result.data?.issueCreate?.success) {
      const issue = result.data.issueCreate.issue;
      console.log('✅ Zadanie testowe utworzone pomyślnie!');
      console.log(`   ID: ${issue.identifier}`);
      console.log(`   Tytuł: ${issue.title}`);
      console.log(`   Link: https://linear.app/issue/${issue.identifier}`);
      console.log('\n💡 Możesz teraz usunąć to zadanie testowe w Linear.');
      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Błąd tworzenia zadania:');
    console.error(`   ${error.message}`);
    return false;
  }
}

// Uruchom wszystkie testy
async function runTests() {
  const connectionOk = await testConnection();
  if (!connectionOk) {
    console.log('\n❌ Test połączenia nie powiódł się. Sprawdź klucz API.');
    process.exit(1);
  }

  const teamsOk = await testTeams();
  if (!teamsOk) {
    console.log('\n❌ Test zespołów nie powiódł się. Sprawdź LINEAR_TEAM_ID.');
    process.exit(1);
  }

  const createOk = await testCreateIssue();
  if (!createOk) {
    console.log('\n❌ Test tworzenia zadania nie powiódł się.');
    process.exit(1);
  }

  console.log('\n✨ Wszystkie testy przeszły pomyślnie!');
  console.log('✅ Integracja z Linear działa poprawnie.');
  console.log('\n🚀 Możesz teraz uruchomić: node import-to-linear.js');
}

runTests().catch(console.error);

