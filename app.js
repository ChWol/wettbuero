// State Management mit neuen Keys für absoluten Clean Slate
const STORAGE_KEY_MATCH = 'wettburo_v5_match';
const STORAGE_KEY_PREDS = 'wettburo_v5_preds';

let activeMatch = null;
let predictions = [];
let OFFICIAL_MATCHES = [];
let pollingInterval = null;

// Übersetzungs-Map von der englischen API ins Deutsche
const EN_TO_DE = {
  "Algeria": "Algerien",
  "Argentina": "Argentinien",
  "Australia": "Australien",
  "Austria": "Österreich",
  "Belgium": "Belgien",
  "Bosnia & Herzegovina": "Bosnien",
  "Brazil": "Brasilien",
  "Canada": "Kanada",
  "Cape Verde": "Kap Verde",
  "Colombia": "Kolumbien",
  "Croatia": "Kroatien",
  "Curaçao": "Curacao",
  "Czech Republic": "Tschechien",
  "DR Congo": "DR Kongo",
  "Ecuador": "Ecuador",
  "Egypt": "Ägypten",
  "England": "England",
  "France": "Frankreich",
  "Germany": "Deutschland",
  "Ghana": "Ghana",
  "Haiti": "Haiti",
  "Iran": "Iran",
  "Iraq": "Irak",
  "Ivory Coast": "Elfenbeinküste",
  "Japan": "Japan",
  "Jordan": "Jordanien",
  "Mexico": "Mexiko",
  "Morocco": "Marokko",
  "Netherlands": "Niederlande",
  "New Zealand": "Neuseeland",
  "Norway": "Norwegen",
  "Panama": "Panama",
  "Paraguay": "Paraguay",
  "Portugal": "Portugal",
  "Qatar": "Katar",
  "Saudi Arabia": "Saudi-Arabien",
  "Scotland": "Schottland",
  "Senegal": "Senegal",
  "South Africa": "Südafrika",
  "South Korea": "Südkorea",
  "Spain": "Spanien",
  "Sweden": "Schweden",
  "Switzerland": "Schweiz",
  "Tunisia": "Tunesien",
  "Turkey": "Türkei",
  "USA": "USA",
  "Uruguay": "Uruguay",
  "Uzbekistan": "Usbekistan"
};

const COUNTRY_DATA = {
  "Tschechien": { iso: "cz", color: "17, 69, 126" },
  "Mexiko": { iso: "mx", color: "0, 104, 71" },
  "Südkorea": { iso: "kr", color: "230, 0, 43" },
  "Südafrika": { iso: "za", color: "0, 122, 77" },
  "Bosnien": { iso: "ba", color: "14, 31, 112" },
  "Kanada": { iso: "ca", color: "255, 0, 0" },
  "Katar": { iso: "qa", color: "113, 20, 35" },
  "Brasilien": { iso: "br", color: "0, 155, 58" },
  "Haiti": { iso: "ht", color: "0, 32, 159" },
  "Marokko": { iso: "ma", color: "193, 39, 45" },
  "Australien": { iso: "au", color: "0, 38, 100" },
  "Paraguay": { iso: "py", color: "213, 43, 30" },
  "Türkei": { iso: "tr", color: "227, 10, 23" },
  "Curacao": { iso: "cw", color: "0, 43, 127" },
  "Ecuador": { iso: "ec", color: "255, 209, 0" },
  "Deutschland": { iso: "de", color: "220, 220, 220" },
  "Japan": { iso: "jp", color: "0, 5, 85" },
  "Niederlande": { iso: "nl", color: "255, 79, 0" },
  "Schweden": { iso: "se", color: "254, 203, 0" },
  "Belgien": { iso: "be", color: "227, 38, 54" },
  "Ägypten": { iso: "eg", color: "206, 17, 38" },
  "Iran": { iso: "ir", color: "35, 159, 64" },
  "Kap Verde": { iso: "cv", color: "0, 56, 147" },
  "Saudi-Arabien": { iso: "sa", color: "0, 106, 78" },
  "Spanien": { iso: "es", color: "173, 21, 25" },
  "Polen": { iso: "pl", color: "220, 20, 60" },
  "USA": { iso: "us", color: "10, 49, 97" },
  "England": { iso: "gb-eng", color: "206, 17, 36" },
  "Frankreich": { iso: "fr", color: "0, 35, 149" },
  "Argentinien": { iso: "ar", color: "117, 170, 219" },
  "Portugal": { iso: "pt", color: "255, 0, 0" },
  "Italien": { iso: "it", color: "0, 102, 178" },
  "Schweiz": { iso: "ch", color: "255, 0, 0" },
  "Kroatien": { iso: "hr", color: "255, 0, 0" },
  "Uruguay": { iso: "uy", color: "0, 56, 168" },
  "Senegal": { iso: "sn", color: "0, 133, 63" },
  "Kamerun": { iso: "cm", color: "0, 122, 94" },
  "Ghana": { iso: "gh", color: "206, 17, 38" },
  "Serbien": { iso: "rs", color: "198, 54, 60" },
  "Dänemark": { iso: "dk", color: "200, 16, 46" },
  "Wales": { iso: "gb-wls", color: "211, 7, 49" },
  "Tunesien": { iso: "tn", color: "230, 0, 43" },
  "Costa Rica": { iso: "cr", color: "206, 17, 38" },
  "Kolumbien": { iso: "co", color: "252, 209, 22" },
  "Peru": { iso: "pe", color: "217, 16, 35" },
  "Chile": { iso: "cl", color: "213, 43, 30" },
  "Algerien": { iso: "dz", color: "0, 102, 51" },
  "Österreich": { iso: "at", color: "237, 41, 57" },
  "DR Kongo": { iso: "cd", color: "0, 127, 255" },
  "Irak": { iso: "iq", color: "206, 17, 38" },
  "Elfenbeinküste": { iso: "ci", color: "255, 130, 0" },
  "Jordanien": { iso: "jo", color: "206, 17, 38" },
  "Neuseeland": { iso: "nz", color: "0, 0, 0" },
  "Norwegen": { iso: "no", color: "186, 12, 47" },
  "Panama": { iso: "pa", color: "206, 17, 38" },
  "Schottland": { iso: "gb-sct", color: "0, 101, 189" },
  "Usbekistan": { iso: "uz", color: "0, 153, 181" }
};

