{
const $=s=>document.querySelector(s),main=$('#main');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
const slug=s=>s.normalize('NFD').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase();
/* progress: {"a1/2/5":[value,ok]} kept in this browser */
const KEY='italiano-a0-b2';let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const SECT={grammar:'Grammar',verbs:'Verbs',sentences:'Sentences',idioms:'Idioms and expressions',exercises:'Exercises',reading:'Reading'};
const total=L=>L.ex.reduce((n,e)=>n+e.i.length,0)+L.read.reduce((n,r)=>n+r.q.length,0);
const done=L=>Object.keys(S).filter(k=>k.startsWith(L.id+'/')&&S[k][1]===1).length;

/* five majolica motifs */
const tile=n=>{const P=[4,6,8,8,12][n],w='#fff',b='#1a3fb5',y='#ffd92e',s='#8fb0ff';let g='';
 for(let i=0;i<P;i++){const a=i*360/P;g+=`<g transform="rotate(${a} 50 50)"><path d="M50 50C${42-(n===0)*6} 36 ${44-(n===0)*4} 22 50 13C${56+(n===0)*4} 22 ${58+(n===0)*6} 36 50 50Z" fill="${n%2&&i%2?s:b}"/>${n>1?`<circle cx="50" cy="8" r="${n>3?2:3}" fill="${y}"/>`:''}</g>`}
 let c='';for(const [x,z] of [[0,0],[100,0],[0,100],[100,100]])c+=`<circle cx="${x}" cy="${z}" r="${[26,22,26,20,24][n]}" fill="${n%2?y:b}"/><circle cx="${x}" cy="${z}" r="${[17,12,14,11,15][n]}" fill="${w}"/><circle cx="${x}" cy="${z}" r="${[9,6,7,5,8][n]}" fill="${n%2?b:y}"/>`;
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="${w}" d="M0 0h100v100H0z"/>${c}${n===3?`<circle cx="50" cy="50" r="41" fill="none" stroke="${s}" stroke-width="2"/>`:''}${g}<circle cx="50" cy="50" r="${n>2?11:9}" fill="${y}"/><circle cx="50" cy="50" r="4" fill="${b}"/><path d="M0 0h100v100H0z" fill="none" stroke="${s}" stroke-width="1"/></svg>`};

/* voice */
const canSay='speechSynthesis' in window;
const say=t=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[«»]/g,''));u.lang='it-IT';u.rate=.9;const v=speechSynthesis.getVoices().find(v=>/^it/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)};
const sayB=t=>canSay?`<button class="say" data-say="${esc(t)}" aria-label="Listen: ${esc(t.slice(0,60))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9v6h4l6 5V4L8 9zM17 9a4 4 0 010 6"/></svg></button>`:'<span></span>';

/* grammar mark-up */
function body(src){let h='',tb=null,ul=null;
 const end=()=>{if(tb){h+='<div class="scroll"><table>'+tb.map((r,i)=>'<tr>'+r.c.map(c=>i||r.h?`<td>${fmt(c)}</td>`:`<th>${fmt(c)}</th>`).join('')+'</tr>').join('')+'</table></div>';tb=null}if(ul){h+='<ul>'+ul.map(x=>`<li>${fmt(x)}</li>`).join('')+'</ul>';ul=null}};
 for(const l of src.trim().split('\n')){
  if(l[0]==='|'){if(ul)end();const nh=l.startsWith('|:');(tb=tb||[]).push({h:nh,c:l.slice(nh?2:1).split('|').map(x=>x.trim())});continue}
  if(l.startsWith('- ')){if(tb)end();(ul=ul||[]).push(l.slice(2));continue}
  end();if(l==='~')continue;
  if(l.startsWith('> ')){const [a,b]=l.slice(2).split(' = ');h+=`<div class="eg"><i>${fmt(a)}</i><span>${fmt(b)}</span></div>`}
  else if(l.startsWith('! '))h+=`<div class="warn">${fmt(l.slice(2))}</div>`;
  else if(l.trim())h+=`<p>${fmt(l)}</p>`}
 end();return h}

/* answers */
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?;:«»"…]/g,' ').replace(/'\s+/g,"'").replace(/\s+/g,' ').trim();
const bare=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const test=(v,alts)=>!norm(v)?0:alts.some(a=>norm(a)===norm(v))?1:alts.some(a=>bare(a)===bare(v))?2:0;
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const shuf=(a,seed)=>a.map((x,i)=>[hash(seed+i+x),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const split=i=>{const k=i.indexOf(' # ');return k<0?[i,'']:[i.slice(0,k),i.slice(k+3)]};
const fbk=(ok,txt,why)=>`<span class="fb ${ok?'good':'bad'}">${txt}${why?` <span class="why">${fmt(why)}</span>`:''}</span>`;

function item(k,kind,raw){const [q,why]=split(raw),s=S[k];
 if(kind==='gap'){let n=-1;const vals=s?s[0]:[],chk=s&&s[1]!==null;const alts=[...q.matchAll(/\{([^}]+)\}/g)].map(m=>m[1].split('/'));
  const t=esc(q).replace(/\{([^}]+)\}/g,(m,a)=>{n++;const v=vals[n]||'',r=chk?test(v,alts[n]):-1,w=Math.max(...alts[n].map(x=>x.length));
   return `<input id="${k.replace(/\//g,'-')}-${n}" data-k="${k}" data-n="${n}" size="${w+3}" value="${esc(v)}" class="${r<0?'':r?'good':'bad'}" aria-label="Gap ${n+1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`});
  let f='';if(chk){const rs=alts.map((a,i)=>test(vals[i]||'',a));f=rs.every(Boolean)?fbk(1,rs.includes(2)?'Right, but mind the accent: '+esc(alts.map(a=>a[0]).join(' … ')):'Right.',why):fbk(0,'Answer: '+esc(alts.map(a=>a[0]).join(' … ')),why)}
  return t+f}
 if(kind==='rw'){const [p,a]=q.split(' || '),alts=a.split(' / '),v=s?s[0][0]||'':'',chk=s&&s[1]!==null,r=chk?test(v,alts):-1;
  return `${fmt(p)}<input class="long ${r<0?'':r?'good':'bad'}" id="${k.replace(/\//g,'-')}-0" data-k="${k}" data-n="0" value="${esc(v)}" aria-label="Your sentence" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">`+(chk?fbk(r,r===1?'Right.':r?'Right, but mind the accent: '+esc(alts[0]):'Model answer: '+esc(alts[0]),why):'')}
 if(kind==='mc'){const [p,...o]=q.split(' || ');const c=o.find(x=>x[0]==='*').slice(1);
  return `${fmt(p)}<div class="opts">${shuf(o.map(x=>x.replace(/^\*/,'')),k).map(x=>`<button data-mc="${k}" data-v="${esc(x)}" ${s?'disabled':''} class="${s?(x===c?'good':x===s[0]?'bad':''):''}">${esc(x)}</button>`).join('')}</div>`+(s?fbk(s[1],s[1]?'Right.':'Answer: '+esc(c),why):'')}
 if(kind==='ord'){const [it,en]=q.split(' = '),w=it.split(' '),pick=s?s[0]:[],left=shuf(w.map((x,i)=>i),k+it).filter(i=>!pick.includes(i)),fin=s&&s[1]!==null;
  return `${esc(en)}<div class="built">${pick.map(i=>`<button data-un="${k}" data-i="${i}" ${fin?'disabled':''}>${esc(w[i])}</button>`).join('')}</div><div class="opts">${left.map(i=>`<button data-put="${k}" data-i="${i}">${esc(w[i])}</button>`).join('')}</div>`+(fin?fbk(s[1],s[1]?'Right.':'Answer: '+esc(it),why):'')}
}
const parts={};
const li=(k,kind,raw)=>{parts[k]=[kind,raw];return `<li id="li-${k.replace(/\//g,'-')}">${item(k,kind,raw)}</li>`};
const redraw=k=>{const [kind,raw]=parts[k];$('#li-'+k.replace(/\//g,'-')).innerHTML=item(k,kind,raw)+(note[k]&&S[k]&&S[k][1]!==null?`<span class="fb why">${note[k]}</span>`:'')};
const scoreOf=p=>{const ks=Object.keys(parts).filter(k=>k.startsWith(p+'/'));return `${ks.filter(k=>S[k]&&S[k][1]===1).length} of ${ks.length} right`};
const setScore=p=>{const e=document.querySelector(`[data-score="${p}"]`);if(e)e.textContent=scoreOf(p)};
const typed=k=>k==='gap'||k==='rw';
const HOW={gap:'Type the missing words, then check. Pronouns and forms you need are in brackets.',mc:'Pick the right answer.',ord:'Tap the words in the right order. Tap a placed word to take it back.',rw:'Type the whole new sentence, then check.'};
const accents=()=>`<div class="accents"><div class="wrap" aria-label="Accented letters">${[...'àèéìòù’È'].map(c=>`<button data-ac="${c}">${c}</button>`).join('')}</div></div>`;

/* mistakes: {"a1/2/5":{n:times missed,r:right days,d:last right day}}; trainer ids are v/tense/verb/person */
const MK=KEY+'-m',keepM=()=>{try{localStorage.setItem(MK,JSON.stringify(M))}catch(e){}};
let M=null;try{M=JSON.parse(localStorage.getItem(MK))}catch(e){}
if(!M||typeof M!=='object'){M={};for(const k in S)if(!k.startsWith('m/')&&S[k][1]===0)M[k]={n:1,r:0,d:''};keepM()}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const WHO=(t,n)=>t==='imper'?['','tu','Lei','noi','voi','Loro'][n]:PERS[n];
let seen=new Set(),note={};
function look(id){const [a,b,c,d]=id.split('/');
 if(a==='v'){const f=V[c]&&TENSES[b]&&conj(c)[b];if(!f||!f[d]||f[d]==='—')return null;
  return {g:'v/'+b,t:'Verb trainer: '+TENSES[b],k:'gap',raw:`${c} (${V[c].en}), ${WHO(b,d)}: {${altForms({a:f[d]}).join('/')}}`,rule:'<a href="#verb-trainer">Open the verb trainer</a>',x:''}}
 const L=LEVELS.find(l=>l.id===a);if(!L)return null;
 if(b[0]==='r'){const r=L.read[b.slice(1)];if(!r||!r.q[c])return null;
  return {g:a+'/'+b,t:`${L.name} reading: ${r.t}`,k:'mc',raw:r.q[c],rule:'',x:`<details><summary>Read the text again</summary><div class="text" lang="it">${r.x.split('\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div></details>`}}
 const e=L.ex[b];if(!e||!e.i[c])return null;
 return {g:a+'/'+b,t:`${L.name}: ${e.t}`,k:e.k,raw:e.i[c],rule:`<a href="#${a}-g-${slug(e.g)}">Read the rule</a>`,x:''}}
const open=()=>Object.keys(M).filter(id=>M[id].d!==today()&&look(id));
const badge=()=>{const a=$('#nav a[href="#mistakes"]'),n=open().length;if(a)a.textContent='My mistakes'+(n?` (${n})`:'')};
function grade(k,ok){const rev=k.startsWith('m/'),id=rev?k.slice(2):k,m=M[id];
 if(!ok){M[id]={n:(m?m.n:0)+1,r:0,d:''};if(rev){seen.add(id);note[k]='It stays on your list.'}}
 else if(rev){if(seen.has(id))note[k]='You had just seen the answer, so it stays on your list for a fresh try.';
  else if(m&&m.d!==today()){m.r++;m.d=today();if(m.r>1){delete M[id];note[k]='Right on two different days, so it’s off your list.'}else note[k]='Get it right once more on another day and it’s off your list.'}}
 keepM();badge()}
function mistakes(){const G={};for(const id of open()){const q=look(id),g=G[q.g]=G[q.g]||{...q,ids:[],n:0};g.ids.push(id);g.n+=M[id].n}
 const gs=Object.values(G).sort((a,b)=>b.n-a.n),n=gs.reduce((s,g)=>s+g.ids.length,0),later=Object.keys(M).filter(id=>M[id].d===today()&&look(id)).length;
 const wait=later?`<p>${later} ${later===1?'question is':'questions are'} done for today. ${later===1?'It comes':'They come'} back tomorrow for a second try.</p>`:'';
 return `<section class="hero"><div class="wrap"><h1>My mistakes</h1><p>${n?`${n} ${n===1?'question':'questions'} to redo. Get one right on two different days and it leaves the list.`:'Nothing to redo right now.'}</p></div></section><div class="wrap" style="padding-bottom:40px">${n?`<section style="padding-top:28px"><h2>Your weak spots</h2><p>Most missed first.</p>${wait}<div class="opts">${gs.map(g=>`<button data-jump="${g.g}">${g.t} (${g.ids.length})</button>`).join('')}</div></section>`:`<section style="padding-top:28px">${wait}<p>Wrong answers from the <a href="#a0-exercises">exercises</a>, reading questions and <a href="#verb-trainer">verb trainer</a> are added here automatically.</p></section>`}${gs.map(g=>`<div class="ex" id="mg-${g.g.replace('/','-')}"><h3>${g.t}</h3><p>${HOW[g.k]} ${g.rule}</p>${g.x}<ol>${g.ids.map(id=>li('m/'+id,g.k,look(id).raw)).join('')}</ol><div class="tools">${typed(g.k)?`<button class="go" data-check="m/${g.g}">Check answers</button>`:''}<button data-retry="m/${g.g}">Clear the wrong ones</button><span class="score" data-score="m/${g.g}" aria-live="polite">${scoreOf('m/'+g.g)}</span></div></div>`).join('')}</div>${n?accents():''}`}

/* views */
function home(){const T=LEVELS.reduce((n,L)=>n+total(L),0),D=LEVELS.reduce((n,L)=>n+done(L),0);
 return `<div class="tiles">${LEVELS.map((L,i)=>`<a href="#${L.id}">${tile(i)}<div><b>${L.name}</b><span>${L.title}</span><div class="meter" role="img" aria-label="${done(L)} of ${total(L)} right" style="padding:0"><i style="width:${100*done(L)/total(L)}%"></i></div><span>${done(L)} of ${total(L)} right</span></div></a>`).join('')}</div>
 <section class="band wrap"><h1>Italiano da A0 a B2</h1><p style="font-size:18px">You already know some Italian, so A0 to A2 are short but complete: together they cover all 23 units of your workbook. B1 and B2 go further and explain more.</p>
 <div class="cols" style="margin-top:28px"><div><h3>Check A0 to A2 quickly</h3><p>Start with the exercises. If a set goes wrong, follow its link back to the rule. Skip what you already know.</p></div>
 <div><h3>Take B1 and B2 slowly</h3><p>Read one grammar point, do its exercises, then read a text. The subjunctive starts in B1 and is finished in B2.</p></div>
 <div><h3>Drill verbs every day</h3><p>The <a href="#verb-trainer">verb trainer</a> has ${Object.keys(V).length} frequent verbs in ten tenses. Five minutes is enough.</p></div></div>
 <p style="margin-top:28px"><strong>${D} of ${T}</strong> exercise items right so far.${open().length?` <a href="#mistakes">Redo your mistakes (${open().length})</a>`:''}</p></section>`}

function level(L,sec){const base='#'+L.id+'-';let h=`<section class="hero"><div class="wrap"><h1>${L.name}: ${L.title}</h1><p>${L.goal}</p></div></section><div class="wrap"><nav class="tabs scroll" aria-label="${L.name} sections">${Object.keys(SECT).map(s=>`<a href="${base+s}" ${s===sec?'aria-current="page"':''}>${SECT[s]}</a>`).join('')}</nav>`;
 if(sec==='grammar')h+=`<ul class="toc">${L.grammar.map(g=>`<li><a href="#${L.id}-g-${slug(g.t)}">${g.t}</a></li>`).join('')}</ul><div style="margin-top:28px">${L.grammar.map(g=>`<article class="gram" id="${L.id}-g-${slug(g.t)}"><div><h3>${g.t}</h3><p class="src">${g.s}</p></div><div>${body(g.b)}</div></article>`).join('')}</div>`;
 const hid=`<div class="tools"><button data-hide aria-pressed="false">Hide the English</button><span style="color:var(--mute)">Then tap a line to check yourself.</span></div>`;
 if(sec==='verbs')h+=hid+L.verbs.map(v=>{const [a,b,c,d]=v.split('|');return `<div class="row">${sayB(c)}<b>${esc(a)}</b><span class="en">${esc(b)}</span><div>${esc(c)}<small class="en">${esc(d)}</small></div></div>`}).join('')+`<p style="padding-block:20px"><a href="#verb-trainer">See the conjugations and practise them in the verb trainer</a></p>`;
 if(sec==='sentences')h+=hid+Object.entries(L.phrases).map(([g,ps])=>`<h2 style="margin:28px 0 10px">${g}</h2>`+ps.map(p=>{const [a,b]=p.split('|');return `<div class="row two">${sayB(a)}<b>${esc(a)}</b><span class="en">${esc(b)}</span></div>`}).join('')).join('')+'<br>';
 if(sec==='idioms')h+=`<div class="cols" style="margin-block:28px;row-gap:0">${L.idioms.map(p=>{const [a,b,c,d]=p.split('|');return `<div class="idiom"><b lang="it">${esc(a)}</b>${b?`<p class="lit">Literally: ${esc(b)}</p>`:''}<p><strong>${esc(c)}</strong></p><p lang="it">${esc(d)}</p></div>`}).join('')}</div>`;
 if(sec==='exercises')h+='<p style="margin-top:20px">Wrong answers are saved in <a href="#mistakes">My mistakes</a> so you can redo them later.</p>'+L.ex.map((e,x)=>{const p=`${L.id}/${x}`;const items=e.i.map((r,i)=>li(`${p}/${i}`,e.k,r)).join('');return `<div class="ex" id="ex-${L.id}-${x}"><h3>${e.t}</h3><p>${HOW[e.k]} <a href="#${L.id}-g-${slug(e.g)}">Read the rule</a></p><ol>${items}</ol><div class="tools">${typed(e.k)?`<button class="go" data-check="${p}">Check answers</button>`:''}<button data-reset="${p}">Start again</button><span class="score" data-score="${p}" aria-live="polite">${scoreOf(p)}</span></div></div>`}).join('');
 if(sec==='reading')h+=L.read.map((r,x)=>{const p=`${L.id}/r${x}`;return `<section class="band" style="border-bottom:1px solid var(--line)"><div class="tools" style="margin:0"><h2>${r.t}</h2>${canSay?`<button data-say="${esc(r.x)}">Listen</button><button data-stop>Stop</button>`:''}</div><div class="reading"><div class="text" lang="it">${r.x.split('\n').map(t=>`<p>${esc(t)}</p>`).join('')}</div><div><h3>Useful words</h3><ul class="gloss">${r.w.map(w=>{const [a,b]=w.split('|');return `<li><strong>${esc(a)}</strong> ${esc(b)}</li>`}).join('')}</ul></div></div><div class="ex"><h3>Did you understand?</h3><ol>${r.q.map((q,i)=>li(`${p}/${i}`,'mc',q)).join('')}</ol><div class="tools"><button data-reset="${p}">Start again</button><span class="score" data-score="${p}" aria-live="polite">${scoreOf(p)}</span></div></div></section>`}).join('');
 return h+'</div>'+(sec==='exercises'?accents():'')}

/* verb trainer */
let D={t:'pres',v:'andare',q:null,ok:0,n:0};try{Object.assign(D,JSON.parse(localStorage.getItem(KEY+'-t'))||{},{q:null,ok:0,n:0})}catch(e){}if(!V[D.v])D.v='andare';if(!TENSES[D.t]&&D.t!=='mix')D.t='pres';
const keepT=()=>{try{localStorage.setItem(KEY+'-t',JSON.stringify({t:D.t,v:D.v}))}catch(e){}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function ask(){let t,v,c,n;do{t=D.t==='mix'?rnd(Object.keys(TENSES)):D.t;v=rnd(Object.keys(V));c=conj(v)[t];n=Math.floor(Math.random()*6)}while(!c||c[n]==='—');D.q={t,v,n,a:c[n]}}
const altForms=q=>{const c=q.a;if(c.includes('/')){const [x,y]=[c.replace(/\/\w$/,''),c.replace(/\w\/(\w)$/,'$1')];return [x,y]}return [c].concat({'va’':['vai'],'da’':['dai'],'fa’':['fai'],'sta’':['stai'],'di’':['dì'],'mi sedetti':['mi sedei'],'si sedette':['si sedé'],'si sedettero':['si sederono'],dovetti:['dovei'],dovette:['dové'],dovettero:['doverono'],credetti:['credei'],credette:['credé'],credettero:['crederono'],diedi:['detti'],diede:['dette'],diedero:['dettero'],debba:['deva'],debbano:['devano']}[c]||[])};
function trainer(){if(!D.q)ask();const c=conj(D.v);
 return `<section class="hero"><div class="wrap"><h1>Verb trainer</h1><p>Practise a tense, or look up any verb below.</p></div></section><div class="wrap"><div class="ex"><label>Tense <select id="tense">${Object.entries({...TENSES,mix:'All tenses mixed'}).map(([k,n])=>`<option value="${k}" ${k===D.t?'selected':''}>${n}</option>`).join('')}</select></label><div id="drill">${drill()}</div></div>
 <section class="band"><h2>Look up a verb</h2><div class="tools"><label>Verb <select id="verb">${Object.keys(V).sort().map(v=>`<option ${v===D.v?'selected':''}>${v}</option>`).join('')}</select></label></div><div id="table">${table(c)}</div></section></div>${accents()}`}
const drill=()=>{const q=D.q;return `<p class="big">${q.v} <span style="font:500 17px 'Instrument Sans',sans-serif">${V[q.v].en}</span></p><p>${TENSES[q.t]}, <strong>${q.t==='imper'?['','tu','Lei','noi','voi','Loro'][q.n]:PERS[q.n]}</strong></p><form id="df" class="tools"><input id="da" size="24" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="go">Check</button><button type="button" id="skip">Show the answer</button></form><div id="dr" aria-live="polite"></div><p class="score">${D.ok} of ${D.n} right this session</p>`};
const table=c=>`<p><span class="big">${D.v}</span> ${V[D.v].en}. Gerund <strong>${c.ger}</strong>, participle <strong>${c.part}</strong>, auxiliary <strong>${c.aux}</strong>.</p><div class="conj">${Object.entries(TENSES).filter(([k])=>c[k]).map(([k,n])=>`<div><h3>${n}</h3><dl>${c[k].map((f,i)=>f==='—'?'':`<dt>${k==='imper'?['','tu','Lei','noi','voi','Loro'][i]:PERS[i]}</dt><dd>${f}</dd>`).join('')}</dl></div>`).join('')}</div>`;
let wait=false;
function judge(show){const q=D.q,v=$('#da').value,r=show?0:test(v,altForms(q));if(!show&&!norm(v))return;D.n++;if(r)D.ok++;else grade(['v',q.t,q.v,q.n].join('/'),0);wait=true;$('#da').disabled=true;$('#da').className=r?'good':'bad';$('#dr').innerHTML=fbk(r,r===1?'Right.':r?'Right, but mind the accent: '+q.a:'Answer: '+q.a)+'<button class="go" id="next" style="margin-top:10px">Next verb</button>';$('#df').querySelectorAll('button').forEach(b=>b.disabled=true);$('#drill .score').textContent=`${D.ok} of ${D.n} right this session`;$('#next').focus()}
const nextQ=()=>{wait=false;ask();$('#drill').innerHTML=drill();$('#da').focus()};

/* search */
const index=LEVELS.flatMap(L=>[...L.grammar.map(g=>({h:`#${L.id}-g-${slug(g.t)}`,a:g.t,b:L.name+' grammar',x:g.t+' '+g.b.replace(/[*|>~]/g,' ')})),
 ...L.verbs.map(v=>({h:`#${L.id}-verbs`,a:v.split('|')[0],b:L.name+' verb: '+v.split('|')[1],x:v})),...Object.values(L.phrases).flat().map(v=>({h:`#${L.id}-sentences`,a:v.split('|')[0],b:L.name+' sentence: '+v.split('|')[1],x:v})),...L.idioms.map(v=>({h:`#${L.id}-idioms`,a:v.split('|')[0],b:L.name+' idiom: '+v.split('|')[2],x:v}))]);
function results(q){const n=bare(q);if(n.length<2)return '<p>Type at least two letters, in Italian or English.</p>';const r=index.filter(i=>bare(i.x).includes(n)).sort((a,b)=>bare(b.a).includes(n)-bare(a.a).includes(n));return r.length?`<p>${r.length} found</p>`+r.slice(0,60).map(i=>`<p style="border-bottom:1px solid var(--line);padding-bottom:8px"><a href="${i.h}"><strong>${esc(i.a)}</strong></a> <span style="color:var(--mute)">${esc(i.b)}</span></p>`).join(''):`<p>Nothing found for “${esc(q)}”. Try a shorter word or the infinitive.</p>`}
let sq='';

function route(){seen=new Set();note={};for(const k in S)if(k.startsWith('m/'))delete S[k];save();if(canSay)speechSynthesis.cancel();for(const k in parts)delete parts[k];
 const h=location.hash.slice(1),[id,sec,...rest]=h.split('-'),L=LEVELS.find(l=>l.id===id);let anchor=null,cur=L?L.id:'';
 if(L){const s=sec==='g'?'grammar':SECT[sec]?sec:'grammar';main.innerHTML=level(L,s);if(sec==='g')anchor=document.getElementById(h)}
 else if(id==='mistakes'){cur='mistakes';main.innerHTML=mistakes()}
 else if(id==='verb'){cur='verb';main.innerHTML=trainer();wait=false}
 else if(id==='search'){cur='search';main.innerHTML=`<section class="band wrap" style="min-height:70vh"><h1>Search the course</h1><p><input class="find" id="find" type="search" placeholder="magari, congiuntivo, to forget" aria-label="Search the course" value="${esc(sq)}"></p><div id="res">${results(sq)}</div></section>`}
 else main.innerHTML=home();
 $('#nav').innerHTML=[['home','Home'],...LEVELS.map(l=>[l.id,l.name]),['mistakes','My mistakes'],['verb-trainer','Verb trainer'],['search','Search']].map(([a,n])=>`<a href="#${a}" ${a.split('-')[0]===(cur||'home')?'aria-current="page"':''}>${n}</a>`).join('');
 badge();if(anchor)anchor.scrollIntoView();else scrollTo(0,0)}

let last=null;
document.addEventListener('focusin',e=>{if(e.target.matches('.ex input'))last=e.target.id});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){const k=t.dataset.k,s=S[k]||[[],null];s[0][+t.dataset.n]=t.value;s[1]=null;for(let i=0;i<s[0].length;i++)s[0][i]=s[0][i]||'';S[k]=s;t.className=t.className.replace(/good|bad/g,'');save()}
 if(t.id==='find'){sq=t.value;$('#res').innerHTML=results(sq)}});
document.addEventListener('change',e=>{if(e.target.id==='tense'){D.t=e.target.value;keepT();nextQ()}if(e.target.id==='verb'){D.v=e.target.value;keepT();$('#table').innerHTML=table(conj(D.v))}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='df'&&!wait)judge(false)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.k){const a=[...e.target.closest('.ex').querySelectorAll('input')],n=a[a.indexOf(e.target)+1];if(n)n.focus();else e.target.closest('.ex').querySelector('[data-check]').click()}});
document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-ac]'))e.preventDefault()});
document.addEventListener('click',e=>{const en=e.target.closest('.en');if(en&&en.closest('.hide')){en.classList.toggle('on');return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.say)say(d.say);else if('stop' in d)speechSynthesis.cancel();
 else if('hide' in d){const on=main.classList.toggle('hide');b.textContent=on?'Show the English':'Hide the English';b.setAttribute('aria-pressed',on)}
 else if(d.ac){const i=last&&document.getElementById(last);if(i&&!i.disabled){i.focus();i.setRangeText(d.ac,i.selectionStart,i.selectionEnd,'end');i.dispatchEvent(new Event('input',{bubbles:true}))}}
 else if(d.check){for(const k in parts)if(k.startsWith(d.check+'/')){const [kind,raw]=parts[k],q=split(raw)[0],v=S[k]?S[k][0]:[];const alts=kind==='gap'?[...q.matchAll(/\{([^}]+)\}/g)].map(m=>m[1].split('/')):[q.split(' || ')[1].split(' / ')];if(!v.some(x=>x))continue;const fresh=S[k][1]===null;S[k]=[v,alts.every((a,i)=>test(v[i]||'',a))?1:0];if(fresh)grade(k,S[k][1]);redraw(k)}save();setScore(d.check)}
 else if(d.jump)document.getElementById('mg-'+d.jump.replace('/','-')).scrollIntoView();
 else if(d.retry){for(const k in parts)if(k.startsWith(d.retry+'/')&&S[k]&&S[k][1]===0){delete S[k];redraw(k)}save();setScore(d.retry)}
 else if(d.reset){for(const k in parts)if(k.startsWith(d.reset+'/')){delete S[k];redraw(k)}save();setScore(d.reset)}
 else if(d.mc){const c=split(parts[d.mc][1])[0].split(' || ').find(x=>x[0]==='*').slice(1);S[d.mc]=[d.v,d.v===c?1:0];grade(d.mc,S[d.mc][1]);redraw(d.mc);save();setScore(d.mc.replace(/\/\d+$/,''))}
 else if(d.put||d.un){const k=d.put||d.un,s=S[k]||[[],null],w=split(parts[k][1])[0].split(' = ')[0].split(' '),i=+d.i;s[0]=d.put?[...s[0],i]:s[0].filter(x=>x!==i);s[1]=s[0].length===w.length?(s[0].map(x=>w[x]).join(' ')===w.join(' ')?1:0):null;S[k]=s;if(s[1]!==null)grade(k,s[1]);redraw(k);save();setScore(k.replace(/\/\d+$/,''))}
 else if(b.id==='skip')judge(true);else if(b.id==='next')nextQ()});
