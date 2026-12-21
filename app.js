const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LV=['Foundation','Intermediate','Advanced','Interview-ready'],BD=['Bronze','Silver','Gold','Platinum'],BI=['🥉','🥈','🥇','💎'];
const Q=new URLSearchParams(location.search);
const tok=()=>{try{return localStorage.getItem('pw_t')}catch(e){return null}};
async function api(p,o={}){const r=await fetch('/api'+p,{method:o.method||(o.body?'POST':'GET'),headers:{'Content-Type':'application/json',...(tok()?{Authorization:'Bearer '+tok()}:{})},body:o.body?JSON.stringify(o.body):undefined});
 const j=await r.json().catch(()=>({}));if(!r.ok){if(r.status==401)try{localStorage.removeItem('pw_t')}catch(e){}throw new Error(typeof j.detail=='string'?j.detail:'Something went wrong')}return j}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}
function logout(){try{localStorage.removeItem('pw_t')}catch(e){}location.href='index.html'}
const home=u=>u?(u.role=='student'?'dashboard.html':'r-overview.html'):'auth.html';
async function boot(role){let u=null;try{if(tok())u=await api('/me')}catch(e){}
 const th=(()=>{try{return localStorage.getItem('th')}catch(e){}})();if(th)document.documentElement.dataset.theme=th;
 if(role&&!u){location.href='auth.html?next='+encodeURIComponent(location.pathname.split('/').pop()+location.search);return new Promise(()=>{})}
 if(role&&role!='any'&&u.role!=role){location.href=home(u);return new Promise(()=>{})}
 nav(u);footer();return u}
function nav(u){const c=location.pathname.split('/').pop()||'index.html',h=$('#nav');h.className='top';
 const S=[['dashboard.html','Dashboard'],['roadmap.html','Roadmap'],['practice.html','Practice'],['interview.html','Interview'],['mentor.html','Mentor'],['jobs.html','Jobs']],M=[['resume.html','Resume review'],['certificates.html','Certificates'],['leaderboard.html','Leaderboard'],['verify.html','Verify a certificate']],
 R=[['r-overview.html','Overview'],['candidates.html','Candidates'],['post-job.html','Jobs'],['applications.html','Applications'],['verify.html','Verify']],P=[['index.html','Home'],['verify.html','Verify a certificate']];
 const L=a=>a.map(([x,t])=>`<a href="${x}"${x==c?' aria-current="page"':''}>${t}</a>`).join('');
 h.innerHTML=`<a class="logo" href="${u?home(u):'index.html'}">◆ Pathwise</a><button class="burger" aria-label="Menu">☰</button><nav>${u?(u.role=='student'?L(S)+`<details class="more"><summary>More ▾</summary><div>${L(M)}</div></details>`:L(R)):L(P)}</nav>
 <div class="hr"><button class="icon" id="th" aria-label="Toggle theme">◐</button>${u?`<span class="chip2">${esc(u.name.split(' ')[0])}</span><button class="btn alt sm" onclick="logout()">Sign out</button>`:'<a class="btn alt sm" href="auth.html">Sign in</a><a class="btn sm" href="auth.html?mode=register">Get started</a>'}</div>`;
 $('.burger').onclick=()=>h.classList.toggle('open');
 $('#th').onclick=()=>{const r=document.documentElement,d=(r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))=='dark'?'light':'dark';r.dataset.theme=d;try{localStorage.setItem('th',d)}catch(e){}}}
function footer(){document.body.insertAdjacentHTML('beforeend','<footer class="foot"><div><a class="logo" href="index.html" style="color:var(--ink)">◆ Pathwise</a><p class="mut">Interview preparation for engineers, and a hiring platform for the people who prepare well.</p></div><div><b>Students</b><a href="roadmap.html">Roadmaps</a><a href="practice.html">Practice</a><a href="interview.html">Video interview</a></div><div><b>Career</b><a href="resume.html">Resume review</a><a href="jobs.html">Jobs</a><a href="certificates.html">Certificates</a></div><div><b>Recruiters</b><a href="r-overview.html">Recruiter portal</a><a href="candidates.html">Find talent</a><a href="verify.html">Verify a certificate</a></div></footer>')}
let _D;async function domains(){return _D||(_D=await api('/domains'))}
function domChips(el,list,cur,cb){el.innerHTML=list.map(d=>`<button class="chip${d.id==cur?' on':''}" data-d="${d.id}">${d.icon} ${d.name}</button>`).join('');el.onclick=e=>{const b=e.target.closest('[data-d]');if(b){cb(b.dataset.d);domChips(el,list,b.dataset.d,cb)}}}