function getTeamTheme(teamName) {
  const data = COUNTRY_DATA[teamName];
  if (data) {
    return {
      rgb: data.color,
      url: `https://flagcdn.com/w160/${data.iso}.png`
    };
  }
  // Fallback (z.B. für "Winner Match 80")
  return {
    rgb: "50, 50, 50",
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><circle cx='30' cy='30' r='30' fill='%23333'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23888' font-size='12' font-family='sans-serif'>?</text></svg>"
  };
}

// API Fetching
async function fetchMatches() {
  try {
    const res = await fetch('https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json');
    if(!res.ok) throw new Error('API Error');
    const data = await res.json();
    
    OFFICIAL_MATCHES = data.matches.map((m, idx) => {
      const teamA = EN_TO_DE[m.team1] || m.team1;
      const teamB = EN_TO_DE[m.team2] || m.team2;
      return {
        id: `api_${idx}`,
        teamA: teamA,
        teamB: teamB,
        stage: m.group || m.round,
        date: m.date
      };
    });
  } catch(e) {
    console.warn("API load failed, using fallback", e);
    // Fallback falls Github offline ist
    OFFICIAL_MATCHES = [
      { id: 'm1', teamA: 'Deutschland', teamB: 'Ecuador', stage: 'Gruppe E' },
      { id: 'm2', teamA: 'Mexiko', teamB: 'Südkorea', stage: 'Gruppe A' }
    ];
  }
}

// Initialisierung
async function init() {
  loadState();
  
  const title = document.querySelector('.search-title');
  if(title) title.textContent = "Lade Spielplan (API)...";
  
  await fetchMatches();
  
  if(title) title.textContent = "Spiel auswählen";
  
  if (activeMatch) {
    showDashboard();
    updateUI();
    startPolling();
  } else {
    showSearch();
  }
  
  setupEventListeners();
}

function loadState() {
  const savedMatch = localStorage.getItem(STORAGE_KEY_MATCH);
  const savedPreds = localStorage.getItem(STORAGE_KEY_PREDS);
  
  if (savedMatch) activeMatch = JSON.parse(savedMatch);
  if (savedPreds) predictions = JSON.parse(savedPreds);
}

function saveState() {
  if (activeMatch) {
    localStorage.setItem(STORAGE_KEY_MATCH, JSON.stringify(activeMatch));
  } else {
    localStorage.removeItem(STORAGE_KEY_MATCH);
  }
  localStorage.setItem(STORAGE_KEY_PREDS, JSON.stringify(predictions));
}

