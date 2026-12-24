const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`
const titles=['Généralités','Bases de l’algorithmique','Structures de contrôle','Tableaux et matrices','Examen blanc 01','Examen blanc 02','Examen blanc 03','Mes erreurs']
const symbols=['laptop','code-xml','workflow','table-2','clipboard-list','timer','graduation-cap']
const colors=['#ffcf68','#99dcac','#ffab94','#97cafa','#cab9ff','#f5bad7','#d3e886']
const pages=['examens','favoris','progression']
let db=JSON.parse(localStorage.algoprep||'null')||{fav:[],wrong:[],runs:{},history:[]}
let filter=0,run,interval
const save=()=>localStorage.algoprep=JSON.stringify(db)
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const ids=i=>i===7?db.wrong:bank.map((_,j)=>j).filter(j=>i<4?bank[j].c===i:j%3===i-4)
const keys=o=>Object.keys(o).length
function theme(){
 document.body.classList.toggle('dark',!!db.dark)
 $('#theme').innerHTML=icon(db.dark?'sun':'moon')
}
$('#theme').onclick=()=>{db.dark=!db.dark;save();theme()}
theme()
function meta(i){
 return `<div class="meta">${icon('clipboard-list')}${ids(i).length} questions <b>·</b> ${icon('clock')}${i<4?'Sans chrono':'30 min'}</div>`
}
function card(i){
 let liked=db.fav.includes(i), prev=db.history.find(h=>h.i===i)
 return `<article><button class="card" onclick="start(${i})">
 <div class="line"><span class="tile" style="background:${colors[i]}">${icon(symbols[i])}</span><small>${i<4?'Chapitre 0'+(i+1):'Simulation'}</small></div>
 <h3>${titles[i]}</h3>${meta(i)}
 <div class="line bottom"><strong>${db.runs[i]?'Reprendre':prev?'Recommencer':'Commencer'}</strong>${prev?`<span>${prev.p}%</span>`:''}${icon('arrow-right')}</div></button>
 <button class="fav ${liked?'liked':''}" aria-label="Favori · ${titles[i]}" aria-pressed="${liked}" onclick="favorite(${i})">${icon('bookmark')}</button></article>`
}
function favorite(i){
 db.fav=db.fav.includes(i)?db.fav.filter(n=>n!==i):[...db.fav,i]
 save();render()
}
function render(){
 clearInterval(interval);dialog.close()
 let p=pages.indexOf(location.hash.slice(1))
 if(p<0)p=0
 $('nav').innerHTML=pages.map((s,i)=>`<a href="#${s}" class="${p===i?'active':''}">${icon(['layout-grid','bookmark','chart-no-axes-column'][i])}${['Examens','Favoris','Progression'][i]}</a>`).join('')
 if(p===2)return progress()
 if(p===1){
 main.innerHTML='<h2>Mes favoris</h2>'+(db.fav.length?'<section>'+db.fav.map(card).join('')+'</section>':empty('Enregistre un examen avec le signet pour le retrouver ici.'))
 return
 }
 const next=[4,5,6].find(i=>db.runs[i])??[4,5,6].find(i=>!db.history.some(h=>h.i===i))??4
 main.innerHTML=`<div class="hero"><div><small>${icon('zap')} Examen blanc 0${next-3}</small>
 <h1>Prêt pour l’examen ?</h1>
 <p>20 questions <b>·</b> 30 min <b>·</b> <span>Tous les chapitres</span></p>
 <button class="primary" onclick="start(${next})">${db.runs[next]?'Reprendre':'Lancer l’examen'} ${icon('arrow-right')}</button></div>
 <img src="runner.svg" alt=""></div>
 <div class="heading"><h2>Les examens</h2><div class="filters">${['Tous','Chapitres','Examens blancs'].map((f,i)=>`<button class="${filter===i?'selected':''}" onclick="filter=${i};render()">${f}</button>`).join('')}</div></div>
 <section>${[0,1,2,3,4,5,6].filter(i=>!filter||(filter===1?i<4:i>=4)).map(card).join('')}</section>`
}
const empty=t=>`<div class="panel"><p>${t}</p><a class="primary" href="#examens">Voir les examens ${icon('arrow-right')}</a></div>`
function progress(){
 let h=db.history
 main.innerHTML=`<h2>Ma progression</h2><p>Résultats enregistrés sur ce navigateur.</p>
 ${db.wrong.length?`<button class="primary" onclick="start(7)">Revoir mes erreurs (${db.wrong.length}) ${icon('rotate-ccw')}</button>`:''}
 ${h.length?'<h3>Historique</h3>'+h.map((r,j)=>`<button class="panel line record" onclick="result(${j})"><strong>${titles[r.i]}</strong><span>${r.date}</span><strong>${r.p}%</strong>${icon('arrow-right')}</button>`).join(''):empty('Termine un premier QCM pour suivre tes scores.')}`
}
function ask(title,msg,label,fn){
 dialog.innerHTML=`<h3>${title}</h3><p>${msg}</p><div class="line"><button onclick="dialog.close()">Annuler</button><button class="primary">${label}</button></div>`
 $('dialog .primary').onclick=()=>{dialog.close();fn()}
 dialog.showModal()
}
function start(i){
 if(db.runs[i]){run=db.runs[i];quiz();window.scrollTo(0,0);return}
 const begin=()=>{
 run={i,list:shuffle(ids(i)).map(id=>({id,opts:shuffle(bank[id].options)})),answers:{},n:0,end:i>=4&&i<7?Date.now()+1800000:0}
 db.runs[i]=run;save();quiz();window.scrollTo(0,0)
 }
 if(i>=4&&i<7)ask(titles[i],'20 questions, une seule bonne réponse par question. Tu peux modifier tes choix avant de rendre ta copie. Le chrono de 30 minutes continue même si tu quittes la page.','Démarrer',begin)
 else begin()
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
function question(q){
 const [t,c]=esc(q.prompt).split('~')
 return `<h3>${t}</h3>${c?`<pre>${c.replaceAll(' ; ',' ;\n')}</pre>`:''}`
}
function tick(){
 let t=Math.ceil((run.end-Date.now())/1000)
 if(t<=0)return finish(true)
 $('#timer').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
function quiz(){
 clearInterval(interval)
 const {n,list,answers,end,i}=run,{id,opts}=list[n],q=bank[id],a=answers[id],locked=!end&&!!a
 main.innerHTML=`<div class="sheet"><div class="line spread"><button onclick="render();window.scrollTo(0,0)">${icon('arrow-left')} Retour</button><strong>${titles[i]}</strong><span id="timer">${end?'': 'Libre'}</span></div>
 <div class="panel"><small>Question ${n+1} / ${list.length}</small>${question(q)}
 ${opts.map((o,k)=>`<button class="option ${locked&&o===q.correct?'good':a===o?locked?'bad':'picked':''}" ${locked?'disabled':''} onclick="answer(${k})"><strong>${'ABCD'[k]}</strong>${esc(o)}</button>`).join('')}
 ${locked?explain(q,a):''}
 <div class="line spread actions"><button ${!n?'disabled':''} onclick="go(${n-1})">${icon('arrow-left')} Précédente</button>
 ${n===list.length-1?`<button class="primary" onclick="submitQuiz()">Terminer</button>`:`<button class="primary" onclick="go(${n+1})">Suivante ${icon('arrow-right')}</button>`}</div></div>
 <div class="numbers">${list.map(({id},j)=>`<button class="${answers[id]?'done':''} ${n===j?'current':''}" onclick="go(${j})">${j+1}</button>`).join('')}</div></div>`
 if(end){tick();if($('#timer'))interval=setInterval(tick,500)}
}
function answer(k){
 if(run.end&&Date.now()>=run.end)return finish(true)
 let {id,opts}=run.list[run.n];run.answers[id]=opts[k];save();quiz()
}
function go(n){run.n=n;save();quiz();window.scrollTo(0,0)}
function submitQuiz(){
 let left=run.list.length-keys(run.answers)
 ask('Terminer le QCM ?',left?`Questions sans réponse : ${left}. Elles compteront comme des erreurs.`:'Toutes les questions ont une réponse. Afficher le corrigé ?','Terminer',()=>finish(false))
}
function finish(expired){
 clearInterval(interval);dialog.close()
 let {i,list,answers}=run,score=0
 for(let {id} of list){
 if(answers[id]===bank[id].correct){score++;db.wrong=db.wrong.filter(x=>x!==id)}
 else if(!db.wrong.includes(id))db.wrong.push(id)
 }
 delete db.runs[i];delete db.runs[7]
 db.history.unshift({i,answers,items:list.map(x=>x.id),score,p:Math.round(100*score/list.length),date:new Date().toLocaleDateString('fr-FR'),expired})
 save();result(0)
}
function explain(q,a){
 return `<p><strong>${a===q.correct?'Bonne réponse !':'Réponse attendue • '+esc(q.correct)}</strong><br>${esc(q.why)} <em> · Cours p. ${q.page}</em></p>`
}
function result(j){
 let {i,answers,items,p,score,expired}=db.history[j]
 main.innerHTML=`<div class="sheet"><button onclick="render()">${icon('arrow-left')} Retour</button><h2>${titles[i]}</h2>
 <div class="panel">${expired?'Temps écoulé · ':''}${score} / ${items.length} bonnes réponses<h1>${p} %</h1>
 <div class="line">${db.wrong.length?`<button class="primary" onclick="start(7)">Mes erreurs (${db.wrong.length})</button>`:''}<button onclick="filter=0;location.hash='examens';render()">Voir les examens</button></div></div>
 <h2>Corrigé</h2>${items.map((id,k)=>`<div class="panel"><small>${k+1} · ${answers[id]===bank[id].correct?'Correct':'À revoir'}</small>${question(bank[id])}Ta réponse • ${esc(answers[id]||'Sans réponse')}${explain(bank[id],answers[id])}</div>`).join('')}</div>`
 window.scrollTo(0,0)
}
window.onhashchange=render
$('header').onclick=e=>{if(e.target.closest('a')){filter=0;render();window.scrollTo(0,0)}}
render()
