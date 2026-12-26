/* Verb engine: regular rules + the irregular parts of each verb.
   p present (6 forms) · f future stem · r passato remoto io (or 6 forms) · pp participle · i imperfect stem · c subjunctive singular · m imperative tu · e = auxiliary essere · isc = capire type */
const V={
essere:{en:'to be',p:'sono sei è siamo siete sono',f:'sar',r:'fui fosti fu fummo foste furono',pp:'stato',imp:'ero eri era eravamo eravate erano',c:'sia',ci:'fo',m:'sii',mv:'siate',e:1},
avere:{en:'to have',p:'ho hai ha abbiamo avete hanno',f:'avr',r:'ebbi',c:'abbia',m:'abbi',mv:'abbiate'},
stare:{en:'to stay, feel',p:'sto stai sta stiamo state stanno',f:'star',r:'stetti stesti stette stemmo steste stettero',c:'stia',ci:'ste',m:'sta’',pp:'stato',e:1},
dare:{en:'to give',p:'do dai dà diamo date danno',f:'dar',r:'diedi desti diede demmo deste diedero',c:'dia',ci:'de',m:'da’'},
fare:{en:'to do, make',p:'faccio fai fa facciamo fate fanno',f:'far',r:'feci',pp:'fatto',i:'face',m:'fa’'},
dire:{en:'to say',p:'dico dici dice diciamo dite dicono',f:'dir',r:'dissi',pp:'detto',i:'dice',m:'di’'},
andare:{en:'to go',p:'vado vai va andiamo andate vanno',cl:'vadano',f:'andr',m:'va’',e:1},
venire:{en:'to come',p:'vengo vieni viene veniamo venite vengono',f:'verr',r:'venni',pp:'venuto',e:1},
uscire:{en:'to go out',p:'esco esci esce usciamo uscite escono',e:1},
riuscire:{en:'to manage',p:'riesco riesci riesce riusciamo riuscite riescono',e:1},
potere:{en:'can, may',p:'posso puoi può possiamo potete possono',f:'potr',m:0},
volere:{en:'to want',p:'voglio vuoi vuole vogliamo volete vogliono',f:'vorr',r:'volli',m:0},
dovere:{en:'must, have to',p:'devo devi deve dobbiamo dovete devono',f:'dovr',c:'debba',m:0,r:'dovetti'},
sapere:{en:'to know',p:'so sai sa sappiamo sapete sanno',f:'sapr',r:'seppi',c:'sappia',m:'sappi',mv:'sappiate'},
bere:{en:'to drink',p:'bevo bevi beve beviamo bevete bevono',f:'berr',r:'bevvi',pp:'bevuto',i:'beve'},
rimanere:{en:'to stay, remain',p:'rimango rimani rimane rimaniamo rimanete rimangono',f:'rimarr',r:'rimasi',pp:'rimasto',e:1},
tenere:{en:'to hold, keep',p:'tengo tieni tiene teniamo tenete tengono',f:'terr',r:'tenni'},
ottenere:{en:'to obtain',p:'ottengo ottieni ottiene otteniamo ottenete ottengono',f:'otterr',r:'ottenni'},
salire:{en:'to go up',p:'salgo sali sale saliamo salite salgono',e:1},
scegliere:{en:'to choose',p:'scelgo scegli sceglie scegliamo scegliete scelgono',r:'scelsi',pp:'scelto'},
togliere:{en:'to take away',p:'tolgo togli toglie togliamo togliete tolgono',r:'tolsi',pp:'tolto'},
raccogliere:{en:'to collect',p:'raccolgo raccogli raccoglie raccogliamo raccogliete raccolgono',r:'raccolsi',pp:'raccolto'},
spegnere:{en:'to turn off',p:'spengo spegni spegne spegniamo spegnete spengono',r:'spensi',pp:'spento'},
piacere:{en:'to please',p:'piaccio piaci piace piacciamo piacete piacciono',r:'piacqui',pp:'piaciuto',m:0,e:1},
tradurre:{en:'to translate',p:'traduco traduci traduce traduciamo traducete traducono',f:'tradurr',r:'tradussi',pp:'tradotto',i:'traduce'},
produrre:{en:'to produce',p:'produco produci produce produciamo producete producono',f:'produrr',r:'produssi',pp:'prodotto',i:'produce'},
proporre:{en:'to propose',p:'propongo proponi propone proponiamo proponete propongono',f:'proporr',r:'proposi',pp:'proposto',i:'propone'},
trarre:{en:'to draw, derive',p:'traggo trai trae traiamo traete traggono',f:'trarr',r:'trassi',pp:'tratto',i:'trae'},
morire:{en:'to die',p:'muoio muori muore moriamo morite muoiono',pp:'morto',e:1},
vedere:{en:'to see',f:'vedr',r:'vidi',pp:'visto'},
vivere:{en:'to live',f:'vivr',r:'vissi',pp:'vissuto'},
cadere:{en:'to fall',f:'cadr',r:'caddi',e:1},
prendere:{en:'to take',r:'presi',pp:'preso'},scendere:{en:'to go down',r:'scesi',pp:'sceso',e:1},spendere:{en:'to spend',r:'spesi',pp:'speso'},accendere:{en:'to turn on',r:'accesi',pp:'acceso'},rispondere:{en:'to answer',r:'risposi',pp:'risposto'},
chiudere:{en:'to close',r:'chiusi',pp:'chiuso'},decidere:{en:'to decide',r:'decisi',pp:'deciso'},ridere:{en:'to laugh',r:'risi',pp:'riso'},deludere:{en:'to disappoint',r:'delusi',pp:'deluso'},perdere:{en:'to lose',r:'persi',pp:'perso'},correre:{en:'to run',r:'corsi',pp:'corso'},
chiedere:{en:'to ask',r:'chiesi',pp:'chiesto'},mettere:{en:'to put',r:'misi',pp:'messo'},promettere:{en:'to promise',r:'promisi',pp:'promesso'},permettere:{en:'to allow',r:'permisi',pp:'permesso'},
leggere:{en:'to read',r:'lessi',pp:'letto'},scrivere:{en:'to write',r:'scrissi',pp:'scritto'},vincere:{en:'to win',r:'vinsi',pp:'vinto'},convincere:{en:'to convince',r:'convinsi',pp:'convinto'},piangere:{en:'to cry',r:'piansi',pp:'pianto'},raggiungere:{en:'to reach',r:'raggiunsi',pp:'raggiunto'},svolgere:{en:'to carry out',r:'svolsi',pp:'svolto'},risolvere:{en:'to solve',r:'risolsi',pp:'risolto'},
conoscere:{en:'to know, meet',r:'conobbi',pp:'conosciuto'},crescere:{en:'to grow',r:'crebbi',pp:'cresciuto',e:1},nascere:{en:'to be born',r:'nacqui',pp:'nato',e:1},rompere:{en:'to break',r:'ruppi',pp:'rotto'},
aprire:{en:'to open',pp:'aperto'},offrire:{en:'to offer',pp:'offerto'},
credere:{en:'to believe',r:'credetti'},partire:{en:'to leave',e:1},dormire:{en:'to sleep'},sentire:{en:'to hear, feel'},seguire:{en:'to follow'},
capire:{en:'to understand',isc:1},finire:{en:'to finish',isc:1},preferire:{en:'to prefer',isc:1},pulire:{en:'to clean',isc:1},gestire:{en:'to manage',isc:1},suggerire:{en:'to suggest',isc:1},
parlare:{en:'to speak'},lavorare:{en:'to work'},trovare:{en:'to find'},pensare:{en:'to think'},aspettare:{en:'to wait'},portare:{en:'to bring, wear'},chiamare:{en:'to call'},comprare:{en:'to buy'},arrivare:{en:'to arrive',e:1},tornare:{en:'to return',e:1},diventare:{en:'to become',e:1},entrare:{en:'to enter',e:1},
cercare:{en:'to look for'},pagare:{en:'to pay'},dimenticare:{en:'to forget'},mangiare:{en:'to eat'},cominciare:{en:'to begin'},lasciare:{en:'to leave, let'},studiare:{en:'to study'},viaggiare:{en:'to travel'},
alzarsi:{en:'to get up'},sentirsi:{en:'to feel'},divertirsi:{en:'to have fun'},svegliarsi:{en:'to wake up'},accorgersi:{en:'to notice',r:'accorsi',pp:'accorto'},sedersi:{en:'to sit down',p:'siedo siedi siede sediamo sedete siedono',r:'sedetti'}
};
const TENSES={pres:'Presente',pp:'Passato prossimo',impf:'Imperfetto',trap:'Trapassato prossimo',fut:'Futuro',cond:'Condizionale',rem:'Passato remoto',cpres:'Congiuntivo presente',cimp:'Congiuntivo imperfetto',imper:'Imperativo'};
const PERS=['io','tu','lui, lei','noi','voi','loro'];
function conj(name){
 const d=V[name],rf=/rsi$/.test(name),inf=rf?name.replace(/si$/,'e'):name;
 const are=/are$/.test(inf)&&!['fare'].includes(inf),ire=/ire$/.test(inf)&&inf!=='dire',st=inf.replace(/(are|ere|ire|rre)$/,'');
 const hard=/[cg]$/.test(st)&&are,soft=/[cg]i$/.test(st)&&are,ia=/i$/.test(st)&&are;
 const bi=hard?st+'h':ia?st.slice(0,-1):st; // stem before i
 let p=d.p?d.p.split(' '):are?[st+'o',bi+'i',st+'a',bi+'iamo',st+'ate',st+'ano']
  :ire?(d.isc?[st+'isco',st+'isci',st+'isce',st+'iamo',st+'ite',st+'iscono']:[st+'o',st+'i',st+'e',st+'iamo',st+'ite',st+'ono'])
  :[st+'o',st+'i',st+'e',st+'iamo',st+'ete',st+'ono'];
 const fs=d.f||(are?(hard?st+'h':soft?st.slice(0,-1):st)+'er':inf.slice(0,-1));
 const is=d.i||inf.replace(/re$/,'');
 const impf=d.imp?d.imp.split(' '):['vo','vi','va','vamo','vate','vano'].map(x=>is+x);
 let r=d.r&&d.r.includes(' ')?d.r.split(' '):are?['ai','asti','ò','ammo','aste','arono'].map(x=>st+x):ire?['ii','isti','ì','immo','iste','irono'].map(x=>st+x):['ei','esti','é','emmo','este','erono'].map(x=>st+x);
 if(d.r&&!d.r.includes(' ')){const l=d.r.slice(0,-1)+'e';r=[d.r,is+'sti',l,is+'mmo',is+'ste',l+'ro']}
 const cs=d.c||(are&&!d.p?bi+'i':p[0].replace(/o$/,'a')),cp=[cs,cs,cs,p[3],p[3].replace(/amo$/,'ate'),cs+'no'];
 const cb=d.ci||is,cimp=['ssi','ssi','sse','ssimo','ste','ssero'].map(x=>cb+x);
 const part=d.pp||(are?st+'ato':ire?st+'ito':st+'uto');
 const fut=['ò','ai','à','emo','ete','anno'].map(x=>fs+x),cond=['ei','esti','ebbe','emmo','este','ebbero'].map(x=>fs+x);
 const e=d.e||rf,A=e?V.essere:V.avere,ap=A.p.split(' '),ai=e?A.imp.split(' '):['avevo','avevi','aveva','avevamo','avevate','avevano'];
 const pt=n=>e?(n<3?part+'/a':part.slice(0,-1)+'i/e'):part;
 const P=['mi','ti','si','ci','vi','si'],q=a=>rf?a.map((x,n)=>P[n]+' '+x):a;
 let im=null;if(d.m!==0){const t=d.m||(are?p[2]:p[1]);im=['—',t,cs,p[3],d.mv||p[4],cs+'no'];
  if(rf)im=['—',t+'ti','si '+cs,p[3]+'ci',(d.mv||p[4])+'vi','si '+cs+'no']}
 const ger=(d.i||(are?st+'a':st+'e')).replace(/a$/,are||d.i?'a':'e')+'ndo';
 return{pres:q(p),pp:q(ap.map((x,n)=>x+' '+pt(n))),impf:q(impf),trap:q(ai.map((x,n)=>x+' '+pt(n))),fut:q(fut),cond:q(cond),rem:q(r),cpres:q(cp),cimp:q(cimp),imper:im,ger:ger+(rf?'si':''),part,aux:e?'essere':'avere'};
}
