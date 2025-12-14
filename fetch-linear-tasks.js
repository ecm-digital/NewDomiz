/**
 * Skrypt do pobierania zadań z Linear API
 */

const fs = require('fs');
const path = require('path');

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

const LINEAR_API_KEY = process.env.LINEAR_API_KEY;
const LINEAR_PROJECT_ID = process.env.LINEAR_PROJECT_ID || '36af1807-cc52-499a-b42d-cf8595631fd4';
const LINEAR_API_URL = 'https://api.linear.app/graphql';

if (!LINEAR_API_KEY) {
  console.error('❌ Błąd: Ustaw zmienną środowiskową LINEAR_API_KEY');
  process.exit(1);
}

// GraphQL query do pobrania zadań z projektu
const GET_PROJECT_ISSUES_QUERY = `
  query GetProjectIssues($projectId: String!) {
    project(id: $projectId) {
      id
      name
      issues {
        nodes {
          id
          identifier
          title
          description
          priority
          state {
            name
            type
          }
          assignee {
            name
            email
          }
          labels {
            nodes {
              name
            }
          }
          createdAt
          updatedAt
        }
      }
    }
  }
`;

async function fetchLinearTasks() {
  try {
    const response = await fetch(LINEAR_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': LINEAR_API_KEY,
      },
      body: JSON.stringify({
        query: GET_PROJECT_ISSUES_QUERY,
        variables: {
          projectId: LINEAR_PROJECT_ID
        }
      })
    });

    const result = await response.json();
    
    if (result.errors) {
      console.error('❌ Błąd:', result.errors);
      return null;
    }

    return result.data?.project;
  } catch (error) {
    console.error('❌ Błąd przy pobieraniu zadań:', error.message);
    return null;
  }
}

async function main() {
  console.log('📥 Pobieranie zadań z Linear...\n');
  
  const project = await fetchLinearTasks();
  
  if (!project) {
    console.error('❌ Nie udało się pobrać zadań');
    process.exit(1);
  }

  console.log(`📁 Projekt: ${project.name}`);
  console.log(`📊 Liczba zadań: ${project.issues.nodes.length}\n`);

  // Zapisz do pliku JSON
  const outputFile = path.join(__dirname, 'linear-tasks-export.json');
  fs.writeFileSync(outputFile, JSON.stringify(project, null, 2));
  console.log(`✅ Zadania zapisane do: ${outputFile}\n`);

  // Wyświetl listę zadań
  console.log('📋 Lista zadań:\n');
  project.issues.nodes.forEach((issue, index) => {
    const priority = issue.priority ? `[Priorytet: ${issue.priority}]` : '';
    const state = issue.state?.name || 'Unknown';
    const labels = issue.labels?.nodes?.map(l => l.name).join(', ') || '';
    
    console.log(`${index + 1}. ${issue.identifier} - ${issue.title}`);
    console.log(`   Status: ${state} ${priority}`);
    if (labels) console.log(`   Etykiety: ${labels}`);
    if (issue.description) {
      const desc = issue.description.substring(0, 100);
      console.log(`   Opis: ${desc}${issue.description.length > 100 ? '...' : ''}`);
    }
    console.log('');
  });

  return project;
}

main().catch(console.error);