// UI Toggles
function showSearch() {
  document.getElementById('searchView').classList.add('active');
  document.getElementById('dashboardView').classList.remove('active');
  document.getElementById('dashboardView').style.display = 'none';
  document.getElementById('searchInput').focus();
  document.getElementById('dynamicBg').style.background = '#000000';
}

function showDashboard() {
  document.getElementById('searchView').classList.remove('active');
  document.getElementById('dashboardView').classList.add('active');
  document.getElementById('dashboardView').style.display = 'block';
  applyDynamicBackground();
}

function applyDynamicBackground() {
  if (!activeMatch) return;
  const themeA = getTeamTheme(activeMatch.teamA);
  const themeB = getTeamTheme(activeMatch.teamB);
  
  document.documentElement.style.setProperty('--team-a-rgb', themeA.rgb);
  document.documentElement.style.setProperty('--team-b-rgb', themeB.rgb);
}

// Suchlogik & Events
function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (val.length === 0) {
      searchResults.style.display = 'none';
      return;
    }
    
    const results = OFFICIAL_MATCHES.filter(m => 
      m.teamA.toLowerCase().includes(val) || 
      m.teamB.toLowerCase().includes(val) ||
      (m.stage && m.stage.toLowerCase().includes(val))
    );
    
    renderSearchResults(results);
  });
  
  document.getElementById('changeMatchBtn').addEventListener('click', () => {
    stopPolling();
    showSearch();
  });
  
  // Simulator Controls
  document.getElementById('simIncA').addEventListener('click', () => updateScore(1, 0));
  document.getElementById('simDecA').addEventListener('click', () => updateScore(-1, 0));
  document.getElementById('simIncB').addEventListener('click', () => updateScore(0, 1));
  document.getElementById('simDecB').addEventListener('click', () => updateScore(0, -1));
  
  // Formular
  document.getElementById('betForm').addEventListener('submit', (e) => {
    e.preventDefault();
    addPrediction();
  });
  
  document.getElementById('clearBetsBtn').addEventListener('click', () => {
    if(confirm('Alle Tipps löschen?')) {
      predictions = [];
      saveState();
      updateUI();
    }
  });

  document.getElementById('syncApiBtn').addEventListener('click', () => {
    syncApi(false);
  });
}

function renderSearchResults(matches) {
  const container = document.getElementById('searchResults');
  container.innerHTML = '';
  
  if (matches.length === 0) {
    container.style.display = 'none';
    return;
  }
  
  matches.forEach(match => {
    const div = document.createElement('div');
    div.className = 'result-item';
    
    const themeA = getTeamTheme(match.teamA);
    const themeB = getTeamTheme(match.teamB);
    
    div.innerHTML = `
      <div class="item-left">
        <div class="item-flags">
          <img src="${themeA.url}" class="circle-flag">
          <img src="${themeB.url}" class="circle-flag">
        </div>
        <span>${match.teamA} vs ${match.teamB}</span>
      </div>
      <span style="font-size:0.65rem; color:var(--text-muted);">${match.stage}</span>
    `;
    
    div.addEventListener('click', () => {
      selectMatch(match);
    });
    
    container.appendChild(div);
  });
  
  container.style.display = 'block';
}

function selectMatch(match) {
  activeMatch = {
    ...match,
    scoreA: 0,
    scoreB: 0
  };
  predictions = [];
  saveState();
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').style.display = 'none';
  showDashboard();
  updateUI();
  startPolling();
  syncApi(false);
}

function updateScore(deltaA, deltaB) {
  if (!activeMatch) return;
  activeMatch.scoreA = Math.max(0, activeMatch.scoreA + deltaA);
  activeMatch.scoreB = Math.max(0, activeMatch.scoreB + deltaB);
  saveState();
  updateUI();
}

// API Polling Simulation
function startPolling() {
  stopPolling();
  // Poll every 30 seconds
  pollingInterval = setInterval(() => {
    syncApi(true);
  }, 30000);
}

function stopPolling() {
  if (pollingInterval) clearInterval(pollingInterval);
}

function syncApi(isSilent = false) {
  const btn = document.getElementById('syncApiBtn');
  const status = document.getElementById('apiStatus');
  
  if (!isSilent) btn.textContent = 'Syncing...';
  status.textContent = 'SYNCING...';
  
  // Simulate network request to fetch live updates
  setTimeout(() => {
    if (!isSilent) btn.textContent = 'API Sync';
    status.textContent = 'API VERBUNDEN (' + new Date().toLocaleTimeString('de-DE', {hour: '2-digit', minute:'2-digit', second:'2-digit'}) + ')';
    // Here we would parse live score:
    // activeMatch.scoreA = newScoreA; updateUI();
  }, 800);
}

