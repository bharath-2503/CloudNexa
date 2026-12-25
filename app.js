const $=s=>document.querySelector(s), dlg=$('dialog'), letters='ABCDE'
const paths={save:'M6 3h12v18l-6-4-6 4z',moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',ok:'m5 12 4 4L19 6',no:'m6 6 12 12M6 18 18 6',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7'}
function icon(name,circle=false){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(circle?'<circle cx="12" cy="12" r="10"/>':'')+'<path d="'+paths[name]+'"/></svg>'}
function art(a){
let c=a?'#7534db':'#1266ec',d=a?'#ad81ff':'#65caff',id='g'+a
let diamond='M-60 0 0-30 60 0 0 30Z'
let pins=Array.from({length:6},(_,i)=>'<path d="M'+(i*7+6)+' '+(i*3.5+5)+'v6l11 5" stroke="'+d+'" stroke-width="3" fill="none"/>').join('')
return `<svg aria-hidden="true" class="art" viewBox="0 0 208 134"><defs><linearGradient id="${id}" x2=".4" y2="1"><stop stop-color="white"/><stop offset=".47" stop-color="${d}"/><stop offset="1" stop-color="${c}"/></linearGradient><linearGradient id="s${id}"><stop stop-color="${c}"/><stop offset=".45" stop-color="${d}"/><stop offset=".51" stop-color="${c}"/><stop offset="1" stop-color="${a?'#4711a0':'#1245c1'}"/></linearGradient></defs>
<g transform="translate(103 85)" stroke-linejoin="round">
<g stroke="${c}" fill="none" opacity=".32">${[1,-1].map(x=>[1,-1].map(y=>`<g transform="scale(${x} ${y})"><path d="M0 0l70 35h50M0 0l85 15 25-12M0 0l83 25h15M0 0l52 35v24"/><circle cx="70" cy="35" r="3" fill="${c}"/><circle cx="85" cy="15" r="3" fill="${c}"/></g>`).join('')).join('')}</g>
<path d="${diamond}" transform="translate(0 7) scale(1.14)" fill="${c}" opacity=".13"/>
<path d="${diamond}" fill="${d}" stroke="white" stroke-width="2"/>
<g transform="translate(0 -11)"><path d="M-60 0v9l60 30 60-30V0" fill="url(#s${id})"/><path d="${diamond}" fill="url(#${id})" stroke="#ffffff" stroke-width="2"/>
<path d="${diamond}" transform="scale(.82)" fill="none" stroke="white" opacity=".7"/>
${a?`<g transform="translate(0 -14)"><path d="M-48 0v14l48 24 48-24V0" fill="#49219b"/><path d="M-48 0 0-24 48 0 0 24Z" fill="url(#${id})" stroke="#fff" stroke-width="2"/><path d="M-38 0 0-19 38 0 0 19Z" fill="#804be2"/><text fill="white" font-size="25" font-weight="800" text-anchor="middle" transform="matrix(1 .5 -1 .5 0 6)">AI</text><g transform="translate(0 24) scale(1 -1)">${pins}<g transform="scale(-1 1)">${pins}</g></g></g>`:`<g transform="translate(-2 -5)"><path id="cloud" d="M-33 7a19 19 0 0 1-2-38A28 28 0 0 1 20-38Q32-39 37-25A16 16 0 0 1 35 7Z" fill="url(#s0)" transform="translate(5 5)"/><use href="#cloud" transform="translate(-5 -5)" style="fill:url(#g0)"/><path d="M-33 7a19 19 0 0 1-2-38A28 28 0 0 1 20-38Q32-39 37-25A16 16 0 0 1 35 7Z" fill="url(#g0)" stroke="#f3fcff" stroke-width="2"/></g>`}
</g>${[[-69,-35,7],[64,-49,9],[80,-15,5],[-78,2,4]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) scale(${r})"><path d="M-1 0V1L0 1.5 1 1V0" fill="url(#s${id})"/><path d="M-1 0 0-.5 1 0 0 .5Z" fill="${d}"/></g>`).join('')}</g></svg>`
}
const names=['Cloud Practitioner','AI Practitioner'],codes=['CLF-C02','AIF-C01']
const fresh=()=>({i:0,answers:{},picks:{},marks:[],started:{},ends:{},finished:{},hints:{}})
let state={t:0,tests:[fresh(),fresh()]},s,b,i,q,start,end,set,items,locked
try{state=JSON.parse(localStorage.cloudNexa1)||state}catch{}
state.tests=state.tests.map(z=>({...fresh(),...z}))
function save(){try{localStorage.cloudNexa1=JSON.stringify(state)}catch{}}
function go(index,t=state.t){dlg.close();state.t=t;state.tests[t].i=index;draw();if($('article').getBoundingClientRect().top<0)$('article').scrollIntoView()}
function full(j){if(b[j][5] && (!s.picks[j]||s.picks[j].includes("-")))return false;return !!s.answers[j]||s.picks[j]?.length===b[j][3].length}
function setup(){
const n=items.length,previous=items.some(j=>s.answers[j]||s.picks[j])
$('article').innerHTML=`<section class="setup">
<span class="tag">${codes[state.t]} · Set ${set+1} of ${Math.ceil(b.length/30)}</span>
<h1>${names[state.t]}</h1>
<p class="muted">${n} questions · Doc Q${b[start][0]}–${b[end-1][0]} · ${items.filter(full).length} answered</p>
${s.scores?.[set]?.length?`<p class="prior">Last score ${s.scores[set].at(-1)}/${n} · Best ${Math.max(...s.scores[set])}/${n}</p>`:''}
<label class="timerOption"><span><b>Enable timer</b><small>1 minute per question · ${n} minutes total</small></span>
<input type="checkbox" role="switch" aria-label="Enable timer" id="timed" ${s.timerChoice?.[set]?'checked':''} onchange="changeMode()"></label>
<p id="modeNote" aria-live="polite"></p>
<button class="primary" onclick="beginSet()">${previous?'Resume':'Start'} MCQ</button>
</section>`
$('aside').innerHTML=`<section class="panel setsList"><h2>Practice sets</h2>${Array.from({length:Math.ceil(b.length/30)},(_,k)=>{
const ids=b.slice(k*30,k*30+30).map((_,j)=>k*30+j)
return `<button class="row ${set===k?'active':''}" onclick="go(${k*30})" aria-pressed="${set===k}">Set ${k+1}<small>${s.finished[k]?scoreLabel(k):s.ends[k]?'Timer running':ids.filter(full).length+' / '+ids.length+' answered'}</small></button>`
}).join('')}</section>`
changeMode()
}
function changeMode(){
s.timerChoice??={}
s.timerChoice[set]=$('#timed').checked
$('#modeNote').textContent=s.timerChoice[set]?'One countdown covers the whole set. It keeps running if you leave and submits the set when time runs out.':'Untimed practice. Take as long as you need and submit when you’re ready.'
save()
}
function beginSet(){
if(s.started[set]||locked||s.ends[set])return
s.started[set]=true
s.ends[set]=$('#timed').checked?Date.now()+items.length*60000:null
draw()
}
function draw(){
s=state.tests[state.t];i=s.i;b=banks[state.t];q=b[i];set=Math.floor(i/30);start=set*30;end=Math.min(start+30,b.length);items=Array.from({length:end-start},(_,k)=>start+k)
locked=s.finished[set];save()
document.body.classList.toggle('dark',!!state.dark)
$('#theme').innerHTML=icon(state.dark?'sun':'moon')
$('#saved').innerHTML=icon('save')+' Saved <span>'+state.tests.reduce((v,z)=>v+z.marks.length,0)+'</span>'
$('#tracks').innerHTML=names.map((name,j)=>`<button class="course ${j?'ai':''} ${state.t==j?'on':''}" aria-pressed="${state.t==j}" onclick="go(state.tests[${j}].i,${j})"><span class="tags"><span class="tick">${state.t==j?icon('ok'):''}</span>${codes[j]}</span><strong>${name}</strong><small>${banks[j].length} questions</small>${art(j)}</button>`).join('')
if(!locked&&!s.started[set]&&!s.ends[set])return setup()
let [num,stem,opts,key,why,fields]=q,ans=s.answers[i],picked=ans||s.picks[i]||'',multi=key.length>1,marked=s.marks.includes(i),pass=ans===key,review=locked||ans
$('article').innerHTML=`<div class="row top"><span class="tag">${i-start+1} / ${items.length} · Doc Q${num}</span><button class="hint" onclick="hint()" ${review?'disabled':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM9 21h6"/></svg>${s.hints[i]?'Hide hint':'Hint'}</button><button class="icon ${marked?'saved':''}" aria-label="Save question" aria-pressed="${marked}" onclick="bookmark()">${icon('save')}</button></div>
<h1>${stem}</h1><p class="muted">${fields?'Choose one option for each row.':multi?'Select two answers.':'Select one answer.'}</p>
${s.hints[i]&&!review?`<p class="clue">${fields?'First row: '+opts[letters.indexOf(key[0])]:'You can rule out option '+[...letters.slice(0,opts.length)].filter(l=>!key.includes(l))[s.hints[i]-1]}.</p>`:''}
<div class="choices">${fields?matchRows(fields,opts,picked,key,review):opts.map((o,j)=>{
let l=letters[j],yes=key.includes(l),sel=picked.includes(l)
return `<label class="choice ${review?yes?'right':sel?'wrong':'':''}">${review?`<span class="mark">${yes?icon('ok',true):sel?icon('no',true):''}</span>`:`<input name="answer" type="${multi?'checkbox':'radio'}" value="${l}" ${sel?'checked':''} onchange="pick(this)">`}<span><b class="prefix">${l}.</b> ${o}</span></label>`
}).join('')}</div>
<div role="status">${review?`<div class="feedback ${pass?'right':'wrong'}"><b>${pass?'Correct!':ans?'Incorrect':'Unanswered'}</b><p>Your answer: ${fields?displayMatch(picked,opts):[...picked].join(', ')||'None'} · Correct answer: ${fields?displayMatch(key,opts):[...key].join(', ')}</p><p><b>Why</b> · ${why}</p></div>`:''}</div>
<div class="row actions"><button class="outline" ${i===start?'disabled':''} onclick="go(i-1)">Previous</button><button class="outline" id="check" onclick="check()" ${!review&&full(i)?'':'disabled'}>${review?'Checked':'Check answer'}</button><button class="primary" onclick="advance()">${i===end-1?(locked?'Results':'Review set'):'Next question'}</button></div>`
if(fields&&!review&&picked)matchPick();else sidebar()
}
function displayMatch(value,opts){
 return [...value].map(l=>opts[letters.indexOf(l)]||'Skipped').join(' → ')||'None'
}
function matchRows(fields,opts,picked,key,review){
 return fields.map((f,k)=>`<label class="match ${review?picked[k]===key[k]?'right':'wrong':''}">${f}
 <select onchange="matchPick()" ${review?'disabled':''}><option value="-">Select…</option>${opts.map((v,j)=>`<option value="${letters[j]}" ${picked[k]===letters[j]?'selected':''}>${v}</option>`).join('')}</select>
 ${review?'<b>Correct · '+opts[letters.indexOf(key[k])]+'</b>':''}</label>`).join('')
}
function matchPick(){
 const v=[...document.querySelectorAll('.match select')].map(el=>el.value)
 s.picks[i]=v.join('')
 if(q[0]===114)document.querySelectorAll('.match select').forEach(el=>[...el.options].forEach(o=>o.disabled=o.value!=='-'&&v.includes(o.value)&&el.value!==o.value))
 $('#check').disabled=!full(i);save();sidebar()
}
function hint(){if(q[5]){s.hints[i]=!s.hints[i];draw();return}s.hints[i]=s.hints[i]?0:1+((i*17+5)%(q[2].length-q[3].length));draw()}
function pick(el){tick();if(locked)return;
let inputs=[...document.querySelectorAll('input:checked')]
if(inputs.length>q[3].length){el.checked=false;return}
s.picks[i]=inputs.map(x=>x.value).join('');$('#check').disabled=!full(i);save();sidebar()
}
function check(){tick();if(locked||s.answers[i]||!full(i))return;s.answers[i]=s.picks[i];if(items.every(j=>s.answers[j])){finish(s,state.t,set);draw();results();return}draw();$('.feedback').scrollIntoView({block:'nearest'})}
function advance(){if(i<end-1)go(i+1);else results()}
function sidebar(){
let count=items.filter(full).length
$('aside').innerHTML=`<div class="panel timer"><div class="clock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>${locked?'Set score':s.ends[set]?'Time remaining':'Practice mode'}</div><strong id="time"></strong></div>
<div class="panel palette"><div class="row"><h2><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>Question Palette</h2><button class="sets" onclick="chooseSet()">Set ${set+1} ▾</button></div>
<div class="grid">${items.map(j=>`<button aria-label="Question ${j-start+1}, ${full(j)?'answered':'pending'}" onclick="go(${j})" class="${i===j?'current ':''}${full(j)?'filled':''}">${j-start+1}</button>`).join('')}</div></div>
<div class="stats"><div class="panel"><b>${count}</b>Answered</div><div class="panel"><b>${items.length-count}</b>Pending</div></div>
<button class="submit" onclick="${locked?'results()':'confirmSubmit()'}">${locked?'View results':'Submit test'}</button>
<div class="row tools"><button onclick="results()">Review answers</button><button onclick="${locked?'clearSet()':'restart()'}">${icon('reset')} ${locked?'Reattempt set':'Restart set'}</button></div>`
clock()
}
function chooseSet(){modal(names[state.t],Array.from({length:Math.ceil(b.length/30)},(_,k)=>{
let n=Math.min(30,b.length-k*30),count=Array.from({length:n},(_,j)=>j+k*30).filter(full).length
return `<button class="item" onclick="go(${k*30})">Set ${k+1} · Doc Q${b[30*k][0]}–${b[30*k+n-1][0]}<small>${s.finished[k]?scoreLabel(k):count+' / '+n+' answered'}${s.ends[k]?' · Timer running':''}</small></button>`}).join(''))}
function clock(){
if(!$('#time'))return
let left=s.ends[set]?Math.max(0,Math.ceil((s.ends[set]-Date.now())/1000)):items.length*60
$('#time').textContent=locked?scoreLabel(set):!s.ends[set]?'Untimed':String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')
}
function finish(z,t,k){
if(z.finished[k])return
let bank=banks[t]
for(let j=k*30;j<Math.min(k*30+30,bank.length);j++)if(z.picks[j]?.length===bank[j][3].length&&!z.picks[j].includes("-"))z.answers[j]=z.picks[j]
rememberScore(z,t,k);z.ends[k]=null;z.finished[k]=true;save()
}
function tick(){
state.tests.forEach((z,t)=>Object.entries(z.ends).forEach(([k,deadline])=>{
if(deadline&&Date.now()>=deadline){finish(z,t,+k);if(s===z&&set===+k){dlg.close();draw();results()}}
}));clock()
}
function confirmSubmit(){let pending=items.filter(j=>!full(j)).length
modal('Submit set '+(set+1)+'?',`<p>${pending?pending+' pending questions will receive no credit.':'All questions are answered.'} Submitting grades your selections and locks this set until you restart it.</p><div class="row"><button onclick="dlg.close()">Cancel</button><button class="submit" onclick="finish(s,state.t,set);draw();results()">Submit test</button></div>`)}
function bookmark(){if(s.marks.includes(i))s.marks=s.marks.filter(j=>j!==i);else s.marks.push(i);draw()}
function modal(title,html){dlg.innerHTML=`<div class="row"><h2>${title}</h2><button aria-label="Close" onclick="dlg.close()">${icon('no')}</button></div>${html}`;dlg.showModal();dlg.scrollTop=0}
function item(t,j){return `<button class="item" onclick="go(${j},${t})"><small>${codes[t]} · Doc Q${banks[t][j][0]} · Question ${j+1}</small>${banks[t][j][1]}</button>`}
function savedList(){modal('Saved questions',state.tests.map((z,t)=>z.marks.map(j=>item(t,j)).join('')).join('')||'<p>Use the bookmark beside a question to save it here.</p>')}
function tally(z,t,k){
const bank=banks[t],base=k*30,n=Math.min(30,bank.length-base)
let right=0,wrong=0
for(let j=base;j<base+n;j++){
const answer=z.answers[j]
if(answer===bank[j][3])right++
else if(answer)wrong++
}
return {right,wrong,n,missed:n-right-wrong,pct:Math.round(100*right/n)}
}
function scoreLabel(k){
const r=tally(s,state.t,k)
return r.right+' / '+r.n+' · '+r.pct+'%'
}
function rememberScore(z,t,k){
z.scores??={}
const history=z.scores[k]??=[]
history.push(tally(z,t,k).right)
}
function results(){
const r=tally(s,state.t,set),history=s.scores?.[set]||[r.right]
const checked=r.right+r.wrong
const title='Set '+(set+1)+(locked?' results':' review')
let summary=locked?`<section class="resultBox">
<small>${names[state.t]} · Attempt ${history.length}</small>
<strong>${r.pct}%</strong>
<b>${r.right} out of ${r.n} correct</b>
${history.length>1?`<p>Previous ${history.at(-2)}/${r.n} · Best ${Math.max(...history)}/${r.n}</p>`:''}
</section>
<div class="breakdown"><span><b class="green">${r.right}</b>Correct</span><span><b class="red">${r.wrong}</b>Incorrect</span><span><b>${r.missed}</b>Unanswered</span></div>
<div class="resultActions"><button class="outline" onclick="clearSet()">${icon('reset')} Reattempt set</button>${end<b.length?'<button class="primary" onclick="go(end)">Next set</button>':'<button class="primary" onclick="chooseSet()">Choose set</button>'}</div>`:
`<p>${checked?r.right+' correct · '+r.wrong+' incorrect · ':''}${items.filter(full).length-checked} selected but unchecked · ${items.filter(j=>!full(j)).length} pending</p><button class="primary" onclick="confirmSubmit()">Submit test</button>`
modal(title,summary+'<h2 class="reviewTitle">Review answers</h2>'+items.map(j=>item(state.t,j).replace('Question '+(j+1)+'</small>','Question '+(j-start+1)+' · '+(s.answers[j]?s.answers[j]===b[j][3]?'Correct':'Incorrect':full(j)?'Selected':locked?'Unanswered':'Pending')+'</small>')).join(''))
}
function restart(){if(locked)return results();modal('Restart set '+(set+1)+'?',`<p>This clears answers and the timer for this set only. Bookmarks are kept.</p><div class="row"><button onclick="dlg.close()">Cancel</button><button class="primary" onclick="clearSet()">Restart set</button></div>`)}
function clearSet(){if(locked&&!s.scores?.[set])rememberScore(s,state.t,set);for(let j of items){delete s.answers[j];delete s.picks[j];delete s.hints[j]}delete s.started[set];if(s.timerChoice)delete s.timerChoice[set];delete s.ends[set];delete s.finished[set];go(start)}
draw();tick();setInterval(tick,1000)
