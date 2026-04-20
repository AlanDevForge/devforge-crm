// ─── Seed data ────────────────────────────────────────────────────────────────
const SEED_CLIENTS=[
  {id:1,name:'Galway Bay Seafoods',sector:'Food & Beverage',county:'Galway',contact:'Siobhán Ó Dochartaigh',email:'siobhan@galwayseafoods.ie',phone:'091 443 210',tier:'Standard',status:'Active',since:'2021'},
  {id:2,name:'Leinster Legal Partners',sector:'Legal',county:'Dublin',contact:'Ciarán Brennan',email:'c.brennan@leinsterlaw.ie',phone:'01 888 3240',tier:'Premium',status:'Active',since:'2019'},
  {id:3,name:'Tipperary AgriTech',sector:'Agriculture',county:'Tipperary',contact:'Aoife Fitzgerald',email:'aoife@tipperaryagri.ie',phone:'062 551 900',tier:'Standard',status:'Active',since:'2022'},
  {id:4,name:'Cork Harbour Logistics',sector:'Logistics',county:'Cork',contact:'Declan O\'Sullivan',email:'d.osullivan@corklogistics.ie',phone:'021 473 8800',tier:'Premium',status:'Active',since:'2020'},
  {id:5,name:'Westmeath Property Group',sector:'Property',county:'Westmeath',contact:'Niamh Duffy',email:'niamh@westmeathpg.ie',phone:'044 934 1120',tier:'Standard',status:'Active',since:'2023'},
  {id:6,name:'Dundalk Print & Design',sector:'Creative Services',county:'Louth',contact:'Pádraig Mc Cann',email:'padraig@dundalkprint.ie',phone:'042 933 8870',tier:'Basic',status:'Inactive',since:'2020'},
  {id:7,name:'Sligo Wellness Clinic',sector:'Healthcare',county:'Sligo',contact:'Fionnuala Walsh',email:'f.walsh@sligowellness.ie',phone:'071 914 2230',tier:'Standard',status:'Active',since:'2022'},
  {id:8,name:'Kerry Mountain Holidays',sector:'Tourism',county:'Kerry',contact:'Seán Moriarty',email:'sean@kerrymountain.ie',phone:'064 663 5590',tier:'Basic',status:'Active',since:'2023'},
];
const SEED_TICKETS=[
  {id:'TKT-001',client:'Leinster Legal Partners',subject:'Email server unresponsive',level:'L2',status:'Open',priority:'High',analyst:'J. Murphy',date:'18 Apr 2026',notes:['Initial call received 09:14. Client reports Outlook unable to connect.','Checked Exchange Online — service health shows degraded state. Escalating to L2.']},
  {id:'TKT-002',client:'Galway Bay Seafoods',subject:'Cannot access shared drive',level:'L1',status:'Resolved',priority:'Medium',analyst:'R. Tóibín',date:'15 Apr 2026',notes:['Drive mapping script failed after Windows Update KB5036980.','Re-ran login script via remote session. Drive restored. User confirmed OK.']},
  {id:'TKT-003',client:'Cork Harbour Logistics',subject:'VPN disconnecting intermittently',level:'L2',status:'Pending',priority:'High',analyst:'J. Murphy',date:'17 Apr 2026',notes:['User reports VPN drops every 20–30 mins since Tuesday.','Reviewed firewall logs — UDP timeout set too low. Awaiting change approval.']},
  {id:'TKT-004',client:'Tipperary AgriTech',subject:'Printer not detected on network',level:'L1',status:'Resolved',priority:'Low',analyst:'A. Byrne',date:'14 Apr 2026',notes:['HP LaserJet disappeared from print server after IP conflict.','Assigned static IP via DHCP reservation. Printer visible again.']},
  {id:'TKT-005',client:'Westmeath Property Group',subject:'Ransomware alert on workstation',level:'L3',status:'Open',priority:'Critical',analyst:'S. Keogh',date:'19 Apr 2026',notes:['Endpoint Protection triggered on WS-14. Workstation isolated from network.','Forensic review underway. Backup integrity confirmed. Awaiting IR sign-off.']},
  {id:'TKT-006',client:'Sligo Wellness Clinic',subject:'Password reset — staff lockout',level:'L1',status:'Resolved',priority:'Low',analyst:'J. Murphy',date:'16 Apr 2026',notes:['3 accounts locked after failed MFA enrolment attempts.','Reset via Azure AD admin portal. MFA re-enrolled via Authenticator app.']},
  {id:'TKT-007',client:'Kerry Mountain Holidays',subject:'Website SSL certificate expired',level:'L2',status:'Open',priority:'High',analyst:'R. Tóibín',date:'20 Apr 2026',notes:['Client reported browser warnings on their booking site.','Certificate expired 19 Apr. Renewal initiated via Certbot. DNS propagating.']},
  {id:'TKT-008',client:'Galway Bay Seafoods',subject:'Password reset via self-service portal',level:'L0',status:'Resolved',priority:'Low',analyst:'Self-service',date:'13 Apr 2026',notes:['User accessed the DevForge self-service portal and completed a password reset without analyst involvement.','Automated confirmation email sent. No escalation required.']},
  {id:'TKT-009',client:'Kerry Mountain Holidays',subject:'How to set up email signature — KB lookup',level:'L0',status:'Resolved',priority:'Low',analyst:'Self-service',date:'12 Apr 2026',notes:['User located step-by-step guide in the knowledge base (KB-0042).','Issue resolved without contacting support desk. Ticket auto-closed after 24 hrs.']},
  {id:'TKT-010',client:'Cork Harbour Logistics',subject:'Faulty Cisco switch — vendor RMA raised',level:'L4',status:'Pending',priority:'High',analyst:'S. Keogh',date:'16 Apr 2026',notes:['Core switch on client site failing intermittently. Internal diagnostics inconclusive.','Escalated to Cisco TAC (Case #IRL-884421). RMA process initiated. ETA 3–5 business days.']},
  {id:'TKT-011',client:'Leinster Legal Partners',subject:'Microsoft 365 licensing dispute',level:'L4',status:'Open',priority:'Medium',analyst:'R. Tóibín',date:'19 Apr 2026',notes:['Client overbilled on M365 Business Premium licences following tenant migration.','Raised with Microsoft Partner Support. Awaiting credit note. Reference: MSFT-IE-20940.']},
];
const SEED_CONTACTS=[
  {id:1,client:'Leinster Legal Partners',name:'Ciarán Brennan',role:'IT Decision Maker',email:'c.brennan@leinsterlaw.ie',phone:'01 888 3240',lastContact:'17 Apr 2026'},
  {id:2,client:'Galway Bay Seafoods',name:'Siobhán Ó Dochartaigh',role:'Office Manager',email:'siobhan@galwayseafoods.ie',phone:'091 443 210',lastContact:'15 Apr 2026'},
  {id:3,client:'Cork Harbour Logistics',name:'Declan O\'Sullivan',role:'Operations Director',email:'d.osullivan@corklogistics.ie',phone:'021 473 8800',lastContact:'17 Apr 2026'},
  {id:4,client:'Tipperary AgriTech',name:'Aoife Fitzgerald',role:'Site Administrator',email:'aoife@tipperaryagri.ie',phone:'062 551 900',lastContact:'14 Apr 2026'},
  {id:5,client:'Westmeath Property Group',name:'Niamh Duffy',role:'Finance & IT',email:'niamh@westmeathpg.ie',phone:'044 934 1120',lastContact:'19 Apr 2026'},
];

