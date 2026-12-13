// Calden Biotech Study Portal - Main App
let currentUser = null;
let subjects = [];
let users = [];

async function init() {
  try {
    const [uRes, sRes] = await Promise.all([
      fetch('data/users.json'),
      fetch('data/subjects.json')
    ]);
    users = (await uRes.json()).users || [];
    subjects = (await sRes.json()).subjects || [];
  } catch (e) {
    console.warn('Using fallback data', e);
    users = [{userid:'demo',password:'demo123',name:'Demo Student',status:'active'}];
    subjects = [
      {id:'em1',name:'Engineering Mathematics-1',type:'Theory',icon:'∑',desc:'Calculus & Differential Equations',active:true},
      {id:'envsci',name:'Environmental Science',type:'Theory',icon:'🌿',desc:'Ecosystems, pollution, sustainability',active:true}
    ];
  }

  if (localStorage.getItem('caldenUser')) {
    currentUser = JSON.parse(localStorage.getItem('caldenUser'));
    renderHome();
  } else {
    renderLogin();
  }
}

function renderLogin() {
  document.getElementById('app').innerHTML = `
    <div class="login-wrap">
      <div class="login-card">
        <h1>IAR BTech Biotechnology</h1>
        <p style="color:#64748b;margin-bottom:1.5rem">Study Portal</p>
        <input id="uid" placeholder="User ID" />
        <input id="pwd" type="password" placeholder="Password" />
        <button class="primary" onclick="doLogin()">Login</button>
        <div style="margin-top:1.5rem;font-size:0.85rem;color:#64748b">
          Calden Biotech<br>Powered by Shourya Sinha
        </div>
      </div>
    </div>`;
}

function doLogin() {
  const uid = document.getElementById('uid').value.trim();
  const pwd = document.getElementById('pwd').value;
  const user = users.find(u => u.userid === uid && u.password === pwd && u.status === 'active');
  if (user) {
    currentUser = user;
    localStorage.setItem('caldenUser', JSON.stringify(user));
    renderHome();
  } else {
    alert('Invalid User ID or Password');
  }
}

function renderHome() {
  const cards = subjects.filter(s => s.active).map(s => `
    <div class="card" onclick="openSubject('${s.id}')">
      <div class="card-icon">${s.icon || 'Book'}</div>
      <h3>${s.name}</h3>
      <p style="color:#64748b;font-size:0.9rem;margin:0.5rem 0">${s.desc || ''}</p>
      <span class="badge">${s.type}</span>
    </div>`).join('');

  document.getElementById('app').innerHTML = `
    <header>
      <div>
        <div class="logo-main">IAR BTech Biotechnology</div>
        <div class="logo-sub">Study Portal</div>
      </div>
      <div class="calden-corner">Calden Biotech</div>
    </header>
    <div class="container">
      <div class="about-box">
        <h2>About</h2>
        <p>It is a website created by Calden Biotech CEO and Founder Shourya Sinha. It is a study portal for BTech Biotechnology 2026 batch for various semester exams.</p>
      </div>
      <h2 style="margin-bottom:1rem">Subjects</h2>
      <div class="grid">${cards || '<p>No subjects available yet.</p>'}</div>
    </div>`;
}

function openSubject(id) {
  if (id === 'envsci') {
    alert('The Exam is over for the subject');
    return;
  }
  if (id === 'biology') {
     alert('The Exam is over for the subject');
    return;
  }
  if (id === 'computing') {
   alert('The Exam is over for the subject');
    return;
  }
  if (id === 'physics') {
  alert('The Exam is over for the subject');
    return;
  }
  if (id === 'em1') {
    showEM1();
    return;
  }
  alert('The Content is coming soon coming soon');
}
function showEM1() {
  document.getElementById('app').innerHTML = `
    <header>
      <div>
        <div class="logo-main">IAR BTech Biotechnology</div>
        <div class="logo-sub">Engineering Mathematics-1</div>
      </div>
      <div class="calden-corner">Calden Biotech</div>
    </header>
    <div class="container">
      <button onclick="renderHome()" style="margin-bottom:1.5rem">← Back to Subjects</button>
      <h1>Engineering Mathematics-1</h1>
      <p style="color:#64748b;margin-bottom:2rem">Notes and Formula Sheet</p>
      
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;">
        <div class="card" onclick="window.open('js/EM1/SEE_EM1_Notes.html', '_blank')">
          <div class="card-icon">∑</div>
          <h3>Notes</h3>
          <p style="color:#64748b;font-size:0.9rem">Complete notes for Engineering Mathematics-1</p>
          <span class="badge">Open Notes</span>
        </div>
        
        <div class="card" onclick="window.open('js/EM1/SEE_EM1_Formulas.html', '_blank')">
          <div class="card-icon">📐</div>
          <h3>Formula Sheet</h3>
          <p style="color:#64748b;font-size:0.9rem">Important formulas</p>
          <span class="badge">Open Formulas</span>
        </div>
      </div>
    </div>
  `;
}
init();
