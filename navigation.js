'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const projects=[
{id:'cortex',name:'Cortex Spaces',type:'01 / VENTURE · AI',art:'network',summary:'A shared AI map for research labs and technical teams.',body:'Co-founded a collaborative AI platform centered on shared conversations and source-cited retrieval. Built full-stack application functionality using cloud services and LLM APIs. Led outreach to more than 700 research and startup contacts, securing meetings and pilot partnerships with 5+ labs (résumé figures).',stack:'AI · Retrieval · Full-stack development',links:[['Visit Cortex','https://cortexspaces.com/']]},
{id:'hytech',name:'HyTech Racing',type:'02 / FORMULA SAE ELECTRIC',art:'wing',summary:'Aerodynamics, composites and the engineering of an electric race car.',body:'On the composites and aerodynamics subteams, I work on carbon-fiber fabrication, mold preparation, layup, vacuum bagging and finishing. My work includes front-wing iterations in CATIA, engineering drawings and Simcenter CFD. My résumé reports team design iterations with approximately 3% lower drag and 6% greater downforce; these are team contributions, not individual results.',stack:'CATIA · Simcenter · Carbon fiber',links:[['Team website','https://hytechracing.gatech.edu/']]},
{id:'hexam',name:'Hexam',type:'03 / OPTIMIZATION',art:'schedule',summary:'Making final-exam schedules work better for students.',body:'A hackathon proof of concept that reassigns Georgia Tech final-exam groups to 21 official periods. Uses a Kempe-chain search and OR-Tools CP-SAT with an independent Python evaluator. The solver and evaluator have different jobs: one proposes a schedule, and the other scores it against the same students and constraints. Uses 1,000 synthetic students and public course data, not actual student records or an official registrar system.',stack:'Python · OR-Tools · FastAPI · React',links:[['Project repository','https://github.com/RishabhK12/Hexam']]},
{id:'chassis',name:'Chassis FEA',type:'04 / COMPUTATIONAL MECHANICS',art:'frame',summary:'A beam-element solver for tubular Formula SAE structures.',body:'Developed a 3D beam-element finite-element analysis engine in Python and MATLAB for stress, displacement, safety factor and torsional stiffness. Compared solver results against analytical solutions and examined mass–stiffness tradeoffs.',stack:'Python · MATLAB · FEA'},
{id:'dimple',name:'The dimple effect',type:'05 / HKU RESEARCH',art:'flow',summary:'University of Hong Kong · dimple aerodynamics, automotive surfaces and CFD.',body:'Explored circular, triangular and hexagonal dimples on automotive bodies using SolidWorks and ANSYS Fluent. The research design compares shape, depth and density under controlled Reynolds-number conditions, measuring drag coefficient and pressure distributions. The study documents the comparison method. A final ranking of the geometries is still open.',stack:'ANSYS Fluent · SolidWorks · CFD'},
{id:'flowprint',name:'FLOWPRINT',type:'06 / TRADING@GT RESEARCH',art:'chart',summary:'Pressure–response divergence in Nasdaq-100 futures.',body:'A Python research notebook examining executed NQZ6 trades. Engineers 42 candidate features, compares six prespecified model candidates and uses whole-day chronological train, validation and holdout splits. Tests whether strong trade imbalance with weak price response predicts lower subsequent flow-aligned returns. This is research, not a live trading signal; the notebook explicitly warns that three holdout dates are insufficient for strong inference.',stack:'Python · LightGBM · Statistical research'}];