const LEVEL_META={
  L0:{label:'L0 — Self-service',color:'#378ADD',desc:'Resolved by the user independently via a knowledge base, FAQ, chatbot, or self-service portal. No analyst involvement required.'},
  L1:{label:'L1 — First line',color:'#1D9E75',desc:'Initial triage and resolution of common issues by the front-line support desk.'},
  L2:{label:'L2 — Second line',color:'#EF7225',desc:'Technical escalation requiring deeper investigation or elevated system access beyond L1 capability.'},
  L3:{label:'L3 — Third line',color:'#E8472A',desc:'Specialist internal escalation involving senior engineers, developers, or security analysts.'},
  L4:{label:'L4 — Vendor / external',color:'#7F77DD',desc:'Escalated outside the organisation to hardware vendors, software publishers, or specialist contractors.'},
};
const PRIORITY_CLS={Critical:'priority-critical',High:'priority-high',Medium:'priority-med',Low:'priority-low'};
const ANALYSTS=['J. Murphy','R. Tóibín','A. Byrne','S. Keogh','Self-service'];
const LS_KEY='devforge_crm_v1';

// ─── State ────────────────────────────────────────────────────────────────────
let CLIENTS,TICKETS,CONTACTS;
let currentView='dashboard',searchTerm='';
let activeStatusFilter='',activeLevelFilter='';
let modalMode='create',modalType='client',editId=null;

// ─── localStorage persistence ─────────────────────────────────────────────────
function saveToStorage(){
  try{localStorage.setItem(LS_KEY,JSON.stringify({clients:CLIENTS,tickets:TICKETS,contacts:CONTACTS}));}catch(e){}
}
function loadFromStorage(){
  try{
    const raw=localStorage.getItem(LS_KEY);
    if(raw){const d=JSON.parse(raw);CLIENTS=d.clients;TICKETS=d.tickets;CONTACTS=d.contacts;return true;}
  }catch(e){}
  return false;
}
function resetToSeed(){
  CLIENTS=JSON.parse(JSON.stringify(SEED_CLIENTS));
  TICKETS=JSON.parse(JSON.stringify(SEED_TICKETS));
  CONTACTS=JSON.parse(JSON.stringify(SEED_CONTACTS));
  saveToStorage();
}
function initData(){if(!loadFromStorage())resetToSeed();}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const avCls=['av-a','av-b','av-c','av-d','av-e'];
function avC(s){let h=0;for(let c of s)h=(h*31+c.charCodeAt(0))%5;return avCls[h]}
function ini(n){return n.split(' ').filter(Boolean).map(w=>w[0]).join('').substring(0,2).toUpperCase()}
function pCls(p){return PRIORITY_CLS[p]||'priority-low'}
function nextTktId(){
  const nums=TICKETS.map(t=>parseInt(t.id.replace('TKT-',''))||0);
  return 'TKT-'+String(Math.max(0,...nums)+1).padStart(3,'0');
}
function nextId(arr){return Math.max(0,...arr.map(x=>x.id))+1;}
function today(){const d=new Date();return d.toLocaleDateString('en-IE',{day:'numeric',month:'short',year:'numeric'});}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

// ─── Navigation ───────────────────────────────────────────────────────────────
function showView(v){
  currentView=v;
  document.querySelectorAll('.nav-item').forEach(el=>el.classList.remove('active'));
  const views=['dashboard','clients','tickets','contacts','about'];
  document.querySelectorAll('.nav-item')[views.indexOf(v)].classList.add('active');
  document.getElementById('view-title').textContent={dashboard:'Dashboard',clients:'Clients',tickets:'Support Tickets',contacts:'Contacts',about:'About this CRM'}[v];
  closePanel();render();
}
function handleSearch(){searchTerm=document.getElementById('search-input').value.toLowerCase();if(currentView!=='dashboard'&&currentView!=='about')render();}

