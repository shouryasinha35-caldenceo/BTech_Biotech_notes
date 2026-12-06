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
    showBiology();
    return;
  }
  if (id === 'computing') {
    showComputing();
    return;
  }
  if (id === 'physics') {
    showPhysics();
    return;
  }
  alert('The Content is coming soon coming soon');
}
function showBiology() {
  document.getElementById('app').innerHTML = `
    <header>
      <div>
        <div class="logo-main">IAR BTech Biotechnology</div>
        <div class="logo-sub">Biology for Engineers</div>
      </div>
      <div class="calden-corner">Calden Biotech</div>
    </header>
    <div class="container">
      <button onclick="renderHome()" style="margin-bottom:1.5rem">← Back to Subjects</button>
      <h1>Biology for Engineers</h1>
      <p style="color:#64748b;margin-bottom:2rem">Notes</p>
      
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;">
        <div class="card" onclick="window.open('js/Bio/SEE_BioNotes.html', '_blank')">
          <div class="card-icon">🧬</div>
          <h3>Complete Notes</h3>
          <p style="color:#64748b;font-size:0.9rem">Full syllabus notes for Biology for Engineers</p>
          <span class="badge">Open Notes</span>
        </div>
      </div>
    </div>
  `;
}
function showComputing() {
  document.getElementById('app').innerHTML = `
    <header>
      <div>
        <div class="logo-main">IAR BTech Biotechnology</div>
        <div class="logo-sub">Introduction to Computing and 'C' Programming</div>
      </div>
      <div class="calden-corner">Calden Biotech</div>
    </header>
    <div class="container">
      <button onclick="renderHome()" style="margin-bottom:1.5rem">← Back to Subjects</button>
      <h1>Introduction to Computing and 'C' Programming</h1>
      <p style="color:#64748b;margin-bottom:2rem">Notes and Programme Knowledge</p>
      
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;">
        <div class="card" onclick="window.open('js/Computer/C_EndSEM_notes.html', '_blank')">
          <div class="card-icon">📝</div>
          <h3>Notes</h3>
          <p style="color:#64748b;font-size:0.9rem">Complete notes and questions</p>
          <span class="badge">Open Notes</span>
        </div>
        
        <div class="card" onclick="window.open('js/Computer/C_EndSEM_Programs.html', '_blank')">
          <div class="card-icon">💻</div>
          <h3>Programme Logic</h3>
          <p style="color:#64748b;font-size:0.9rem">Program logic and examples</p>
          <span class="badge">Open Programs</span>
        </div>
      </div>
    </div>
  `;
}
function showPhysics() {
  document.getElementById('app').innerHTML = `
    <header>
      <div>
        <div class="logo-main">IAR BTech Biotechnology</div>
        <div class="logo-sub">Engineering Physics</div>
      </div>
      <div class="calden-corner">Calden Biotech</div>
    </header>
    <div class="container">
      <button onclick="renderHome()" style="margin-bottom:1.5rem">← Back to Subjects</button>
      <h1>Engineering Physics</h1>
      <p style="color:#64748b;margin-bottom:2rem">Notes</p>
      
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem;">
        <div class="card" onclick="window.open('js/PHY/SEE_EPY_UNCOMPNOTES.pdf', '_blank')">
          <div class="card-icon">⚡</div>
          <h3>Complete Notes</h3>
          <p style="color:#64748b;font-size:0.9rem">Engineering Physics notes</p>
          <span class="badge">Open Notes</span>
        </div>
      </div>
    </div>
  `;
}

init();
