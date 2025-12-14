/**
 * Skrypt do dodawania zadań z Linear do tablicy Miro
 */

const fs = require('fs');
const path = require('path');

// Wczytaj zadania z Linear
const tasksFile = path.join(__dirname, 'linear-tasks-export.json');
const tasksData = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));

// Board ID z Miro (z URL: https://miro.com/app/board/uXjVGb-7mbo=/)
const MIRO_BOARD_ID = 'uXjVGb-7mbo=';

console.log('📋 Przygotowanie zadań do dodania do Miro...\n');
console.log(`📁 Projekt: ${tasksData.name}`);
console.log(`📊 Liczba zadań: ${tasksData.issues.nodes.length}\n`);

// Grupuj zadania według statusu i priorytetu
const groupedTasks = {
  'Phase 1 - Done': [],
  'Phase 2 - Todo': [],
  'Bugfix': [],
  'Improvement': []
};

tasksData.issues.nodes.forEach(issue => {
  const title = issue.title;
  let category = 'Phase 2 - Todo';
  
  if (title.includes('Phase 1')) {
    category = 'Phase 1 - Done';
  } else if (title.includes('Bugfix')) {
    category = 'Bugfix';
  } else if (title.includes('Improvement')) {
    category = 'Improvement';
  }
  
  groupedTasks[category].push(issue);
});

// Wyświetl podsumowanie
Object.keys(groupedTasks).forEach(category => {
  console.log(`${category}: ${groupedTasks[category].length} zadań`);
});

console.log('\n📝 Format zadań dla Miro:\n');

// Przygotuj tekst do skopiowania do Miro
let miroText = '# Zadania z Linear - Projekt Domiz\n\n';

Object.keys(groupedTasks).forEach(category => {
  if (groupedTasks[category].length > 0) {
    miroText += `## ${category}\n\n`;
    
    groupedTasks[category].forEach((issue, index) => {
      const priority = issue.priority === 1 ? '🔴' : issue.priority === 2 ? '🟡' : '🟢';
      const status = issue.state?.name || 'Unknown';
      
      miroText += `${index + 1}. ${priority} **${issue.identifier}** - ${issue.title}\n`;
      miroText += `   - Status: ${status}\n`;
      if (issue.description) {
        const desc = issue.description.substring(0, 150);
        miroText += `   - ${desc}${issue.description.length > 150 ? '...' : ''}\n`;
      }
      miroText += '\n';
    });
    
    miroText += '\n';
  }
});

// Zapisz do pliku
const outputFile = path.join(__dirname, 'miro-tasks-export.md');
fs.writeFileSync(outputFile, miroText);
console.log(`✅ Tekst zapisany do: ${outputFile}\n`);
console.log('📋 Możesz teraz skopiować zawartość i dodać do Miro jako tekst lub użyć API Miro.\n');

// Wyświetl pierwsze 20 linii
console.log('--- Przykładowa zawartość (pierwsze 20 linii) ---\n');
console.log(miroText.split('\n').slice(0, 20).join('\n'));
console.log('...\n');