// ─── Render dispatcher ────────────────────────────────────────────────────────
function render(){
  const c=document.getElementById('main-content');
  if(currentView==='dashboard')c.innerHTML=renderDash();
  else if(currentView==='clients')c.innerHTML=renderClients();
  else if(currentView==='tickets')c.innerHTML=renderTickets();
  else if(currentView==='contacts')c.innerHTML=renderContacts();
  else if(currentView==='about')c.innerHTML=renderAbout();
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function renderDash(){
  const open=TICKETS.filter(t=>t.status==='Open').length;
  const crit=TICKETS.filter(t=>t.priority==='Critical').length;
  const res=TICKETS.filter(t=>t.status==='Resolved').length;
  const sec={};CLIENTS.forEach(c=>{sec[c.sector]=(sec[c.sector]||0)+1});
  const topS=Object.entries(sec).sort((a,b)=>b[1]-a[1]).slice(0,4);
  const maxS=topS.length?topS[0][1]:1;
  const lv={L0:0,L1:0,L2:0,L3:0,L4:0};TICKETS.forEach(t=>{if(lv[t.level]!==undefined)lv[t.level]++;});
  const maxL=Math.max(1,...Object.values(lv));
  const rated = TICKETS.filter(t => t.satisfaction);
  const avgSat = rated.length
    ? (rated.reduce((sum, t) => sum + t.satisfaction, 0) / rated.length).toFixed(1)
    : null;
  const satCounts = [1,2,3,4,5].map(i => rated.filter(t => t.satisfaction === i).length);
  const maxSat = Math.max(1, ...satCounts);
  const satClass = avgSat >= 4.5 ? 'great' : avgSat >= 3.5 ? 'good' : '';
  return `
    <div class="stat-grid">
        <div class="stat-card"><div class="stat-label">Total clients</div><div class="stat-val">${CLIENTS.length}</div><div class="stat-sub">across Ireland</div></div>
        <div class="stat-card"><div class="stat-label">Open tickets</div><div class="stat-val" style="color:var(--df-red)">${open}</div><div class="stat-sub">${crit} critical</div></div>
        <div class="stat-card"><div class="stat-label">Resolved this week</div><div class="stat-val" style="color:#1D9E75">${res}</div><div class="stat-sub">last 7 days</div></div>
        <div class="stat-card"><div class="stat-label">Total tickets</div><div class="stat-val">${TICKETS.length}</div><div class="stat-sub">all levels</div></div>
    </div>
    <div class="satisfaction-summary">
        <div style="display:flex;align-items:flex-start;gap:24px">
        <div>
        <div class="satisfaction-score">${avgSat || '—'}</div>
        <div class="satisfaction-label">Avg. satisfaction</div>
            ${avgSat ? `<span class="csat-badge ${satClass}">${starDesc(Math.round(avgSat))}</span>` : '<span style="font-size:12px;color:var(--text3)">No ratings yet — resolve a ticket and log CSAT to see data here.</span>'}
        </div>
        <div style="flex:1">
            ${[5,4,3,2,1].map(i => `
            <div class="sat-bar-label">
                <span class="sat-star-label">${i} &#9733;</span>
                <div class="sat-bar-track"><div class="sat-bar-fill" style="width:${Math.round(satCounts[i-1]/maxSat*100)}%"></div></div>
                    <span class="sat-count">${satCounts[i-1]}</span>
                </div>`).join('')}
            </div>
        </div>
    </div>
    <div class="level-legend">
        ${Object.entries(LEVEL_META).map(([k,v])=>`<div class="legend-item"><div class="legend-dot" style="background:${v.color}"></div><strong>${k}</strong> — ${v.label.split('—')[1].trim()}</div>`).join('')}
    </div>
    <div class="grid-2">
        <div class="card"><div class="card-header">Tickets by support level</div>
            <div style="padding:14px 16px">${Object.entries(lv).map(([l,n])=>`<div class="bar-wrap">
            <div class="bar-lbl"><span style="font-weight:500">${l}</span><span style="color:var(--text3);flex:1;padding-left:6px">${LEVEL_META[l].label.split('—')[1].trim()}</span><strong>${n}</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round(n/maxL*100)}%;background:${LEVEL_META[l].color}"></div></div>
            </div>`).join('')}</div>
        </div>
        <div class="card"><div class="card-header">Clients by sector</div>
            <div style="padding:14px 16px">${topS.map(([s,n])=>`<div class="bar-wrap">
                <div class="bar-lbl"><span>${s}</span><strong>${n}</strong></div>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.round(n/maxS*100)}%;background:var(--df-amber)"></div></div>
            </div>`).join('')}</div>
        </div>
    </div>
    <div class="card"><div class="card-header">Recent ticket activity</div>
        <table>
            <thead><tr><th>ID</th><th>Client</th><th>Subject</th><th>Level</th><th>Status</th><th>Analyst</th></tr></thead>
            <tbody>${TICKETS.slice(0,6).map(t=>`<tr class="row-link" onclick="openTicketById('${esc(t.id)}')">
                <td style="font-family:monospace;font-size:11px;color:var(--text3)">${esc(t.id)}</td>
                <td>${esc(t.client)}</td><td>${esc(t.subject)}</td>
                <td><span class="badge b-${t.level.toLowerCase()}">${t.level}</span></td>
                <td><span class="badge b-${t.status.toLowerCase()}">${t.status}</span></td>
                <td style="color:var(--text2)">${esc(t.analyst)}</td>
                </tr>`).join('')}
            </tbody>
        </table>
    </div>`;
}