// Punkteberechnung
function calculatePoints(predA, predB, actualA, actualB) {
  if (predA === actualA && predB === actualB) return 3; 
  
  const predDiff = predA - predB;
  const actualDiff = actualA - actualB;
  const predTendency = Math.sign(predDiff);
  const actualTendency = Math.sign(actualDiff);
  
  if (predTendency === actualTendency) {
    if (predDiff === actualDiff) return 2; 
    return 1; 
  }
  
  return 0; 
}

function addPrediction() {
  const name = document.getElementById('bettorName').value.trim();
  const scoreA = parseInt(document.getElementById('betScoreA').value);
  const scoreB = parseInt(document.getElementById('betScoreB').value);
  
  if (!name || isNaN(scoreA) || isNaN(scoreB)) return;
  
  const existingIndex = predictions.findIndex(p => p.name.toLowerCase() === name.toLowerCase());
  
  const newPred = { name, scoreA, scoreB, timestamp: Date.now() };
  
  if (existingIndex >= 0) {
    predictions[existingIndex] = newPred;
  } else {
    predictions.push(newPred);
  }
  
  document.getElementById('bettorName').value = '';
  document.getElementById('betScoreA').value = '0';
  document.getElementById('betScoreB').value = '0';
  
  saveState();
  updateUI();
}

function updateUI() {
  if (!activeMatch) return;
  
  // Scoreboard
  document.getElementById('nameA').textContent = activeMatch.teamA;
  document.getElementById('nameB').textContent = activeMatch.teamB;
  document.getElementById('scoreA').textContent = activeMatch.scoreA;
  document.getElementById('scoreB').textContent = activeMatch.scoreB;
  
  let stageText = activeMatch.stage;
  if(activeMatch.date) stageText += ` • ${activeMatch.date}`;
  document.getElementById('matchStage').textContent = stageText;
  
  const themeA = getTeamTheme(activeMatch.teamA);
  const themeB = getTeamTheme(activeMatch.teamB);
  
  document.getElementById('flagA').style.background = `url('${themeA.url}') center/cover`;
  document.getElementById('flagB').style.background = `url('${themeB.url}') center/cover`;
  
  // Simulator
  document.getElementById('simScoreA').textContent = activeMatch.scoreA;
  document.getElementById('simScoreB').textContent = activeMatch.scoreB;
  
  // Form
  document.getElementById('betNameA').textContent = activeMatch.teamA;
  document.getElementById('betNameB').textContent = activeMatch.teamB;
  
  // Berechnen
  const calculated = predictions.map(p => {
    const pts = calculatePoints(p.scoreA, p.scoreB, activeMatch.scoreA, activeMatch.scoreB);
    const diffAbs = Math.abs(p.scoreA - activeMatch.scoreA) + Math.abs(p.scoreB - activeMatch.scoreB);
    return { ...p, pts, diffAbs };
  });
  
  // Sortierung
  calculated.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (a.diffAbs !== b.diffAbs) return a.diffAbs - b.diffAbs;
    return a.timestamp - b.timestamp;
  });
  
  // Rendern Leaderboard
  const tbody = document.getElementById('leaderboardBody');
  tbody.innerHTML = '';
  
  if (calculated.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="empty-text text-center">Keine Tipps vorhanden.</td></tr>';
  } else {
    calculated.forEach((p, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td>${p.name}</td>
        <td>${p.scoreA}:${p.scoreB}</td>
        <td>${p.diffAbs}</td>
        <td><strong>${p.pts}</strong></td>
      `;
      tbody.appendChild(tr);
    });
  }
  
  // Rendern Shame
  const shameList = document.getElementById('shameList');
  shameList.innerHTML = '';
  
  const sortedByShame = [...calculated].sort((a, b) => b.diffAbs - a.diffAbs).filter(p => p.diffAbs > 0);
  
  if (sortedByShame.length === 0) {
    shameList.innerHTML = '<div class="empty-text">Keine Daten.</div>';
  } else {
    const topShames = sortedByShame.slice(0, 3);
    topShames.forEach(p => {
      const div = document.createElement('div');
      div.className = 'shame-item';
      div.innerHTML = `
        <span class="shame-name">${p.name}</span>
        <span>${p.scoreA}:${p.scoreB} (${p.diffAbs} Tore daneben)</span>
      `;
      shameList.appendChild(div);
    });
  }
}

// Start
init();
