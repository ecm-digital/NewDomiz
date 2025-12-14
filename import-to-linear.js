/**
 * Skrypt do importu zadań do Linear przez API
 * 
 * Wymagania:
 * 1. Zainstaluj: npm install node-fetch
 * 2. Ustaw zmienną środowiskową LINEAR_API_KEY
 * 3. Ustaw LINEAR_TEAM_ID (ID twojego zespołu w Linear)
 * 
 * Użycie:
 * node import-to-linear.js
 */

const fs = require('fs');
const path = require('path');

// Sprawdź czy fetch jest dostępny (Node.js 18+ ma wbudowany)
if (typeof globalThis.fetch === 'undefined') {
  console.error('❌ Błąd: fetch nie jest dostępny. Użyj Node.js 18+ lub zainstaluj node-fetch');
  process.exit(1);
}

const fetch = globalThis.fetch;

// Załaduj .env.local jeśli istnieje
const envLocalPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envLocalPath)) {
  const envContent = fs.readFileSync(envLocalPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const value = match[2].trim().replace(/^["']|["']$/g, '');
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  });
}

// Wczytaj zadania z JSON
const tasksFile = path.join(__dirname, 'linear-tasks.json');
const tasksData = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));

// Konfiguracja Linear API
const LINEAR_API_KEY = process.env.LINEAR_API_KEY;
const LINEAR_TEAM_ID = process.env.LINEAR_TEAM_ID;
const LINEAR_PROJECT_ID = process.env.LINEAR_PROJECT_ID || 'ba8dfc10e7c1'; // Projekt Domiz
const LINEAR_API_URL = 'https://api.linear.app/graphql';

if (!LINEAR_API_KEY || !LINEAR_TEAM_ID) {
  console.error('❌ Błąd: Ustaw zmienne środowiskowe LINEAR_API_KEY i LINEAR_TEAM_ID');
  console.error('\n💡 Uruchom najpierw: node test-linear-connection.js');
  console.error('   Aby sprawdzić konfigurację i przetestować połączenie.');
  process.exit(1);
}

if (LINEAR_PROJECT_ID) {
  console.log(`📁 Projekt: ${LINEAR_PROJECT_ID}`);
}

// GraphQL mutation do tworzenia zadania
const CREATE_ISSUE_MUTATION = `
  mutation CreateIssue($input: IssueCreateInput!) {
    issueCreate(input: $input) {
      success
      issue {
        id
        title
        identifier
      }
    }
  }
`;

// Mapowanie statusów
const statusMap = {
  'Done': 'Done',
  'Todo': 'Todo',
  'In Progress': 'In Progress'
};

// Mapowanie priorytetów
const priorityMap = {
  'High': 1,
  'Medium': 2,
  'Low': 3
};

async function createIssue(task, teamId, projectId) {
  const variables = {
    input: {
      teamId: teamId,
      title: task.title,
      description: task.description || '',
      priority: priorityMap[task.priority] || 2,
      projectId: projectId, // Przypisz do projektu Domiz
      // Możesz dodać więcej pól jak assignee, labels, etc.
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
      console.error(`❌ Błąd przy tworzeniu zadania "${task.title}":`, result.errors);
      return null;
    }

    if (result.data?.issueCreate?.success) {
      const issue = result.data.issueCreate.issue;
      console.log(`✅ Utworzono: ${issue.identifier} - ${issue.title}`);
      return issue;
    }

    return null;
  } catch (error) {
    console.error(`❌ Błąd przy tworzeniu zadania "${task.title}":`, error.message);
    return null;
  }
}

async function importTasks() {
  console.log('🚀 Rozpoczynam import zadań z Fazy 1 do Linear...\n');
  console.log(`📁 Projekt: Domiz (${LINEAR_PROJECT_ID})\n`);

  // Filtruj zadania z Fazy 1 (Phase 1) które są ukończone
  const phase1Tasks = tasksData.tasks.filter(task => 
    task.status === 'Done' && 
    task.labels && 
    task.labels.includes('Phase 1')
  );

  console.log(`📊 Znaleziono ${phase1Tasks.length} ukończonych zadań z Fazy 1\n`);

  // Importuj zadania z Fazy 1
  const tasksToImport = phase1Tasks;

  let successCount = 0;
  let errorCount = 0;

  for (const task of tasksToImport) {
    const issue = await createIssue(task, LINEAR_TEAM_ID, LINEAR_PROJECT_ID);
    if (issue) {
      successCount++;
    } else {
      errorCount++;
    }
    
    // Opóźnienie między requestami aby nie przeciążyć API
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log(`\n✨ Import zakończony!`);
  console.log(`✅ Utworzono: ${successCount} zadań`);
  console.log(`❌ Błędy: ${errorCount} zadań`);
}

// Uruchom import
importTasks().catch(console.error);