// ─── Clients ──────────────────────────────────────────────────────────────────
function renderClients(){
  const f=CLIENTS.filter(c=>!searchTerm||c.name.toLowerCase().includes(searchTerm)||c.county.toLowerCase().includes(searchTerm)||c.sector.toLowerCase().includes(searchTerm));
  return `<div class="card"><table>
    <thead><tr><th>Client</th><th>Sector</th><th>County</th><th>Tier</th><th>Status</th><th>Since</th><th></th></tr></thead>
    <tbody>${f.length?f.map(c=>`<tr class="row-link" onclick="openClient(${c.id})">
      <td><div style="display:flex;align-items:center;gap:9px"><div class="avatar ${avC(c.name)}">${ini(c.name)}</div><strong>${esc(c.name)}</strong></div></td>
      <td style="color:var(--text2)">${esc(c.sector)}</td>
      <td style="color:var(--text2)">${esc(c.county)}</td>
      <td><span class="badge" style="background:var(--surface2);color:var(--text2)">${esc(c.tier)}</span></td>
      <td><span class="badge ${c.status==='Active'?'b-resolved':'b-inactive'}">${esc(c.status)}</span></td>
      <td style="color:var(--text3)">${esc(c.since)}</td>
      <td onclick="event.stopPropagation()"><div class="actions-cell">
        <button class="btn btn-sm btn-icon" onclick="openEditModal('client',${c.id})" title="Edit">&#9998;</button>
        <button class="btn btn-sm btn-icon btn-danger" onclick="confirmDelete('client',${c.id},'${esc(c.name)}')" title="Delete">&#128465;</button>
      </div></td>
    </tr>`).join(''):`<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:24px">No clients found.</td></tr>`}</tbody>
  </table></div>`;
}

// ─── Tickets ──────────────────────────────────────────────────────────────────
function renderTickets(){
  let f=TICKETS;
  if(activeStatusFilter)f=f.filter(t=>t.status===activeStatusFilter);
  if(activeLevelFilter)f=f.filter(t=>t.level===activeLevelFilter);
  if(searchTerm)f=f.filter(t=>t.subject.toLowerCase().includes(searchTerm)||t.client.toLowerCase().includes(searchTerm)||t.id.toLowerCase().includes(searchTerm));
  const sBtns=['All','Open','Pending','Resolved'].map(s=>{
    const active=(!activeStatusFilter&&s==='All')||(activeStatusFilter===s);
    return `<button class="btn btn-sm" style="${active?'background:var(--df-red);color:#fff;border-color:var(--df-red)':''}" onclick="setStatusFilter('${s==='All'?'':s}')">${s}</button>`;
  }).join('');
  const lBtns=['All','L0','L1','L2','L3','L4'].map(l=>{
    const active=(!activeLevelFilter&&l==='All')||(activeLevelFilter===l);
    return `<button class="btn btn-sm" style="${active?'background:var(--df-dark);color:#fff;border-color:var(--df-dark)':''}" onclick="setLevelFilter('${l==='All'?'':l}')">${l}</button>`;
  }).join('');
  return `
  <div class="filter-row">${sBtns}</div>
  <div class="filter-row" style="margin-bottom:14px">${lBtns}</div>
  <div class="card"><table>
    <thead><tr><th>ID</th><th>Client</th><th>Subject</th><th>Level</th><th>Priority</th><th>Status</th><th>Analyst</th><th></th></tr></thead>
    <tbody>${f.length?f.map(t=>`<tr class="row-link" onclick="openTicketById('${esc(t.id)}')">
        <td style="font-family:monospace;font-size:11px;color:var(--text3)">${esc(t.id)}</td>
        <td>${esc(t.client)}</td><td>${esc(t.subject)}</td>
        <td><span class="badge b-${t.level.toLowerCase()}">${t.level}</span></td>
        <td><span class="badge ${pCls(t.priority)}">${t.priority}</span></td>
        <td><span class="badge b-${t.status.toLowerCase()}">${t.status}</span></td>
        <td style="font-size:12px;color:var(--text2)">${esc(t.analyst)}</td>
        <td onclick="event.stopPropagation()">
            <div class="actions-cell">
                <button class="btn btn-sm btn-icon" onclick="openEditModal('ticket','${esc(t.id)}')" title="Edit">&#9998;</button>
            </div>
        </td>
    </tr>`).join(''):`<tr><td colspan="8" style="text-align:center;color:var(--text3);padding:24px">No tickets match the current filters.</td></tr>`}</tbody>
  </table></div>`;
}
function setStatusFilter(s){activeStatusFilter=s;render()}
function setLevelFilter(l){activeLevelFilter=l;render()}

// ─── Contacts ─────────────────────────────────────────────────────────────────
function renderContacts(){
  const f=CONTACTS.filter(c=>!searchTerm||c.name.toLowerCase().includes(searchTerm)||c.client.toLowerCase().includes(searchTerm));
  return `<div class="card"><table>
    <thead><tr><th>Name</th><th>Company</th><th>Role</th><th>Email</th><th>Phone</th><th>Last contact</th><th></th></tr></thead>
    <tbody>${f.length?f.map(c=>`<tr class="row-link" onclick="openContact(${c.id})">
      <td><div style="display:flex;align-items:center;gap:9px"><div class="avatar ${avC(c.name)}">${ini(c.name)}</div><strong>${esc(c.name)}</strong></div></td>
      <td style="color:var(--text2)">${esc(c.client)}</td>
      <td style="color:var(--text2)">${esc(c.role)}</td>
      <td style="font-size:12px;color:var(--df-red)">${esc(c.email)}</td>
      <td style="font-size:12px">${esc(c.phone)}</td>
      <td style="font-size:11px;color:var(--text3)">${esc(c.lastContact)}</td>
      <td onclick="event.stopPropagation()"><div class="actions-cell">
        <button class="btn btn-sm btn-icon" onclick="openEditModal('contact',${c.id})" title="Edit">&#9998;</button>
        <button class="btn btn-sm btn-icon btn-danger" onclick="confirmDelete('contact',${c.id},'${esc(c.name)}')" title="Delete">&#128465;</button>
      </div></td>
    </tr>`).join(''):`<tr><td colspan="7" style="text-align:center;color:var(--text3);padding:24px">No contacts found.</td></tr>`}</tbody>
  </table></div>`;
}

// ─── About ────────────────────────────────────────────────────────────────────
function renderAbout(){
  const stored=localStorage.getItem(LS_KEY);
  const size=stored?new Blob([stored]).size:0;
  const fmt=size>1024?(size/1024).toFixed(1)+' KB':size+' B';
  return `<div style="max-width:720px">
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:0 10px 10px 0;border-left:4px solid var(--df-red);padding:18px 20px;margin-bottom:16px">
      <div style="font-size:15px;font-weight:600;color:var(--text);margin-bottom:6px">SD-TA-002 — Customer Support Provision for the ICT Professional</div>
      <p style="font-size:13px;color:var(--text2);line-height:1.6">This CRM is a practical training tool set in the context of <strong>Fix-It Technology Ltd</strong>, an MSP supporting 20+ small businesses across Ireland. Use it to explore how CRM systems support real-world IT support operations.</p>
    </div>
    <div class="about-panel">
      <div class="about-section"><div class="about-section-title">Dashboard</div>
        <p>Live overview of the client base, open tickets, and support level distribution. The bar charts update as you add, edit, or delete records.</p>
        <div style="margin-top:8px"><span class="lo-tag">LO1</span><span class="lo-tag">LO4</span><span class="lo-tag">LO6</span></div>
      </div>
      <div class="about-section"><div class="about-section-title">Clients</div>
        <p>Stores organisational records for each supported business. You can <strong>create</strong>, <strong>view</strong>, <strong>edit</strong>, and <strong>delete</strong> client records. Each record links to the client's ticket history.</p>
        <div style="margin-top:8px"><span class="lo-tag">LO1</span><span class="lo-tag">LO6</span></div>
      </div>
      <div class="about-section"><div class="about-section-title">Tickets</div>
        <p>Full CRUD on support tickets. Filter by status and support level. Click any ticket to open its detail panel, where you can view details and log interaction notes — simulating the notes an analyst records during a remote support session.</p>
        <div style="margin-top:8px"><span class="lo-tag">LO4</span><span class="lo-tag">LO5</span><span class="lo-tag">LO6</span></div>
      </div>
      <div class="about-section"><div class="about-section-title">Contacts</div>
        <p>Individual contact records within client organisations. Maintaining accurate contacts is essential for efficient remote support and account management.</p>
        <div style="margin-top:8px"><span class="lo-tag">LO1</span><span class="lo-tag">LO5</span><span class="lo-tag">LO6</span></div>
      </div>
      <div class="about-section"><div class="about-section-title">Support levels</div>
        ${Object.entries(LEVEL_META).map(([k,v])=>`<div style="display:flex;gap:10px;margin-bottom:10px;align-items:flex-start">
          <span class="badge b-${k.toLowerCase()}" style="flex-shrink:0;margin-top:2px">${k}</span>
          <div style="font-size:13px;color:var(--text2);line-height:1.5">${v.desc}</div>
        </div>`).join('')}
        <div style="margin-top:4px"><span class="lo-tag">LO4</span></div>
      </div>
      <div class="about-section"><div class="about-section-title">GDPR considerations</div>
        <p>This CRM stores personal data — names, email addresses, phone numbers, and interaction histories. Consider: who should have access? How long should records be retained? What happens when a client relationship ends? These are real obligations under GDPR that any support analyst must be aware of.</p>
        <div style="margin-top:8px"><span class="lo-tag">LO5</span></div>
      </div>
      <div class="about-section"><div class="about-section-title">Using this tool for Task 7</div>
        <p>Reference your experience using this CRM to support your Task 7 written answer. You can describe specific features — the dashboard, ticket management, interaction logging, contact records, and level classification — as concrete examples of CRM functionality and the benefits they provide to an organisation like Fix-It Technology Ltd.</p>
        <div style="margin-top:8px"><span class="lo-tag">LO6</span></div>
      </div>
    </div>

    <div class="storage-info">
      <strong>Data persistence</strong> — All changes you make (new records, edits, deletions, interaction notes) are automatically saved to your browser's <code>localStorage</code>. Your data will still be here the next time you open this file in the same browser.<br>
      <span style="color:var(--text3)">Current storage used: <strong style="color:var(--text)">${fmt}</strong></span>
    </div>

    <div class="reset-zone">
      <div class="reset-zone-title">&#9888; Reset to original data</div>
      <p>This will permanently delete all changes you have made — including any records you have created, edited, or deleted — and restore the original 8 clients, 11 tickets, and 5 contacts. This cannot be undone.</p>
      <button class="btn btn-danger" onclick="confirmReset()">Reset all data to defaults</button>
    </div>

    <div style="background:var(--surface2);border-radius:8px;padding:12px 16px;font-size:12px;color:var(--text3)">
      Developed by <strong style="color:var(--text2)">DevForge</strong> for use in ICT apprenticeship training — SD-TA-002 module resource. All client data is fictional and for training purposes only.
    </div>
  </div>`;
}

// ─── Detail panels ────────────────────────────────────────────────────────────
function openClient(id){
  const c=CLIENTS.find(x=>x.id===id);if(!c)return;
  const tks=TICKETS.filter(t=>t.client===c.name);
  document.getElementById('panel-title').textContent=c.name;
  document.getElementById('panel-body').innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
      <div class="avatar ${avC(c.name)}" style="width:40px;height:40px;font-size:14px;font-weight:600">${ini(c.name)}</div>
      <div><div style="font-weight:600;font-size:15px">${esc(c.name)}</div><div style="font-size:11px;color:var(--text3);margin-top:2px">${esc(c.sector)} &middot; ${esc(c.county)}</div></div>
    </div>
    <div style="display:flex;gap:6px;margin-bottom:14px">
      <button class="btn btn-sm" onclick="openEditModal('client',${c.id})">&#9998; Edit</button>
      <button class="btn btn-sm btn-danger" onclick="confirmDelete('client',${c.id},'${esc(c.name)}')">&#128465; Delete</button>
    </div>
    <div class="tabs"><div class="tab active" onclick="sTab(this,'ci')">Info</div><div class="tab" onclick="sTab(this,'ct')">Tickets (${tks.length})</div></div>
    <div id="ci">
      <div class="fl"><div class="fl-label">Primary contact</div><div class="fl-val">${esc(c.contact)}</div></div>
      <div class="fl"><div class="fl-label">Email</div><div class="fl-val" style="color:var(--df-red)">${esc(c.email)}</div></div>
      <div class="fl"><div class="fl-label">Phone</div><div class="fl-val">${esc(c.phone)}</div></div>
      <div class="fl"><div class="fl-label">Service tier</div><div class="fl-val">${esc(c.tier)}</div></div>
      <div class="fl"><div class="fl-label">Client since</div><div class="fl-val">${esc(c.since)}</div></div>
      <div class="fl"><div class="fl-label">Status</div><div class="fl-val"><span class="badge ${c.status==='Active'?'b-resolved':'b-inactive'}">${esc(c.status)}</span></div></div>
    </div>
    <div id="ct" style="display:none">${tks.length?tks.map(t=>`<div class="log-item">
      <div class="log-meta">${esc(t.id)} &nbsp;<span class="badge b-${t.level.toLowerCase()}">${t.level}</span>&nbsp;<span class="badge b-${t.status.toLowerCase()}">${t.status}</span></div>
      <div class="log-note" style="margin-top:4px">${esc(t.subject)}</div>
      <div style="font-size:10px;color:var(--text3);margin-top:3px">${esc(t.date)}</div>
    </div>`).join(''):'<div style="font-size:13px;color:var(--text3);padding:8px 0">No tickets on record.</div>'}</div>`;
  document.getElementById('detail-panel').classList.add('open');
}

