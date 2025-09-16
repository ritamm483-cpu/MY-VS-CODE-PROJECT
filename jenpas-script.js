// sample data: replace/extend with real JENPAS data
const colleges = [
  { rank: 1, state: 'West Bengal', college: 'ABC Medical College, Kolkata', course: 'B.Sc Nursing' },
  { rank: 3, state: 'West Bengal', college: 'XYZ Institute of Paramedical, Howrah', course: 'OT Technology' },
  { rank: 2, state: 'Tamil Nadu', college: 'Sri Paramedical College, Chennai', course: 'Radiography' },
  { rank: 5, state: 'Karnataka', college: 'Bengaluru Paramedical', course: 'Physiotherapy' },
  { rank: 4, state: 'Tamil Nadu', college: 'Central Paramedical, Coimbatore', course: 'Medical Lab Technology' },
  { rank: 6, state: 'Maharashtra', college: 'Mumbai Paramedical Inst.', course: 'Dialysis Tech' },
  { rank: 10, state: 'West Bengal', college: 'North Bengal Paramedical', course: 'Optometry' },
  { rank: 8, state: 'Karnataka', college: 'Mysore Health College', course: 'ANM' },
  { rank: 7, state: 'Maharashtra', college: 'Pune Medical Paramedics', course: 'X-Ray Technology' },
  { rank: 12, state: 'Assam', college: 'Guwahati Para College', course: 'Respiratory Therapy' }
];

// keep current view list
let viewList = [...colleges];

// DOM refs
const stateFilter = document.getElementById('stateFilter');
const minRank = document.getElementById('minRank');
const maxRank = document.getElementById('maxRank');
const applyFilter = document.getElementById('applyFilter');
const resetFilter = document.getElementById('resetFilter');
const sortAsc = document.getElementById('sortAsc');
const sortDesc = document.getElementById('sortDesc');
const listContainer = document.getElementById('listContainer');

// populate state select
function populateStates() {
  const states = Array.from(new Set(colleges.map(c => c.state))).sort();
  states.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s; opt.textContent = s;
    stateFilter.appendChild(opt);
  });
}

// render grouped by state
function render(list) {
  listContainer.innerHTML = '';
  if (!list.length) {
    listContainer.innerHTML = '<div class="empty">No colleges found for selected filters.</div>';
    return;
  }
  // group by state
  const grouped = list.reduce((acc, cur) => {
    (acc[cur.state] = acc[cur.state] || []).push(cur);
    return acc;
  }, {});

  Object.keys(grouped).sort().forEach(state => {
    const card = document.createElement('div'); card.className = 'state-card';
    const h2 = document.createElement('h2'); h2.textContent = state;
    card.appendChild(h2);

    const table = document.createElement('table'); table.className = 'table';
    const thead = document.createElement('thead');
    thead.innerHTML = <tr><th class="rank">Rank</th><th>College</th><th>Course</th></tr>;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    grouped[state].forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td class="rank">${item.rank}</td>
                      <td class="college">${item.college}</td>
                      <td class="course">${item.course}</td>`;
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    card.appendChild(table);
    listContainer.appendChild(card);
  });
}

// apply filters
function applyFilters() {
  const state = stateFilter.value;
  const min = parseInt(minRank.value) || 0;
  const max = parseInt(maxRank.value) || Infinity;

  viewList = colleges.filter(c => {
    const byState = (state === 'All') || (c.state === state);
    const byRank = c.rank >= min && c.rank <= max;
    return byState && byRank;
  });

  // default sort ascending
  viewList.sort((a,b)=> a.rank - b.rank);
  render(viewList);
}

// reset
function resetAll() {
  stateFilter.value = 'All';
  minRank.value = '';
  maxRank.value = '';
  viewList = [...colleges];
  viewList.sort((a,b)=> a.rank - b.rank);
  render(viewList);
}

// sort functions
sortAsc.addEventListener('click', ()=>{
  viewList.sort((a,b)=> a.rank - b.rank);
  render(viewList);
});
sortDesc.addEventListener('click', ()=>{
  viewList.sort((a,b)=> b.rank - a.rank);
  render(viewList);
});

// events
applyFilter.addEventListener('click', applyFilters);
resetFilter.addEventListener('click', resetAll);

// init
populateStates();
resetAll();