addEventListener('hashchange',()=>{main.classList.remove('hide');route()});
$('#foot').innerHTML=`<p><strong>Sources.</strong> The grammar in A0 to A2 follows Stella Peyronel and Ian Higgins, <em style="color:inherit">Basic Italian: A Grammar and Workbook</em> (Routledge, 2006). “Workbook 12” under a title means unit 12 of that book. “Genoa” means the point comes from the <a href="https://unige.it/sites/unige.it/files/documents/sillabo_300920.pdf">University of Genoa syllabus, A1 to B2</a>. “Treccani” points were checked against its articles on <a href="https://www.treccani.it/enciclopedia/uso-del-prontuario-congiuntivo_(Enciclopedia-dell'Italiano)/">the subjunctive</a>, <a href="https://www.treccani.it/enciclopedia/concordanza-dei-tempi_(Enciclopedia-dell'Italiano)/">sequence of tenses</a>, <a href="https://www.treccani.it/enciclopedia/periodo-ipotetico_(La-grammatica-italiana)/">hypothesis</a>, <a href="https://www.treccani.it/enciclopedia/passato-remoto_(Enciclopedia-dell'Italiano)/">passato remoto</a> and <a href="https://www.treccani.it/enciclopedia/discorso-indiretto_(La-grammatica-italiana)/">reported speech</a>. “Extra” points go beyond all three. Most idioms were checked in the <a href="https://www.treccani.it/vocabolario/">Treccani dictionary</a>.</p><p>Exercises, example sentences and reading texts were written for this course. Your answers and mistakes are saved in this browser only.</p>`;
route();
}