projects.push(
{id:'wake',name:'Formula SAE Aero Wake Simulator',type:'07 / VEHICLE DYNAMICS',art:'flow',summary:'An interactive reduced-order wake and vehicle-following simulator.',body:'The prototype visualizes 2D and 3D wake fields and explores speed, longitudinal gap, lateral offset, yaw, aerodynamic balance, tire normal loads and estimated grip. The interface includes parametric studies, optimization and validation views. Its displayed outputs are illustrative model estimates, not measured race-car data or validated CFD.',stack:'Reduced-order modeling · Vehicle dynamics · Visualization'},
{id:'alpha',name:'Alpha Event Engine',type:'08 / QUANTITATIVE SOFTWARE',art:'chart',summary:'A research interface for earnings events, PEAD and backtesting.',body:'An experimental quantitative research dashboard for event studies, post-earnings announcement drift, machine learning, robustness checks, transaction costs and leakage auditing. Screenshot values are prototype outputs; data provenance and performance have not been independently verified.',stack:'Event studies · Machine learning · Backtesting'},
{id:'nlp',name:'Earnings-call NLP Alpha Engine',type:'09 / LANGUAGE & MARKETS',art:'chart',summary:'Exploring management narratives and equity research signals.',body:'A prototype for examining earnings-call narratives using sentiment, uncertainty, semantic similarity, topic shifts and prepared remarks versus Q&A. The interface displays event-study, regression, ablation and risk modules. No claim is made that its signals or displayed returns are validated or profitable.',stack:'NLP · Semantic analysis · Quantitative research'});
const timeline=[['SUMMER 2027 / INCOMING','Microsoft','Explore Engineering Intern · Redmond, WA.'],['NOV 2026 – PRESENT','Georgia Tech / Woodruff School','Undergraduate Mechatronics Researcher · Electromechanical platform for solid-state battery degradation, optical measurements and digital image correlation.'],['OCT 2026 – PRESENT','Cortex','Co-founder · Collaborative AI for research.'],['SEP 2026 – PRESENT','HyTech Racing','Mechanical Engineer · Aerodynamics & composites.'],['JUN 2025 – AUG 2026','University of Hong Kong','Lead Researcher · Dimple-body aerodynamics and CFD.']];
const fall=[['PHYS 2211','Physics I'],['ENGL 1101','English Composition I'],['MATH 1552','Integral Calculus'],['INTA 1200','American Government'],['CS 1301','Intro to Computing (Python)']],spring=[['MATH 1553','Linear Algebra'],['CS 1371','Computing for Engineers'],['ENGL 1102','English Composition II'],['CHEM 1211K','Principles of Chemistry I'],['COE 2001','Statics'],['ME 1670','Intro to Engineering Graphics and Design']];
const searchItems=[...projects.map(p=>({name:p.name,desc:p.summary,project:p.id})),...timeline.map(t=>({name:t[1],desc:t[2],href:'#experience'})),...fall.concat(spring).map(t=>({name:t.join(' — '),href:'#about'})),...['work','research','playground','about','life'].map(x=>({name:x[0].toUpperCase()+x.slice(1),href:'#'+x}))];let filtered=[];function search(){const q=$('search').value.toLowerCase().trim();filtered=searchItems.filter(x=>(x.name+' '+(x.desc||'')).toLowerCase().includes(q)).slice(0,18);$('results').innerHTML=filtered.map((x,i)=>`<button data-result="${i}">${esc(x.name)} ↗</button>`).join('')||'<p>No matching results.</p>'}function openSearch(){if(!$('palette').open)$('palette').showModal();$('search').value='';search();$('search').focus()}$('command').onclick=openSearch;document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}});$('search').oninput=search;function pick(i){const x=filtered[i];if(!x)return;$('palette').close();location.href=x.project?'project-'+x.project+'.html':x.href.slice(1)+'.html'}$('results').onclick=e=>{const b=e.target.closest('[data-result]');if(b)pick(+b.dataset.result)};$('search').onkeydown=e=>{if(e.key==='Enter')pick(0)};document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const menu = $('menu');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
const oldSections = ['work','research','experience','playground','about','life'];
if (/\/(index\.html)?$/.test(location.pathname) && oldSections.includes(location.hash.slice(1))) {
  location.replace(location.hash.slice(1) + '.html');
}

const fontSelector = $('typeface');
const fontNames = Array.from(fontSelector.options, option => option.value);
function setTypeface(name) {
  if (!fontNames.includes(name)) name = 'Space Grotesk';
  document.documentElement.style.setProperty('--reader-face', '"' + name + '"');
  fontSelector.value = name;
}
let savedFont;
try { savedFont = localStorage.getItem('typeface'); } catch {}
setTypeface(savedFont);
fontSelector.onchange = () => {
  setTypeface(fontSelector.value);
  try { localStorage.setItem('typeface', fontSelector.value); } catch {}
};
const resumeButton = $('resume-open');
if (resumeButton) resumeButton.onclick = () => {
  const viewer = $('resume-reader');
  viewer.querySelector('iframe').src ||= 'Shayan-Puri-Resume.pdf';
  viewer.showModal();
};
const glass = document.querySelector('header');
glass.addEventListener('pointermove', event => {
  const box = glass.getBoundingClientRect();
  glass.style.setProperty('--glint', (event.clientX - box.left) / box.width * 100 + '%');
});
// Older engines get a short entrance animation and an exit on internal link activation.
const nativeTransitions = 'onpagereveal' in window && 'startViewTransition' in document;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!nativeTransitions && !reducedMotion.matches) {
  document.body.classList.add('page-arrival');
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || !url.pathname.endsWith('.html')) return;
    event.preventDefault();
    document.body.classList.add('page-leaving');
    setTimeout(() => location.assign(url.href), 130);
  });
  window.addEventListener('pageshow', () => document.body.classList.remove('page-leaving'));
}
