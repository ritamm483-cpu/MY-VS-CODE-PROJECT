// Demo database — extend this with official NEET cutoff data
const database = [
  { start: 1, end: 50, state: 'Delhi', college: 'AIIMS Delhi', dept: 'MBBS' },
  { start: 51, end: 200, state: 'Puducherry', college: 'JIPMER Puducherry', dept: 'MBBS' },
  { start: 201, end: 500, state: 'Delhi', college: 'Maulana Azad Medical College', dept: 'MBBS' },
  { start: 501, end: 1500, state: 'Tamil Nadu', college: 'Madras Medical College, Chennai', dept: 'MBBS' },
  { start: 1501, end: 3000, state: 'West Bengal', college: 'Calcutta Medical College', dept: 'MBBS' },
  { start: 3001, end: 8000, state: 'Odisha', college: 'SCB Medical College, Cuttack', dept: 'MBBS' },
  { start: 8001, end: 20000, state: 'Bihar', college: 'Patna Medical College', dept: 'MBBS' },
  { start: 20001, end: 50000, state: 'Maharashtra', college: 'Grant Medical College, Mumbai', dept: 'MBBS' }
];

// DOM elements
const rankInput = document.getElementById('rankInput');
const findBtn = document.getElementById('findBtn');
const result = document.getElementById('result');
const stateFilter = document.getElementById('stateFilter');
const showAllBtn = document.getElementById('showAll');

// Populate state dropdown
function populateStates() {
  const states = Array.from(new Set(database.map(r => r.state))).sort();
  for (const s of states) {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    stateFilter.appendChild(opt);
  }
}

function findByRank(rank) {
  if (!Number.isFinite(rank) || rank < 1) return [];
  return database.filter(row => rank >= row.start && rank <= row.end);
}

function renderResults(rows) {
  if (!rows || rows.length === 0) {
    result.innerHTML = '<div class="empty">No college found for this rank.</div>';
    return;
  }
  const html = rows.map(r =>
    `<div class="item"><strong>${r.college}</strong> — ${r.state}<br>
    <small>Department: ${r.dept} | Rank range: ${r.start}–${r.end}</small></div>`
  ).join('');
  result.innerHTML = html;
}

// Events
findBtn.addEventListener('click', () => {
  const rank = Number(rankInput.value.trim());
  const rows = findByRank(rank);
  renderResults(rows);
});

rankInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') findBtn.click();
});

showAllBtn.addEventListener('click', () => {
  const state = stateFilter.value;
  const rows = state ? database.filter(r => r.state === state) : database.slice();
  renderResults(rows);
});

stateFilter.addEventListener('change', () => {
  const s = stateFilter.value;
  if (!s) return;
  const rows = database.filter(r => r.state === s);
  renderResults(rows);
});

// Init
populateStates();
result.innerHTML = '<div class="hint">Type a NEET rank and click "Find College".</div>';