function openTicketById(id){const t=TICKETS.find(x=>x.id===id);if(t)openTicket(t);}

function openTicket(t){
    const meta=LEVEL_META[t.level]||LEVEL_META.L1;
    const levels=['L0','L1','L2','L3','L4'];
    const atMaxLevel=levels.indexOf(t.level)>=levels.length-1;
    const isResolved=t.status==='Resolved';

    document.getElementById('panel-title').textContent=t.id;
    document.getElementById('panel-body').innerHTML=`
    <div class="fl"><div class="fl-label">Subject</div><div class="fl-val" style="font-weight:600;font-size:14px">${esc(t.subject)}</div></div>
    <div style="display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap">
        <button class="btn btn-sm ${isResolved?'escalate-disabled':''}"
            onclick="${isResolved?'':(`openEditModal('ticket','${esc(t.id)}')`)}"
            title="${isResolved?'Cannot edit a resolved ticket':'Edit ticket'}">
            &#9998; Edit
        </button>
        <button class="btn btn-sm escalate-btn ${(atMaxLevel||isResolved)?'escalate-disabled':''}"
            onclick="${(atMaxLevel||isResolved)?'':(`openEscalateModal('${esc(t.id)}')`)}"
            title="${isResolved?'Cannot escalate a resolved ticket':atMaxLevel?'Already at maximum support level (L4)':'Escalate to next support level'}">
            &#8679; Escalate
        </button>
        <button class="btn btn-sm ${t.satisfaction?'escalate-disabled':t.status!=='Resolved'?'escalate-disabled':''}"
            onclick="${t.satisfaction?'':t.status==='Resolved'?`openSatisfactionModal('${esc(t.id)}')`:''}"
            title="${t.satisfaction?`Already rated ${t.satisfaction}/5 — ${starDesc(t.satisfaction)}`:t.status!=='Resolved'?'Only available on resolved tickets':'Log customer satisfaction rating'}">
            &#9733; ${t.satisfaction?`${t.satisfaction}/5`:'CSAT'}
        </button>
        ${isResolved?`
            <button class="btn btn-sm" style="background:#E1F5EE;color:#064030;border-color:#5DCAA5"
                onclick="reopenTicket('${esc(t.id)}')"
                title="Reopen this ticket">
                &#8635; Reopen
            </button>`:''
        }
    </div>
    <div class="level-box" style="background:${meta.color}14;border-left:3px solid ${meta.color}">
      <div style="font-size:11px;font-weight:700;color:${meta.color};margin-bottom:4px">${meta.label}</div>
      <div style="font-size:12px;color:var(--text2);line-height:1.55">${meta.desc}</div>
    </div>
    <div class="tabs"><div class="tab active" onclick="sTab(this,'ti')">Details</div><div class="tab" onclick="sTab(this,'tn')">Interaction log</div></div>
    <div id="ti">
      <div class="fl"><div class="fl-label">Client</div><div class="fl-val">${esc(t.client)}</div></div>
      <div class="fl"><div class="fl-label">Priority</div><div class="fl-val"><span class="badge ${pCls(t.priority)}">${t.priority}</span></div></div>
      <div class="fl"><div class="fl-label">Status</div><div class="fl-val"><span class="badge b-${t.status.toLowerCase()}">${t.status}</span></div></div>
      <div class="fl"><div class="fl-label">Assigned analyst</div><div class="fl-val">${esc(t.analyst)}</div></div>
      <div class="fl"><div class="fl-label">Date raised</div><div class="fl-val">${esc(t.date)}</div></div>
    </div>
    <div id="tn" style="display:none">
      <div id="notes-list">${t.notes.map((n,j)=>`<div class="log-item ${n.startsWith('[ESCALATION')?'escalation-log':''}"><div class="log-meta">Entry ${j+1}</div><div class="log-note">${esc(n)}</div></div>`).join('')}</div>
      <div style="margin-top:12px">
        <textarea id="new-note" style="width:100%;padding:8px;border:1px solid var(--border2);border-radius:7px;font-size:12px;background:var(--surface2);color:var(--text);font-family:inherit;resize:vertical;height:70px;outline:none" placeholder="Add interaction note…"></textarea>
        <button class="btn btn-brand" style="margin-top:6px;font-size:12px;padding:6px 14px" onclick="addNote('${esc(t.id)}')">Log note</button>
      </div>
    </div>`;
  document.getElementById('detail-panel').classList.add('open');
}

function reopenTicket(tid){
  const t=TICKETS.find(x=>x.id===tid);
  if(!t)return;
  t.status='Open';
  t.notes.push(`[REOPENED] ${today()} — Ticket reopened by J. Murphy.`);
  saveToStorage();
  render();
  openTicket(t);
}

function openContact(id){
  const c=CONTACTS.find(x=>x.id===id);if(!c)return;
  document.getElementById('panel-title').textContent=c.name;
  document.getElementById('panel-body').innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
      <div class="avatar ${avC(c.name)}" style="width:40px;height:40px;font-size:14px;font-weight:600">${ini(c.name)}</div>
      <div><div style="font-weight:600;font-size:15px">${esc(c.name)}</div><div style="font-size:11px;color:var(--text3);margin-top:2px">${esc(c.role)}</div></div>
    </div>
    <div style="display:flex;gap:6px;margin-bottom:14px">
      <button class="btn btn-sm" onclick="openEditModal('contact',${c.id})">&#9998; Edit</button>
      <button class="btn btn-sm btn-danger" onclick="confirmDelete('contact',${c.id},'${esc(c.name)}')">&#128465; Delete</button>
    </div>
    <div class="fl"><div class="fl-label">Company</div><div class="fl-val">${esc(c.client)}</div></div>
    <div class="fl"><div class="fl-label">Email</div><div class="fl-val" style="color:var(--df-red)">${esc(c.email)}</div></div>
    <div class="fl"><div class="fl-label">Phone</div><div class="fl-val">${esc(c.phone)}</div></div>
    <div class="fl"><div class="fl-label">Last contacted</div><div class="fl-val">${esc(c.lastContact)}</div></div>`;
  document.getElementById('detail-panel').classList.add('open');
}

function addNote(tid){
  const ta=document.getElementById('new-note');
  if(!ta||!ta.value.trim())return;
  const t=TICKETS.find(x=>x.id===tid);if(!t)return;
  t.notes.push(ta.value.trim());
  saveToStorage();
  const nl=document.getElementById('notes-list');
  if(nl)nl.innerHTML=t.notes.map((n,j)=>`<div class="log-item"><div class="log-meta">Entry ${j+1}</div><div class="log-note">${esc(n)}</div></div>`).join('');
  ta.value='';
}

function sTab(el,show){
  el.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  const prefix=show[0];
  document.querySelectorAll('[id]').forEach(d=>{if(d.id.length===2&&d.id[0]===prefix)d.style.display='none'});
  const target=document.getElementById(show);if(target)target.style.display='block';
}
function closePanel(){document.getElementById('detail-panel').classList.remove('open')}

// ─── Create modal ─────────────────────────────────────────────────────────────
function openCreateModal(){
  modalMode='create';editId=null;
  modalType=currentView==='tickets'?'ticket':currentView==='contacts'?'contact':'client';
  const titles={client:'Add new client',ticket:'Log new ticket',contact:'Add new contact'};
  document.getElementById('modal-title').textContent=titles[modalType];
  document.getElementById('modal-sub').textContent='';
  document.getElementById('modal-save-btn').textContent='Save record';
  document.getElementById('modal-body').innerHTML=createForm(modalType,null);
  document.getElementById('modal-overlay').classList.add('open');
}

function openEditModal(type,id){
  modalMode='edit';modalType=type;editId=id;
  const titles={client:'Edit client',ticket:'Edit ticket',contact:'Edit contact'};
  document.getElementById('modal-title').textContent=titles[type];
  document.getElementById('modal-save-btn').textContent='Save changes';
  let record=null;
  if(type==='client')record=CLIENTS.find(x=>x.id===id);
  else if(type==='ticket')record=TICKETS.find(x=>x.id===id);
  else record=CONTACTS.find(x=>x.id===id);
  document.getElementById('modal-sub').textContent=type==='ticket'?`Editing: ${record?record.id:''}`:'' ;
  document.getElementById('modal-body').innerHTML=createForm(type,record);
  document.getElementById('modal-overlay').classList.add('open');
}

function createForm(type,rec){
  const clientOpts=CLIENTS.map(c=>`<option${rec&&rec.client===c.name?' selected':''}>${esc(c.name)}</option>`).join('');
  if(type==='client') return `
    <div class="ff"><label>Company name</label><input type="text" id="m-name" value="${rec?esc(rec.name):''}" placeholder="e.g. Athlone Software Ltd"></div>
    <div class="ff"><label>Sector</label><input type="text" id="m-sector" value="${rec?esc(rec.sector):''}" placeholder="e.g. Technology"></div>
    <div class="ff"><label>County</label><input type="text" id="m-county" value="${rec?esc(rec.county):''}" placeholder="e.g. Roscommon"></div>
    <div class="ff"><label>Primary contact name</label><input type="text" id="m-contact" value="${rec?esc(rec.contact):''}"></div>
    <div class="ff"><label>Email</label><input type="email" id="m-email" value="${rec?esc(rec.email):''}"></div>
    <div class="ff"><label>Phone</label><input type="tel" id="m-phone" value="${rec?esc(rec.phone):''}"></div>
    <div class="ff"><label>Service tier</label><select id="m-tier">${['Basic','Standard','Premium'].map(t=>`<option${rec&&rec.tier===t?' selected':''}>${t}</option>`).join('')}</select></div>
    <div class="ff"><label>Status</label><select id="m-status">${['Active','Inactive'].map(s=>`<option${rec&&rec.status===s?' selected':''}>${s}</option>`).join('')}</select></div>
    <div class="ff"><label>Client since (year)</label><input type="text" id="m-since" value="${rec?esc(rec.since):new Date().getFullYear()}" placeholder="e.g. 2023"></div>`;
  if(type==='ticket') return `
    <div class="ff"><label>Client</label><select id="m-client">${clientOpts}</select></div>
    <div class="ff"><label>Subject / issue description</label><input type="text" id="m-subject" value="${rec?esc(rec.subject):''}" placeholder="Brief description"></div>
    <div class="ff"><label>Support level</label><select id="m-level">${['L0','L1','L2','L3','L4'].map(l=>`<option${rec&&rec.level===l?' selected':''}>${l}</option>`).join('')}</select></div>
    <div class="ff"><label>Priority</label><select id="m-priority">${['Low','Medium','High','Critical'].map(p=>`<option${rec&&rec.priority===p?' selected':''}>${p}</option>`).join('')}</select></div>
    <div class="ff"><label>Status</label><select id="m-status">${['Open','Pending','Resolved'].map(s=>`<option${rec&&rec.status===s?' selected':''}>${s}</option>`).join('')}</select></div>
    <div class="ff"><label>Assigned analyst</label><select id="m-analyst">${ANALYSTS.map(a=>`<option${rec&&rec.analyst===a?' selected':''}>${esc(a)}</option>`).join('')}</select></div>`;
  return `
    <div class="ff"><label>Full name</label><input type="text" id="m-name" value="${rec?esc(rec.name):''}"></div>
    <div class="ff"><label>Company</label><select id="m-client">${clientOpts}</select></div>
    <div class="ff"><label>Role / job title</label><input type="text" id="m-role" value="${rec?esc(rec.role):''}" placeholder="e.g. IT Manager"></div>
    <div class="ff"><label>Email</label><input type="email" id="m-email" value="${rec?esc(rec.email):''}"></div>
    <div class="ff"><label>Phone</label><input type="tel" id="m-phone" value="${rec?esc(rec.phone):''}"></div>`;
}

function openEscalateModal(tid) {
  const t = TICKETS.find(x => x.id === tid);
  if (!t) return;

  const levels = ['L0', 'L1', 'L2', 'L3', 'L4'];
  const currentIndex = levels.indexOf(t.level);

  if (currentIndex >= levels.length - 1) return; // already at L4

  const nextLevel = levels[currentIndex + 1];
  const meta = LEVEL_META[nextLevel];

  modalMode = 'escalate';
  modalType = 'ticket';
  editId = tid;

  document.getElementById('modal-title').textContent = 'Escalate ticket';
  document.getElementById('modal-sub').textContent = `${tid} — escalating from ${t.level} to ${nextLevel}`;
  document.getElementById('modal-save-btn').textContent = 'Confirm escalation';
  document.getElementById('modal-body').innerHTML = `
    <div style="background:${meta.color}14;border-left:3px solid ${meta.color};border-radius:0 8px 8px 0;padding:10px 12px;margin-bottom:14px">
      <div style="font-size:11px;font-weight:700;color:${meta.color};margin-bottom:3px">
        Escalating to ${meta.label}
      </div>
      <div style="font-size:12px;color:var(--text2);line-height:1.5">${meta.desc}</div>
    </div>
    <div class="ff">
      <label>Reason for escalation</label>
      <textarea id="m-escalate-reason" rows="4"
        placeholder="Describe why this ticket is being escalated and what has already been attempted…"
        style="resize:vertical"></textarea>
    </div>
    <div class="ff">
      <label>Escalating analyst</label>
      <select id="m-escalate-analyst">
        ${ANALYSTS.map(a => `<option>${esc(a)}</option>`).join('')}
      </select>
    </div>`;

  document.getElementById('modal-overlay').classList.add('open');
}

function executeEscalation() {
  const t = TICKETS.find(x => x.id === editId);
  if (!t) return;

  const levels = ['L0', 'L1', 'L2', 'L3', 'L4'];
  const currentIndex = levels.indexOf(t.level);
  if (currentIndex >= levels.length - 1) return;

  const prevLevel = t.level;
  const nextLevel = levels[currentIndex + 1];
  const reason = g('m-escalate-reason') || 'No reason provided.';
  const analyst = g('m-escalate-analyst') || 'J. Murphy';
  const timestamp = today();

  t.level = nextLevel;
  t.status = 'Pending';
  t.analyst = analyst;
  t.notes.push(
    `[ESCALATION ${prevLevel} → ${nextLevel}] ${timestamp} — Escalated by ${analyst}. Reason: ${reason}`
  );

  saveToStorage();
  closeModal();
  openTicket(t);
  render();
}

function openSatisfactionModal(tid) {
  const t = TICKETS.find(x => x.id === tid);
  if (!t) return;

  modalMode = 'satisfaction';
  editId = tid;

  document.getElementById('modal-title').textContent = 'Log customer satisfaction';
  document.getElementById('modal-sub').textContent = `${tid} — ${t.subject}`;
  document.getElementById('modal-save-btn').textContent = 'Save rating';

  const current = t.satisfaction || 0;

  document.getElementById('modal-body').innerHTML = `
    <p style="font-size:13px;color:var(--text2);line-height:1.6;margin-bottom:16px">
      Record the customer's satisfaction with how this ticket was handled.
      This feeds into the organisation's overall support quality metrics.
    </p>
    <div class="ff">
      <label>Customer satisfaction rating</label>
      <div class="stars" id="star-rating">
        ${[1,2,3,4,5].map(i => `
          <span class="star ${current >= i ? 'active' : ''}"
            data-val="${i}"
            onclick="setStar(${i})"
            onmouseover="hoverStar(${i})"
            onmouseout="resetStars()">&#9733;</span>
        `).join('')}
      </div>
      <input type="hidden" id="m-satisfaction" value="${current}">
      <div id="star-desc" style="font-size:12px;color:var(--text3);margin-top:4px;min-height:18px">
        ${current ? starDesc(current) : 'Click a star to rate'}
      </div>
    </div>
    <div class="ff">
      <label>Feedback notes (optional)</label>
      <textarea id="m-sat-notes" rows="3"
        placeholder="Any specific feedback from the customer…"
        style="resize:vertical">${t.satisfactionNote || ''}</textarea>
    </div>`;

  document.getElementById('modal-overlay').classList.add('open');
}

function setStar(val) {
  document.getElementById('m-satisfaction').value = val;
  document.getElementById('star-desc').textContent = starDesc(val);
  renderStars(val);
}

function hoverStar(val) { renderStars(val); }

function resetStars() {
  const current = parseInt(document.getElementById('m-satisfaction').value) || 0;
  renderStars(current);
}

function renderStars(val) {
  document.querySelectorAll('#star-rating .star').forEach(s => {
    s.classList.toggle('active', parseInt(s.dataset.val) <= val);
  });
}

function starDesc(val) {
  return ['', 'Very dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very satisfied'][val] || '';
}

function executeSatisfaction() {
  const t = TICKETS.find(x => x.id === editId);
  if (!t) return;

  const rating = parseInt(g('m-satisfaction')) || 0;
  if (!rating) {
    document.getElementById('star-desc').textContent = 'Please select a rating before saving.';
    document.getElementById('star-desc').style.color = 'var(--df-red)';
    return;
  }

  const notes = g('m-sat-notes');
  t.satisfaction = rating;
  t.satisfactionNote = notes;

  const entry = `[SATISFACTION ${rating}/5 — ${starDesc(rating)}]${notes ? ' Customer note: ' + notes : ''}`;
  t.notes.push(entry);

  saveToStorage();
  closeModal();
  render();
  openTicket(t);
}

function g(id){const el=document.getElementById(id);return el?el.value.trim():'';}

function saveModal(){
    if (modalMode === 'escalate') {
        executeEscalation();
        return;
    }

    if (modalMode === 'satisfaction') {
        executeSatisfaction();
        return;
    }

  if(modalMode==='create'){
    if(modalType==='client'){
      CLIENTS.push({id:nextId(CLIENTS),name:g('m-name')||'New Client',sector:g('m-sector')||'—',county:g('m-county')||'—',contact:g('m-contact')||'—',email:g('m-email')||'—',phone:g('m-phone')||'—',tier:g('m-tier'),status:g('m-status')||'Active',since:g('m-since')||String(new Date().getFullYear())});
    } else if(modalType==='ticket'){
      TICKETS.unshift({id:nextTktId(),client:g('m-client'),subject:g('m-subject')||'New ticket',level:g('m-level'),status:g('m-status'),priority:g('m-priority'),analyst:g('m-analyst')||'J. Murphy',date:today(),notes:['Ticket created.']});
    } else {
      CONTACTS.push({id:nextId(CONTACTS),client:g('m-client'),name:g('m-name')||'New Contact',role:g('m-role')||'—',email:g('m-email')||'—',phone:g('m-phone')||'—',lastContact:today()});
    }
  } else {
    if(modalType==='client'){
      const c=CLIENTS.find(x=>x.id===editId);
      if(c){c.name=g('m-name')||c.name;c.sector=g('m-sector')||c.sector;c.county=g('m-county')||c.county;c.contact=g('m-contact')||c.contact;c.email=g('m-email')||c.email;c.phone=g('m-phone')||c.phone;c.tier=g('m-tier');c.status=g('m-status');c.since=g('m-since')||c.since;}
    } else if(modalType==='ticket'){
      const t=TICKETS.find(x=>x.id===editId);
      if(t){t.client=g('m-client')||t.client;t.subject=g('m-subject')||t.subject;t.level=g('m-level');t.priority=g('m-priority');t.status=g('m-status');t.analyst=g('m-analyst');}
    } else {
      const c=CONTACTS.find(x=>x.id===editId);
      if(c){c.name=g('m-name')||c.name;c.client=g('m-client')||c.client;c.role=g('m-role')||c.role;c.email=g('m-email')||c.email;c.phone=g('m-phone')||c.phone;}
    }
  }
  saveToStorage();closeModal();closePanel();render();
}
function closeModal(){document.getElementById('modal-overlay').classList.remove('open')}

// ─── Delete confirmation ───────────────────────────────────────────────────────
let pendingDelete={type:null,id:null};
function confirmDelete(type, id, name){
  if(type==='client'){
    const blocked=TICKETS.filter(t=>t.client===name&&(t.status==='Open'||t.status==='Pending'));
    if(blocked.length){
      document.getElementById('confirm-title').textContent='Cannot delete client';
      document.getElementById('confirm-msg').innerHTML=`
        <strong>${esc(name)}</strong> has <strong>${blocked.length} open or pending ticket${blocked.length>1?'s':''}</strong> 
        that must be resolved or closed before this client can be removed.`;
      document.getElementById('confirm-ok-btn').style.display='none';
      const overlay=document.getElementById('confirm-overlay');
      overlay.classList.add('open');
      return;
    }
  }
  pendingDelete={type,id};
  document.getElementById('confirm-title').textContent='Delete '+type+'?';
  document.getElementById('confirm-msg').innerHTML=`You are about to permanently delete <strong>"${esc(name)}"</strong>. This cannot be undone.`;
  document.getElementById('confirm-ok-btn').style.display='';
  document.getElementById('confirm-ok-btn').onclick=executeDelete;
  document.getElementById('confirm-overlay').classList.add('open');
}

function executeDelete(){
  const{type,id}=pendingDelete;
  if(type==='client')CLIENTS=CLIENTS.filter(x=>x.id!==id);
  else if(type==='ticket')TICKETS=TICKETS.filter(x=>x.id!==id);
  else CONTACTS=CONTACTS.filter(x=>x.id!==id);
  saveToStorage();closeConfirm();closePanel();render();
}

function closeConfirm(){
    document.getElementById('confirm-overlay').classList.remove('open');
    document.getElementById('confirm-ok-btn').style.display='';
    pendingDelete={type:null,id:null};
}

// ─── Reset ────────────────────────────────────────────────────────────────────
function confirmReset(){
  document.getElementById('confirm-title').textContent='Reset all data?';
  document.getElementById('confirm-msg').innerHTML='This will restore the original 8 clients, 11 tickets, and 5 contacts, and <strong>permanently delete all changes</strong> you have made. This cannot be undone.';
  document.getElementById('confirm-ok-btn').textContent='Yes, reset everything';
  document.getElementById('confirm-ok-btn').onclick=executeReset;
  document.getElementById('confirm-overlay').classList.add('open');
}
function executeReset(){
  resetToSeed();closeConfirm();closePanel();
  document.getElementById('confirm-ok-btn').textContent='Delete';
  document.getElementById('confirm-ok-btn').onclick=executeDelete;
  render();
}

// ─── Keyboard ─────────────────────────────────────────────────────────────────
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(document.getElementById('confirm-overlay').classList.contains('open'))closeConfirm();
    else if(document.getElementById('modal-overlay').classList.contains('open'))closeModal();
    else closePanel();
  }
});

// ─── Init ─────────────────────────────────────────────────────────────────────
initData();
render();