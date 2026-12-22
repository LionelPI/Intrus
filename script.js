'use strict';
const $=s=>document.querySelector(s),app=$('main'),sheet=$('dialog');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const modes=['Imposteur','Mister White'],levels=['Facile','Normal','Difficile','Extrême','Aléatoire'];
const events=['Silence|Mime ton indice sans parler.','Panique|Trois secondes chacun pour donner un indice.','Inversion|Jouez dans le sens inverse des aiguilles d’une montre.','Mensonge|Donnez chacun un indice trompeur.','Interdit|Ne répétez aucun indice.','Interrogatoire|Pose chacun une question à un autre joueur.','Musical|Chante ton indice.','Association|Dis le premier mot qui te vient à l’esprit.','Face-à-face|Défendez-vous mutuellement.'];
let cfg={powers:false,vibration:true,n:4,names:['','','',''],avatars:[0,1,2,3],mode:0,category:'Toutes',level:4,secret:false,last:false,event:false,music:false,sfx:true,custom:'',stats:{},played:[],rounds:0};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('intrus3'))||{})}catch{}
cfg.themes??=cfg.category==='Toutes'?[]:[renames[cfg.category]||cfg.category];
if(!modes[cfg.mode]){cfg.mode=0;save()}
function save(){try{localStorage.setItem('intrus3',JSON.stringify(cfg))}catch{}}
let g,timer,audio,musicTimer,step=0;
function tone(hz,d=.1,vol=.05,end=hz){
 if(!audio||document.hidden)return;
 let t=audio.currentTime,o=audio.createOscillator(),v=audio.createGain();
 o.type='triangle';o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+d);
 v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(vol,t+.015);v.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(v).connect(audio.destination);o.start(t);o.stop(t+d);
}
function sound(big=false){if(cfg.sfx)tone(big?260:480,big?.6:.09,.12,big?36:200)}
function unlock(){
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}catch{}
 if(!musicTimer&&cfg.music)musicTimer=setInterval(()=>{
 let n=[73,110,146,110,69,103,138,207,65,98,130,196,69,104,138,155][step++%16];
 tone(n,.65,.045);if(step%4===1)tone(n*4,1.5,.018)
 },365);
 if(!cfg.music){clearInterval(musicTimer);musicTimer=null}
}
const icons={arrow:'M4 12h16m-7-7 7 7-7 7',close:'M5 5l14 14M19 5 5 19',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',rules:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',cup:'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v6m-5 0h10',options:'M3 6h4m4 0h10M3 18h10m4 0h4M7 4h4v4H7zm6 12h4v4h-4z',eye:'M1 12Q12 -3 23 12 12 27 1 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',check:'M4 12l5 5L20 6'};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const btn=(label,a,c='primary',extra='')=>`<button class="${c}" data-do="${a}" ${extra}>${label}</button>`;
const round=(k,a,title)=>btn(icon(k),a,'round',`aria-label="${title}" title="${title}"`);
const foot=s=>`<div class="foot">${s}</div>`;
const animals=['Renard','Raton laveur','Harfang','Chat','Ours','Lapin','Grenouille','Chauve-souris'];
function animal(id){
 return `<i class="avatar" style="background-position:${(id%4)*100/3}% ${id<4?0:100}%"></i>`
}
const avatar=i=>animal(cfg.avatars[i]);
function gallery(i){
 modal('Choisis ton avatar',`<div class="gallery">${animals.map((name,j)=>
  btn(animal(j)+'<span>'+name+'</span>','pickAvatar:'+i+':'+j,'animal'+(cfg.avatars[i]===j?' active':''))).join('')}</div>`)
}
function changeAvatar(i,j){
 const other=cfg.avatars.indexOf(j);
 if(other>=0)cfg.avatars[other]=cfg.avatars[i];
 cfg.avatars[i]=j;save();setup()
}
const moon='<svg viewBox="0 0 32 32" class="moon" aria-hidden="true"><path d="M20 2A14 14 0 1 0 30 21 13 13 0 0 1 20 2Z"/><path d="M25 3l1.6 5.5L32 10l-5.4 1.6L25 17l-1.6-5.4L18 10l5.4-1.5Z"/></svg>';
$('#lights').innerHTML=Array.from({length:30},(_,i)=>`<i style="left:${(i*31)%100}%;top:${(i*17)%100}%;animation-delay:-${i*.51}s;animation-duration:${4+i%6}s"></i>`).join('');
function show(html,lobby=false){
 if(sheet.open)sheet.close();
 clearInterval(timer);app.className=lobby?'home':g?.out?.length?'darker':'';
 app.innerHTML=lobby?html:`<div class="panel"><header><div class="banner">${moon} L’Intrus</div>${round('sound','audio','Son')}${round('close',g?'quit':'home','Menu')}</header>${html}</div>`;
 window.scrollTo(0,0);
}
function modal(title,html){sheet.innerHTML=`<section><div class="row"><h3>${title}</h3>${round('close','close','Fermer')}</div>${html}</section>`;sheet.showModal()}
// Écran d’accueil. Les coordonnées des calques sont celles de l’illustration originale.
let firstVisit=true;
function scenery(){
 const leaves=Array.from({length:6},(_,i)=>`
  <g transform="translate(${[30,840,125,700,235,855][i]} ${[140,310,615,525,340,80][i]})">
   <g class="wind" style="animation-delay:-${i*2.36}s;animation-duration:${9+i%4}s">
    <path fill="url(#jade)" d="M0 0 Q5 -22 43 -19 Q33 5 0 0"/>
    <path fill="none" stroke="#bdf698" stroke-width="1.2" d="M-5 2 Q15 -11 40 -18"/>
   </g>
  </g>`).join('');
 return `<svg class="night" viewBox="0 0 910 860" preserveAspectRatio="none" aria-hidden="true">
  <defs>
   <linearGradient id="jade" x2="1" y2="1"><stop stop-color="#a7e492"/><stop offset="1" stop-color="#04755d"/></linearGradient>
   <linearGradient id="tail"><stop stop-color="#edfff7" stop-opacity="0"/><stop offset="1" stop-color="#fff7bb"/></linearGradient>
   <radialGradient id="halo"><stop stop-color="#9bffdb" stop-opacity=".25"/><stop offset="1" stop-color="#52ffca" stop-opacity="0"/></radialGradient>
   <radialGradient id="veil"><stop stop-color="#98fdeb" stop-opacity=".18"/><stop offset="1" stop-color="#68fcf8" stop-opacity="0"/></radialGradient>
   <clipPath id="sky"><path d="M0 0H910V529L855 419 793 452 642 399 650 380 583 247 487 324 408 332 338 280 326 385 256 438 184 320 99 434 0 405Z"/></clipPath>
   <clipPath id="corner"><path d="M682 0H910V146L778 127 681 149Z"/></clipPath>
   <image id="painting" href="images/intro.png" width="910" height="1729"/>
   <g id="forest"><use href="#painting"/><g clip-path="url(#corner)"><use href="#painting" transform="translate(910 0) scale(-1 1)"/></g></g>
  </defs>
  <g class="moonlight" clip-path="url(#sky)"><use href="#forest"/></g>
  <use class="cast" href="#forest"/>
  <circle class="aura" cx="458" cy="224" r="262" fill="url(#halo)"/>
  <g class="meteor"><path d="M0 0h200" stroke="url(#tail)" stroke-width="3"/><circle cx="199" r="4" fill="#fff6c0"/></g>
  <g class="look">
   <g class="eyes"><path d="M359 478 Q395 460 474 495 Q391 526 359 478 M493 485 Q526 427 575 427 Q574 488 493 485" fill="#49ffbb"/></g>
   <g class="blink" fill="#080917">
    <path d="M355 472 Q405 455 476 496 Q388 531 355 472Z"/>
    <path d="M491 487 Q527 420 577 424 Q577 491 491 487Z"/>
   </g>
  </g>
  <g class="haze"><ellipse cy="806" cx="175" rx="400" ry="80" fill="url(#veil)"/><ellipse cy="786" cx="765" rx="300" ry="88" fill="url(#veil)"/></g>
  <path class="comet" pathLength="100" d="M888 690 C921 781 677 797 524 821 S285 858 207 900" stroke="#fff7b8" stroke-width="6" fill="none"/>
  ${leaves}
 </svg>`
}
function home(){
 g=null;
 show(`<div class="opening ${firstVisit?'premiere':''}">
  <div class="canopy">${scenery()}</div>
  <div class="title-box">
   <h1 aria-label="L’Intrus">
    <svg viewBox="0 860 910 298" preserveAspectRatio="none" aria-hidden="true">
     <image href="images/intro.png" width="910" height="1729"/>
     <path class="comet underline" pathLength="100" d="M204 1149 Q344 1071 595 1121 Q759 1157 850 1072" fill="none" stroke="#fffbc8" stroke-width="4"/>
     <path class="spark" d="M170 865L176 910 217 919 176 925 170 969 164 925 123 919 164 910Z"/>
     <path class="spark right" d="M810 902L816 942 857 950 816 956 810 997 804 956 766 950 804 942Z"/>
    </svg>
   </h1>
   <div class="meta">2 à 4 joueurs · 1 téléphone</div>
  </div>
  <div class="start-actions">
   ${btn('Commencer '+icon('arrow'),'setup')}
   <div class="group">${btn(icon('rules')+' Règles','rules','line')}${btn(icon('cup')+' Classement','scores','line')}</div>
  </div>
 </div>
 <div class="tools">${round('sound','audio','Son')}${round('full','fullscreen','Plein écran')}</div>`,true);
 firstVisit=false
}
const tabs=(key,arr,offset=0)=>`<div class="tabs">${arr.map((v,i)=>btn(v,'set:'+key+':'+(i+offset),cfg[key]===i+offset?'on':'',`aria-pressed="${cfg[key]===i+offset}"`)).join('')}</div>`;
// Les illustrations partagent une planche. Les champs et les boutons sont natifs.
function setupArt(box,css){
 return `<svg class="${css}" viewBox="${box}" preserveAspectRatio="none" aria-hidden="true">
  <image href="images/partie.png" width="856" height="1836"/>
 </svg>`
}
const tiers=[
 ['Commun',50,'#74ffd0'],['Rare',30,'#7ecaff'],['Épique',15,'#de9aff'],['Légendaire',5,'#ffda74']
];
// Identifiants stables pour les préférences enregistrées sur le téléphone.
const deck15={
 shield:[0,'Bouclier','Annule une voix contre toi.','⬡'],
 quiet:[0,'Silence','Un joueur passe son premier indice.','∅'],
 more:[0,'Rappel','Un joueur doit donner deux indices au lieu d’un.','↻'],
 spy:[0,'Espion','Découvre le choix initial d’un joueur après le vote.','◉'],
 mime:[0,'Mime','Un joueur doit mimer son premier indice.','✋'],
 double:[1,'Double vote','Ton bulletin compte pour deux voix.','×2'],
 cancel:[1,'Annulation','Supprime le bulletin d’un joueur, même s’il compte double.','✕'],
 block:[1,'Blocage','Empêche un joueur d’utiliser son pouvoir pour ce vote.','⊘'],
 detect:[1,'Détective','Compare en secret les mots de deux joueurs, toi compris si tu le souhaites.','◎'],
 mirror:[1,'Miroir','Renvoie la première voix contre toi à son auteur. Si celui-ci est hors du départage, la voix est annulée.','◇'],
 control:[2,'Manipulation','Choisis à qui va le bulletin d’un autre joueur.','✧'],
 joker:[2,'Joker','Après le résultat provisoire, tu peux changer ton vote.','♠'],
 steal:[2,'Voleur','Prends le pouvoir encore disponible d’un autre joueur. Il perd sa carte.','♟'],
 life:[3,'Seconde vie','Automatique. Survis à une élimination et relance le vote sans dévoiler ton rôle.','♥'],
 eclipse:[3,'Éclipse','Neutralise tous les autres pouvoirs de ce vote, même la Seconde vie.','◐']
};
const ids15=Object.keys(deck15);
const openingPowers=['quiet','mime','more','steal','detect'];
cfg.allowed=Array.isArray(cfg.allowed)?ids15.filter(id=>cfg.allowed.includes(id)):ids15.slice();
function drawPowers(n,allowed){
 const bag=allowed.slice(),out=[];
 while(out.length<n&&bag.length){
  const groups=tiers.map(([,weight],level)=>({weight,cards:bag.filter(id=>deck15[id][0]===level)})).filter(t=>t.cards.length);
  let roll=Math.random()*groups.reduce((sum,t)=>sum+t.weight,0);
  const tier=groups.find(t=>(roll-=t.weight)<0)||groups.at(-1);
  const card=pick(tier.cards);
  out.push(card);bag.splice(bag.indexOf(card),1)
 }
 return out
}
function catalogue(){
 return `<details class="catalogue" ${cfg.powers&&cfg.allowed.length<cfg.n?'open':''}>
 <summary>Pouvoirs autorisés · <span id="allowedCount">${cfg.allowed.length} / 15</span></summary>
 <small>Choisis au moins ${cfg.n} cartes. Les chances par rareté se répartissent entre les groupes disponibles à chaque tirage, sans doublon.</small>
 ${tiers.map(([title,weight,color],level)=>`<section style="--gem:${color}"><h3>${title} · ${weight} %</h3>
 ${ids15.filter(id=>deck15[id][0]===level).map(id=>`<label class="ability"><span>${deck15[id][1]}<small>${deck15[id][2]}</small></span><input type="checkbox" data-ability="${id}" ${cfg.allowed.includes(id)?'checked':''}></label>`).join('')}</section>`).join('')}
 <button type="button" class="line" id="allCards">Tout sélectionner</button></details>`
}
function cardFeedback(){
 const counter=$('#allowedCount');
 if(counter)counter.textContent=cfg.allowed.length+' / 15'+(cfg.allowed.length<cfg.n?' · minimum '+cfg.n:'')
}
function powerOptions(ids){return ids.map(j=>`<option value="${j}">${nameOf(j)}</option>`).join('')}
function playerSelect(id,title,ids){
 return `<label class="power-target">${title}<select id="${id}">${powerOptions(ids)}</select></label>`
}
function buzz(pattern){
 if(cfg.vibration!==false&&typeof navigator!=='undefined'&&navigator.vibrate)navigator.vibrate(pattern)
}
function canPower(){return cfg.n>2}
function themeLabel(){return cfg.themes.length>1?cfg.themes.length+' thèmes':cfg.themes[0]||'Toutes'}
function poolForGame(){
 const all=!cfg.themes.length;
 const pool=bank.filter(w=>(all?!['After dark','Humour noir'].includes(w.category):cfg.themes.includes(w.category))&&(cfg.level===4||w.level===cfg.level));
 if(cfg.themes.includes('Personnalisé')){
  const custom=cfg.custom.split('\n').filter(s=>s.trim()).map(s=>({words:s.split('/').map(w=>w.trim())}));
  if(!custom.length)return [];
  pool.push(...custom)
 }
 return pool
}
function nextDeal(){++g.index===cfg.n?draw():deal()}
function powerPhase(){
 window.onpagehide=window.onblur=document.onvisibilitychange=null;
 if(!g.powers.length)return nextDeal();
 const i=g.index,key=g.powers[i];
 if(!key)return show(`<h2 class="phase">Carte dérobée</h2><div class="center">${avatar(i)}<strong>${nameOf(i)}</strong><p>Le Voleur a pris ta carte. Ton mot reste le même.</p></div>${foot(btn('Continuer','nextDeal'))}`);
 const [tier,name,desc,sigil]=deck15[key],[rarity,,color]=tiers[tier];
 const others=g.ids.filter(j=>j!==i);
 let controls='',hint='À activer pendant un seul vote secret.';
 if(key==='life')hint='Garde ta carte secrète. Elle se déclenche toute seule.';
 if(openingPowers.includes(key)){
  hint='À jouer maintenant, à l’abri des regards.';
  if(key==='detect'){
   controls=playerSelect('target','Comparer',g.ids)+playerSelect('other','Avec',g.ids.slice(1).concat(0))
  }else{
   const candidates=others.filter(j=>key==='steal'?!g.used.has(j)&&g.powers[j]:!g.tasks.some(t=>t.target===j));
   if(candidates.length)controls=playerSelect('target','Choisis un joueur',candidates);
   else hint='Aucune cible disponible.'
  }
 }
 show(`<h2 class="phase power-title">${nameOf(i)}</h2>
 <div class="center spell-stage" style="--gem:${color}">
 <article class="spell"><div class="kicker">${rarity}</div><div class="sigil" aria-hidden="true">${sigil}</div><h2>${name}</h2><p>${desc}</p></article>
 <small>${hint}</small>${controls}</div>
 ${foot((controls?btn('Utiliser '+name,'castOpen'):'')+btn(controls?'Passer sans utiliser':'Masquer et continuer','nextDeal',controls?'line':'primary'))}`);
 buzz(35);if(cfg.sfx)tone(420,.42,.07,850)
}
function castOpen(){
 const i=g.index,key=g.powers[i],target=Number($('#target').value);
 if(g.used.has(i)||!openingPowers.includes(key)||!g.ids.includes(target))return;
 if(key==='detect'){
  const other=Number($('#other').value);
  if(other===target)return modal('Même joueur','<p>Choisis deux personnes différentes.</p>'+btn('Compris','close'));
  g.used.add(i);
  show(`<h2 class="phase">Détective</h2><div class="center"><div class="entry">${avatar(target)}${avatar(other)}</div><h3>${nameOf(target)} et ${nameOf(other)}</h3><strong>${g.words[target]===g.words[other]?'Même mot':'Mots différents'}</strong><p>Garde cette information secrète.</p></div>${foot(btn('Masquer et continuer','nextDeal'))}`);
  return
 }
 if(target===i)return;
 if(key==='steal'){
  if(g.used.has(target)||!g.powers[target])return;
  g.powers[i]=g.powers[target];g.powers[target]=null;
  return powerPhase()
 }
 g.used.add(i);g.tasks.push({key,target});
 if(key==='quiet')g.silent=target;
 nextDeal()
}
function powerControl(){
 const i=g.live[g.index],code=g.powers[i];
 if(!g.secret||!g.powers.length)return '';
 if(!code)return '<small>Ta carte a été dérobée.</small>';
 if(g.used.has(i)||openingPowers.includes(code))return '';
 const [tier,name,desc]=deck15[code];
 if(code==='life')return '<small>♥ Seconde vie · protection automatique</small>';
 let targets='';
 if(['spy','block','cancel','control'].includes(code))targets=playerSelect('target','Joueur ciblé',g.live.filter(j=>j!==i));
 if(code==='control')targets+=playerSelect('redirect','Diriger sa voix vers',g.choices);
 return `<div class="power-box" style="--gem:${tiers[tier][2]}"><label>✦ ${name}<input type="checkbox" id="usePower"></label><small>${desc}</small><div class="select-pair">${targets}</div></div>`
}
function commitPower(){
 const i=g.live[g.index],code=g.powers[i];
 if(!code||code==='life'||openingPowers.includes(code)||g.used.has(i)||!$('#usePower')?.checked)return;
 const target=['spy','cancel','block','control'].includes(code)?Number($('#target').value):null;
 const redirect=code==='control'?Number($('#redirect').value):null;
 g.effects.push({i,code,target,redirect})
}
function activeEffect(code){return g.active.find(e=>e.code===code)}
function resolvePowers(){
 const eclipse=g.effects.find(e=>e.code==='eclipse');
 const blocked=g.effects.find(e=>e.code==='block')?.target;
 g.active=eclipse?[eclipse]:g.effects.filter(e=>e.i!==blocked);
 g.active.forEach(e=>g.used.add(e.i));
 g.privateQueue=g.active.filter(e=>e.code==='spy'||e.code==='joker').sort((a,b)=>Number(a.code==='joker')-Number(b.code==='joker'));
 privateTurn()
}
function privateTurn(){
 const turn=g.privateQueue[0];
 if(!turn)return countVotes();
 show(`<h2 class="phase">Message privé</h2><div class="center">${emblem('lock')}${medal(turn.i)}<p>Passe le téléphone à</p><strong>${nameOf(turn.i)}</strong></div>${foot(btn('Je suis '+nameOf(turn.i),'readTurn'))}`)
}
function readTurn(){
 const {i,code,target}=g.privateQueue[0];
 if(code==='spy'){
  const choice=g.ballots[g.live.indexOf(target)];
  return show(`<h2 class="phase">Espion</h2><div class="center"><p>Choix initial de ${nameOf(target)}</p>${medal(choice)}<strong>${nameOf(choice)}</strong></div>${foot(btn('Masquer et continuer','endTurn'))}`)
 }
 const counts=weightedVotes(),old=g.ballots[g.live.indexOf(i)];
 show(`<h2 class="phase">Joker</h2><p>Résultat provisoire · ton choix actuel est ${nameOf(old)}.</p>
 <div class="stack">${g.choices.map(j=>`<div class="suspect tally-row">${avatar(j)}<span>${nameOf(j)}</span><b>${counts[j]} voix</b></div>`).join('')}</div>
 ${foot(playerSelect('replacement','Changer ton bulletin',[old,...g.choices.filter(j=>j!==old&&(j!==i||g.tied))])+btn('Valider mon choix','endTurn'))}`)
}
function endTurn(){
 const turn=g.privateQueue.shift();
 if(turn.code==='joker')g.ballots[g.live.indexOf(turn.i)]=Number($('#replacement').value);
 privateTurn()
}
// Recalcul pur pour que le Joker et le résultat final appliquent les mêmes règles.
function weightedVotes(){
 const counts=g.ids.map(()=>0),cancel=activeEffect('cancel'),control=activeEffect('control');
 const mirror=activeEffect('mirror'),shield=activeEffect('shield');
 let reflected=false;
 g.live.forEach((voter,index)=>{
  if(cancel?.target===voter)return;
  const target=control?.target===voter?control.redirect:g.ballots[index];
  const weight=activeEffect('double')?.i===voter?2:1;
  counts[target]+=weight;
  if(mirror?.i===target&&!reflected){
   reflected=true;counts[target]--;
   if(g.choices.includes(voter))counts[voter]++
  }
 });
 if(shield)counts[shield.i]=Math.max(0,counts[shield.i]-1);
 return counts
}
function playerStats(i){
 const key='p:'+normalize(g.names[i]);
 return cfg.stats[key]??={name:g.names[i],points:0,wins:0,correct:0,out:0,quiet:0,guess:0}
}
function animateTally(result){
 if(typeof requestAnimationFrame!=='function'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const cells=app.querySelectorAll('.tally-count');
 const order=shuffle(result.flatMap(([id,n],i)=>Array(n).fill(i)));
 if(!order.length)return;
 const totals=result.map(()=>0);
 const tally=app.querySelector('.tally');
 tally.classList.add('counting');
 cells.forEach(c=>c.textContent='0 voix');
 const forward=app.querySelector('[data-do="verdict"]');
 forward.disabled=true;
 let index=0;
 function reveal(){
  if(!forward.isConnected)return;
  const i=order[index++];
  cells[i].textContent=++totals[i]+' voix';
  cells[i].animate([{transform:'scale(1.22)',background:'#137966'},{transform:'scale(1)'}],{duration:300});
  if(cfg.sfx)tone(400+index*72,.1);
  if(index<order.length)timer=setTimeout(reveal,450);
  else {forward.disabled=false;buzz(55);cells.forEach((el,i)=>el.parentElement.classList.toggle('leader',totals[i]===totals[0]));tally.classList.remove('counting');tally.classList.add('counted')}
 }
 timer=setTimeout(reveal,550)
}

function modeHint(){
 const duel=cfg.n===2?'Duel • Après 3 échanges, devine ton rôle. Premier à 3 points. ':'';
 return duel+(cfg.mode===0?'Un joueur reçoit un mot voisin du mot commun.':'Un joueur reçoit un indice sans le savoir.')
}
function modeCard(label,i){
 const art=setupArt(i?'448 1052 343 158':'69 1052 340 158','mode-art');
 return btn(art+`<span class="tick">${icon('check')}</span><span class="mode-label">${label}</span>`,
  'set:mode:'+i,'mode-card',`aria-pressed="${cfg.mode===i}"`)
}
function playerField(value,i){
 const name='Joueur '+(i+1);
 return `<div class="entry" style="--order:${i}">
   ${btn(avatar(i),'avatar:'+i,'round','aria-label="Changer l’avatar '+(i+1)+'"')}
   <label>
    <input data-name="${i}" maxlength="16" placeholder="${name}" aria-label="${name}" value="${esc(value)}" autocomplete="off">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M4 16l4 4"/></svg>
   </label>
  </div>`
}
function setup(){
 g=null;
 show(`<h2 class="setup-title" aria-label="Nouvelle partie">
   ${setupArt('0 0 856 365','setup-sky')}
   <i aria-hidden="true"></i>
  </h2>
  <div class="row players-count"><h3>Joueurs</h3>${tabs('n',[2,3,4],2)}</div>
  <div class="roster">${cfg.names.slice(0,cfg.n).map(playerField).join('')}</div>
  <div class="modes" role="group" aria-label="Mode de jeu">${modes.map(modeCard).join('')}</div>
  <small id="hint" aria-live="polite">${modeHint()}</small>
  ${foot(btn(icon('options')+'<span>'+esc(themeLabel())+' · '+levels[cfg.level]+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>','options','line')+
  btn('Lancer la partie '+icon('arrow'),'start'))}
  ${setupArt('0 1627 856 209','setup-ground')}`)
}
function chooseSetting(key,value){
 cfg[key]=Number(value);save();
 if(key!=='mode'){setup();return}
 // Le choix du mode ne doit pas relancer l'animation des joueurs.
 app.querySelectorAll('.mode-card').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===cfg.mode)));
 $('#hint').textContent=modeHint()
}
const check=(key,label)=>`<label class="item">${label}<input type="checkbox" data-pref="${key}" ${cfg[key]?'checked':''}></label>`;
const select=(key,arr,active)=>`<select data-pref="${key}">${arr.map(a=>`<option ${a===active?'selected':''}>${esc(a)}</option>`).join('')}</select>`;
function options(){
 const categories=[...Object.keys(lists),'Personnalisé'];
 modal('Options de jeu',`<details class="themes"><summary>Thèmes · <span id="selectedThemes">${esc(themeLabel())}</span></summary>
 <div class="chips">${['Toutes',...categories].map(t=>`<label><input type="checkbox" data-theme="${t}" ${(t==='Toutes'?!cfg.themes.length:cfg.themes.includes(t))?'checked':''}><span>${t}</span></label>`).join('')}</div>
 <small>Combine plusieurs thèmes. « Toutes » exclut After dark, Humour noir et tes mots personnels.</small>
 <div id="custom" ${cfg.themes.includes('Personnalisé')?'':'hidden'}><small>Une ligne par trio, mot / imposteur / indice.</small><textarea rows="4" data-pref="custom" placeholder="Plage / Piscine / Sable">${esc(cfg.custom)}</textarea></div></details>
 <label>Difficulté ${select('level',levels,levels[cfg.level])}</label>
 <small>La difficulté concerne les mots intégrés.</small>
 ${canPower()?check('powers','Pouvoirs secrets')+'<small>Active le vote secret. Un pouvoir par personne, utilisable une seule fois.</small>'+catalogue()+check('secret','Vote secret')+check('last','Dernière chance • 10 s'):'<small>Les pouvoirs sont disponibles en Imposteur et Mister White à 3 ou 4 joueurs.</small>'}
 ${check('event','Événements surprises')}${check('vibration','Vibrations')}
 ${btn('Terminé','close')}`);
 syncVote();
 const all=$('#allCards');
 if(all)all.onclick=()=>{
  cfg.allowed=ids15.slice();sheet.querySelectorAll('[data-ability]').forEach(el=>el.checked=true);
  cardFeedback();save()
 }
}
function syncVote(){
 const box=sheet.querySelector('[data-pref="secret"]');
 if(box){box.checked=cfg.powers||cfg.secret;box.disabled=cfg.powers}
}
function rules(){modal('Règles du jeu',`<h3>Le secret</h3><p>Faites tourner le téléphone. Maintiens le bouton pour lire ton mot. L’imposteur reçoit un mot voisin, Mister White un indice qui ressemble à un mot normal. Personne ne connaît son rôle.</p><h3>Un oubli ?</h3><p>Touche « Revoir mon mot », choisis ton prénom et maintiens le bouton à l’abri des regards. Relâche pour cacher le mot. Pendant un vote secret, seule la carte du joueur en train de voter est disponible.</p>
 <h3>Le tour de table</h3><p>À partir du joueur tiré au sort, donnez chacun un indice à voix haute dans le sens horaire sans dire votre mot. Discutez et votez. À quatre, vous avez deux essais. À trois, un seul. Après une erreur, l’innocent sort et les autres redonnent un indice.</p>
 <p>En vote secret, vous revotez immédiatement entre les ex æquo. En cas de nouvelle égalité, décidez ensemble. Avec la dernière chance, l’intrus démasqué a 10 secondes pour dire le mot commun à voix haute. Les autres joueurs choisissent « Oui » si le mot a été trouvé à temps, sinon « Non ». En cas de réussite, l’intrus vole la victoire.</p>
 <h3>Duel à deux</h3><p>Après trois échanges, chacun devine secrètement son rôle. Un point par bonne réponse. Premier à trois, égalité possible.</p>

 <h3>Pouvoirs secrets</h3><p>À trois ou quatre, active les pouvoirs dans les options. Chacun reçoit une carte différente. Les cartes de discussion, le Voleur et le Détective se jouent dès la distribution. La Seconde vie est automatique. Les autres s’activent pendant un vote secret, une seule fois.</p>
 ${ids15.map(id=>`<p><b>${deck15[id][1]}</b> · ${deck15[id][2]}</p>`).join('')}
 <p>Éclipse passe avant Blocage. Une carte neutralisée reste disponible. L’Espion voit le choix initial. Le Joker peut modifier son bulletin avant le décompte définitif. Annulation prime sur Manipulation, puis viennent Double vote, Miroir et Bouclier. Le bonus d’accusation suit le choix personnel final. La Seconde vie relance un scrutin complet.</p>
 <h3>Championnat</h3><p>Innocent gagnant +2, imposteur +4, Mister White +5. Bonne accusation secrète +1, innocent éliminé −1, mot retrouvé +3 en plus. Les scores suivent les prénoms.</p>${btn('Compris','close')}`)}
function scores(){
 let a=Object.values(cfg.stats).sort((a,b)=>b.points-a.points);
 let titles=['Le manipulateur','Le détective','Le mal-aimé','Le fantôme','Le cerveau'];
 let badges=['wins','correct','out','quiet','guess'].map((k,i)=>{
 let best=Math.max(0,...a.map(p=>p[k]));return best?`<div class="item">${titles[i]}<span>${a.filter(p=>p[k]===best).map(p=>esc(p.name)).join(', ')} · ${best}</span></div>`:''}).join('');
 modal('Classement',a.length?`<small>${cfg.rounds} manche(s) terminée(s)</small>${a.map((p,i)=>`<div class="item">${i+1}. ${esc(p.name)} <b>${p.points} pts</b></div>`).join('')}${badges?'<h3>Distinctions</h3>'+badges:''}<small>Le fantôme compte les manches sans vote reçu en scrutin secret.</small>${btn('Réinitialiser','reset','line')}`:'<p>Termine une manche pour enregistrer tes premiers points.</p>')
}
document.addEventListener('input',e=>{
 let el=e.target,k=el.dataset.pref;
 if(el.dataset.ability){
  cfg.allowed=ids15.filter(id=>id===el.dataset.ability?el.checked:cfg.allowed.includes(id));cardFeedback()
 }
 if(el.dataset.theme){
 const t=el.dataset.theme;
 cfg.themes=t==='Toutes'?[]:el.checked?[...new Set([...cfg.themes,t])]:cfg.themes.filter(x=>x!==t);
 sheet.querySelectorAll('[data-theme]').forEach(box=>box.checked=box.dataset.theme==='Toutes'?!cfg.themes.length:cfg.themes.includes(box.dataset.theme));
 $('#custom').hidden=!cfg.themes.includes('Personnalisé');
 $('#selectedThemes').textContent=themeLabel()
 }
 if(el.dataset.name!==undefined)cfg.names[el.dataset.name]=el.value;
 if(k){cfg[k]=el.type==='checkbox'?el.checked:k==='level'?el.selectedIndex:el.value;
 if(k==='powers')syncVote();if(k==='music')unlock()}
 if(el.dataset.theme||k==='level'){const label=app.querySelector('[data-do="options"] span');if(label)label.textContent=themeLabel()+' · '+levels[cfg.level]}
 save()
});
const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/[ -]+/g,' ');
const nameOf=i=>esc(g.names[i]);
const portrait=i=>`<div class="portrait">${avatar(i)}</div>`;

function start(duel=[0,0]){
 if(canPower()&&cfg.powers&&cfg.allowed.length<cfg.n)return modal('Pas assez de cartes',`<p>Pour ${cfg.n} joueurs, sélectionne au moins ${cfg.n} pouvoirs différents ou désactive les pouvoirs secrets.</p>${btn('Modifier les options','options')}`);
 const names=cfg.names.slice(0,cfg.n).map((s,i)=>s.trim()||'Joueur '+(i+1));
 if(new Set(names.map(normalize)).size!==cfg.n)return modal('Prénoms identiques','<p>Choisis un prénom différent pour chaque joueur.</p>');
 const pool=poolForGame();
 if(!pool.length||pool.some(({words:w})=>w.length!==3||new Set(w.map(normalize)).size!==3||w.some(x=>!x||x.length>25)))return modal('Trio incomplet','<p>Indique trois mots différents par ligne, séparés par / et limités à 25 caractères chacun.</p>'+btn('Modifier','options'));
 let fresh=pool.filter(w=>!cfg.played.includes(w.words[0]));
 let [a,b,c]=pick(fresh.length?fresh:pool).words;
 cfg.played=[a,...cfg.played.filter(w=>w!==a)].slice(0,80);save();
 const ids=names.map((_,i)=>i),spy=pick(ids);

 const type=cfg.mode;
 let words=ids.map(i=>i===spy?(type===0?b:c):a);

 const assigned=canPower()&&cfg.powers?drawPowers(cfg.n,cfg.allowed):[];
 g={tasks:[],active:[],powers:assigned,used:new Set(),effects:[],names,ids,live:ids.slice(),type,spy,words,common:a,index:0,duel,delta:ids.map(()=>0),correct:new Set(),received:new Set(),out:[]};
 deal()
}
// Les deux consultations utilisent la même carte et le même mot, sans afficher le rôle.
const card=()=>`<div class="deck"><div class="card back">${moon}</div><div class="card front">${icon('eye')}<strong id="word"></strong><h3>Confidentiel</h3></div></div>`;
const holdButton=()=>'<button id="hold" class="primary">'+icon('eye')+' Maintiens pour voir</button>';
function deal(){
 const i=g.index;
 show(`<div class="delivery">
 <div class="kicker">0${i+1} / 0${cfg.n}</div>
 ${avatar(i)}
 <div class="recipient"><p>Passe le téléphone à</p><strong>${nameOf(i)}</strong></div>
 <div class="relic">
 <svg class="trail" viewBox="0 0 400 600" aria-hidden="true">
 <path d="M395 60 Q650 130 1 275 Q-220 345 394 450 Q560 498 200 643" pathLength="100"/>
 </svg>
 ${card()}
 </div></div>
 ${foot(holdButton()+btn(g.powers.length?'Découvrir mon pouvoir':i+1===cfg.n?'Qui commence ?':'Joueur suivant','next','line','disabled'))}`);
 bindCard(i,$('[data-do="next"]'))
}
function reviewButton(id=null){
 return btn(icon('eye')+' Revoir mon mot',id===null?'review':'review:'+id,'line reminder')
}
function review(id){
 if(!g||g.finished)return;
 if(id===undefined){
  modal('Revoir mon mot',`<p class="review-list">Choisis ton prénom à l’abri des regards.</p>
   ${g.live.map((i,j)=>btn(avatar(i)+'<span>'+nameOf(i)+'</span>'+icon('arrow'),'review:'+i,'btn suspect',`style="animation-delay:${j*.065}s"`)).join('')}`);
  return
 }
 const i=Number(id);
 if(!g.live.includes(i))return;
 modal('Revoir mon mot',`<div class="review-card"><div class="entry">${avatar(i)}<h3>${nameOf(i)}</h3></div>
  <div class="relic"><div class="ripples"></div><svg class="trail" viewBox="0 0 400 600" aria-hidden="true"><path d="M395 60 Q650 130 1 275 Q-220 345 394 450 Q560 498 200 643" pathLength="100"/></svg>${card()}</div>${holdButton()}${btn('Retour à la partie','close','line')}</div>`);
 bindCard(i,null)
}
function bindCard(i,next){
 const hold=$('#hold'),word=$('#word'),deck=$('.deck');
 let seen=false,delay;
 function reveal(){
  if(deck.classList.contains('open')||!hold.isConnected||(!next&&!sheet.open))return;
  word.textContent=g.words[i];deck.classList.add('open');
  hold.textContent='Relâche pour cacher';
  if(next){next.disabled=true;delay=setTimeout(()=>seen=true,390)}
  sound()
 }
 function hide(){
  clearTimeout(delay);word.textContent='';deck.classList.remove('open');
  hold.innerHTML=icon('eye')+' Maintiens pour voir';
  if(next)next.disabled=!seen
 }
 hold.onpointerdown=e=>{if(e.isPrimary&&e.button===0){hold.setPointerCapture(e.pointerId);reveal()}};
 hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=hide;
 hold.oncontextmenu=e=>e.preventDefault();
 hold.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)reveal()}};
 hold.onkeyup=hold.onblur=hide;
 window.onpagehide=window.onblur=document.onvisibilitychange=hide;
 if(!next)sheet.onclose=()=>{
  if(sheet.open)return;
  sheet.onclose=null;
  hide();
  if(window.onblur===hide)window.onpagehide=window.onblur=document.onvisibilitychange=null
 }
}
function eventNote(){
 if(g.tasks.length&&!g.out.length)return '<div class="note tasks">'+g.tasks.map(({key,target})=>`<p><b>${nameOf(target)}</b> ${({quiet:'passe son premier indice.',more:'donne deux indices.',mime:'mime son premier indice.'})[key]}</p>`).join('')+'</div>';
 if(!cfg.event)return '';
 const [title,rule]=pick(events).split('|');
 const pair=title==='Face-à-face'?shuffle(g.live).slice(0,2).map(nameOf).join(' & '):'';
 return `<div class="note"><h3>${title}</h3><p>${rule} ${pair}</p></div>`
}
// Un seul tirage, après la distribution initiale.
function draw(){
 window.onpagehide=window.onblur=document.onvisibilitychange=null;
 const order=shuffle(g.live);if(order[0]===g.silent){const j=1+Math.floor(Math.random()*(order.length-1));[order[0],order[j]]=[order[j],order[0]]}
 const first=order[0],duel=cfg.n===2;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const sparks=Array.from({length:28},(_,j)=>`<i style="--angle:${j*360/28}deg;--reach:${58+j%5*6}%;--lag:${j%4*32}ms"></i>`).join('');
 show(`<section class="draw">
  <h2>Qui commence ?</h2>
  <div class="wheel" aria-hidden="true">
   <div class="ripples"></div><div class="dial"></div>
   <div id="roll"></div>
   <svg viewBox="0 0 240 240" class="bezel">
    <circle cx="120" cy="120" r="118" stroke="#ffe292" stroke-width="1.4"/>
    <path fill="#ffcb52" stroke="#ffefaa" stroke-width="1" d="M110 3 120 -5 130 3 120 18Z"/>
    <path fill="#fff8cb" stroke="none" d="M110 3 120 -5V18Z"/>
    <path stroke="#ffde81" stroke-dasharray=".4 3" stroke-width="2" d="M229 61C334 -6 162 -8 68 12M11 103C-119 180 63 201 124 208M218 164Q293 194 162 234"/>
   </svg>
   <div class="burst">${sparks}</div>
  </div>
  <strong id="starter" aria-live="polite">Tirage en cours…</strong>
  <div id="info"><p>${duel?'Échangez chacun 3 indices à tour de rôle.':'Donnez chacun un indice à voix haute.'}</p>${eventNote()}</div>
 </section>${foot(reviewButton()+btn((duel?'Deviner mon rôle':'Passer au vote')+icon('arrow'),'vote','primary','disabled'))}`);
 const stage=$('.draw'),roll=$('#roll'),voteButton=$('[data-do="vote"]');
 // Le dernier cran tombe toujours sur le premier joueur de la liste mélangée.
 const steps=16;
 let tick=0;
 function advance(){
  const remaining=steps-tick;
  roll.innerHTML=avatar(order[remaining%order.length]);
  if(!remaining){
   stage.classList.add('chosen');
   $('#starter').textContent=g.names[first];
   voteButton.disabled=false;
   if(cfg.sfx){tone(523,.54,.075);tone(784,.72,.05);tone(1046,.85,.035)}
   return
  }
  if(cfg.sfx)tone(620+tick*16,.055,.04,340);
  const t=tick++/steps;
  timer=setTimeout(advance,Math.round(75+372*t*t))
 }
 if(reduced)tick=steps;
 advance()
}
function vote(tied=null){
 g.tied=tied;g.ballots=[];g.index=0;g.secret=cfg.secret||cfg.n===2||g.powers.length>0;g.effects=[];g.active=[];
 g.choices=tied||g.live.slice();
 if(g.secret)handoff();else ballot()
}
function emblem(kind){
 const shapes={
  lock:'<path class="shackle" d="M11 19V13a9 9 0 0 1 18 0v6" stroke-width="4"/><rect x="6" y="17" width="28" height="20" rx="4" fill="currentColor"/><path d="M20 24v6" stroke="#321a0b" stroke-width="4"/>',
  sand:'<path d="M8 4h24M8 36h24M10 4Q10 15 20 20Q30 25 30 36H10Q10 25 20 20Q30 15 30 4Z"/><path fill="currentColor" d="M15 12h10l-5 6ZM14 33l6-6 6 6Z"/>',
  crown:'<path fill="#ffbf39" stroke="#fff0a9" d="M4 10l10 8 6-14 6 14 10-8-4 20H8Z"/><path d="M9 34h22"/><path fill="#6a329b" d="M20 15l4 6-4 5-4-5Z"/>'
 };
 return `<svg class="emblem ${kind}" viewBox="0 0 40 40" aria-hidden="true">${shapes[kind]}</svg>`
}
function medal(i,kind=''){
 const dust=Array.from({length:22},(_,j)=>`<i style="--angle:${j*360/22}deg;--reach:${62+j%5*8}%;--lag:${j%4*45}ms"></i>`).join('');
 return `<div class="portrait medal ${kind}">${avatar(i)}<div aria-hidden="true" class="burst">${dust}</div>${['sand','crown'].includes(kind)?emblem(kind):''}</div>`
}
function handoff(){
 let i=g.live[g.index];
 show(`<h2 class="phase pass">${cfg.n===2?'Duel':'Vote secret'}</h2><div class="center">${emblem("lock")}<p>Passe le téléphone à</p>${medal(i)}<strong>${nameOf(i)}</strong><div class="kicker">${g.index+1} / ${g.live.length}</div></div>${foot(reviewButton(g.secret?g.live[g.index]:null)+btn('Je suis '+nameOf(i),'ballot'))}`)
}
function ballot(){
 const duel=cfg.n===2;
 g.choice=null;
 let choices=duel?[0,1]:g.choices.filter(v=>!g.secret||v!==g.live[g.index]||g.tied);
 show(`<h2 class="phase ballot">${duel?'Qui suis-je ?':'Le vote'}</h2><p>${g.secret?nameOf(g.live[g.index])+' · ':''}${duel?'Choisis ton rôle en secret.':g.tied?'Départagez les ex æquo.':'Qui est l’intrus ?'}</p>
 <div class="stack">${choices.map((v,i)=>btn((duel?'':avatar(v))+'<span>'+(duel?['Innocent',modes[cfg.mode]][v]:nameOf(v))+'</span><b>○</b>','choose:'+v,'btn suspect',`style="animation-delay:${i*.06}s"`)).join('')}</div>
 ${powerControl()}
 ${foot(reviewButton(g.secret?g.live[g.index]:null)+btn('Confirmer le vote','confirm','primary','disabled'))}`)
}
function confirmVote(){
 let v=g.choice;if(v===null)return;
 if(!g.secret)return resolveVote(v);
 commitPower();g.ballots.push(v);g.choice=null;buzz(28);
 if(++g.index<g.live.length)return handoff();
 if(cfg.n===2)return finish(false);
 resolvePowers()
}
function countVotes(){
 const counts=weightedVotes();
 let result=g.choices.map(id=>[id,counts[id]]).sort((a,b)=>b[1]-a[1]);
 g.ballots.forEach((x,i)=>{g.received.add(x);if(x===g.spy)g.correct.add(g.live[i])});
 let tied=result.filter(r=>r[1]===result[0][1]).map(r=>r[0]);
 g.leaders=tied;
 show(`<h2 class="phase">Dépouillement</h2>${activeEffect('eclipse')?'<p>Éclipse · tous les autres pouvoirs de ce vote sont suspendus.</p>':''}
 <ul class="stack tally">
  ${result.map(([id,n],i)=>`
   <li class="suspect tally-row" style="animation-delay:${.09*i}s">
    ${avatar(id)}
    <span class="tally-name">${nameOf(id)}</span>
    <b class="tally-count">${n} voix</b>
   </li>`).join('')}
 </ul>
 ${tied.length>1?'<p>Égalité · '+(g.tied?'Tranchez ensemble.':'Revotez entre les ex æquo.')+'</p>':''}
 ${foot(btn(tied.length===1?'Verdict':g.tied?'Décision collective':'Revoter','verdict'))}`);animateTally(result)
}
function countdown(seconds,done){
 let end=Date.now()+seconds*1000;
 $('#clock').textContent=seconds;
 let previous=seconds;
 timer=setInterval(()=>{
 const remaining=Math.max(0,end-Date.now()),left=Math.ceil(remaining/1000);
 const clock=$('#clock');
 clock.parentElement?.style.setProperty('--arc',remaining/(seconds*10)+'%');
 clock.parentElement?.classList.toggle('urgent',left>0&&left<=3);
 if(previous!==left){
  clock.textContent=left;
  if(cfg.sfx&&left>0)tone(left<=3?840:480,.13,left<=3?.1:.04,310);
  previous=left
 }
 if(left<=0){clearInterval(timer);sheet.close();done()}},100)
}
function verdict(){
 if(g.leaders.length===1)return resolveVote(g.leaders[0]);
 if(g.tied){g.active=[];g.secret=false;g.choices=g.leaders;return ballot()}
 vote(g.leaders)
}
function resolveVote(v){
 if(g.powers[v]==='life'&&!g.used.has(v)&&!activeEffect('eclipse')&&activeEffect('block')?.target!==v){
  g.used.add(v);buzz([60,60,90]);sound(true);
  return show(`<h2 class="phase">Seconde vie</h2><div class="center">${medal(v)}<strong>${nameOf(v)}</strong><p>Le joueur reste en jeu. Son rôle reste secret.</p></div>${foot(btn('Relancer le vote','vote'))}`)
 }
 if(typeof requestAnimationFrame==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  show(`<h2 class="phase">Verdict</h2><div class="center reveal-out">${medal(v,'broken')}<strong>${nameOf(v)}</strong><p>Le masque tombe…</p></div>`);
  buzz([55,70,120]);sound(true);timer=setTimeout(()=>eliminate(v),1750)
 }else eliminate(v)
}
function eliminate(v){

 if(v===g.spy){
 if(!cfg.last)return finish(true);
 show(`<h2 class="phase ready">Dernière chance</h2><div class="center">${medal(v,"sand")}<strong>${nameOf(v)}</strong><p>Tu as 10 secondes pour dire le mot commun à voix haute et voler la victoire.</p></div>${foot(btn('Je suis prêt','guess'))}`);return
 }
 g.live=g.live.filter(i=>i!==v);g.out.push(v);g.delta[v]--;

 if(g.live.length<=2||g.out.length>=cfg.n-2)return finish(false);
 sound(true);show(`<h2 class="phase miss">Fausse piste !</h2><div class="center">${medal(v,"broken")}<div class="stamp">Innocent</div><h3>${nameOf(v)} • éliminé</h3><p>Discutez entre vous et donnez un nouvel indice. Encore une erreur et l’intrus gagne.</p>${eventNote()}</div>${foot(reviewButton()+btn('Passer au vote','vote'))}`)
}
function guess(){
 show(`<h2 class="phase timed">Dernière chance</h2>
 <div class="center">
  <div class="entry">${avatar(g.spy)}<h3>${nameOf(g.spy)}</h3></div>
  <div class="oral-clock"><div class="time" id="clock" role="timer"></div></div>
  <p id="oral-prompt" aria-live="polite">Dis le mot commun à voix haute !</p>
 </div>
 ${foot(`<div class="oral-judge">
   <h3>L’intrus a-t-il trouvé le mot à temps ?</h3>
   <div class="row">${btn(icon('check')+' Oui','answer:yes')}${btn(icon('close')+' Non','answer:no','line')}</div>
 </div>`)}`);
 // Le groupe peut valider une réponse donnée juste avant le signal.
 countdown(10,()=>{
  $('#oral-prompt').textContent='Temps écoulé ! Aux autres joueurs de décider.';
  sound(true)
 })
}
function answer(choice){
 const found=choice==='yes';
 finish(!found,found)
}
function finish(won,stolen=false){
 if(g.finished)return;g.finished=true;
 let duel=cfg.n===2,title=won?'Intrus démasqué !':stolen?'Victoire volée !':'L’intrus gagne !';
 cfg.rounds++;
 g.ids.forEach(i=>{
 let p=playerStats(i);
 if(duel){
 if(Boolean(g.ballots[i])===(i===g.spy)){g.duel[i]++;g.delta[i]++}
 }else{
 if(won&&i!==g.spy)g.delta[i]+=2;
 if(!won&&i===g.spy){p.wins++;g.delta[i]+=g.type===0?4:5;if(stolen){p.guess++;g.delta[i]+=3}}
 if(g.correct.has(i)){g.delta[i]++;p.correct++}
 if(g.out.includes(i))p.out++;
 if((cfg.secret||g.powers.length)&&!g.received.has(i))p.quiet++
 }
 p.points+=g.delta[i]
 });
 save();sound(true);buzz([60,70,110]);
 let more=duel&&Math.max(...g.duel)<3;
 if(duel)title=more?'Duel en cours':g.duel[0]===g.duel[1]?'Égalité !':nameOf(g.duel.indexOf(3))+' gagne !';
 const champ=duel?(!more&&g.duel[0]!==g.duel[1]?g.duel.indexOf(3):-1):won?-1:g.spy;
 show(`<h2 class="phase result">${title}</h2><div class="center">
 ${medal(g.spy,champ===g.spy?'crown':'')+`<div><div class="kicker">${modes[g.type]}</div><strong>${nameOf(g.spy)}</strong></div>`}
 ${duel?`<h3>${nameOf(0)} ${g.duel.join(' – ')} ${nameOf(1)}</h3>`:''}
 <div class="note"><h3>Mot commun · ${esc(g.common)}</h3><div>${g.type?'Indice':'Autre mot'} · ${esc(g.words[g.spy])}</div>
 ${g.ids.map(i=>`<div class="row score-line" style="--delay:${i*.1}s">${avatar(i)}<span>${nameOf(i)}${champ===i&&duel?emblem("crown"):""}${g.out.includes(i)?' (éliminé)':''}</span><b data-points="${g.delta[i]}">${g.delta[i]>=0?'+':''}${g.delta[i]} pt</b></div>`).join('')}</div></div>
 ${foot(btn(more?'Manche suivante':'Rejouer',more?'again':'start')+'<div class="row">'+btn('Classement','scores','line')+btn('Menu','home','line')+'</div>')}`)
 if(typeof requestAnimationFrame==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const points=app.querySelectorAll('[data-points]');
  const startTime=performance.now();
  function count(now){
   if(!points[0]?.isConnected)return;
   const progress=Math.min(1,Math.max(0,(now-startTime)/950));
   for(const el of points){
    const score=Math.round(Number(el.dataset.points)*progress);
    el.textContent=(score>=0?'+':'')+score+' pt'
   }
   if(progress<1)requestAnimationFrame(count)
  }
  count(startTime)
 }
}
const actions={
 review,home,setup,options,rules,scores,deal,ballot,verdict,guess,answer,
 close:()=>{},quit:()=>g.finished?home():modal('Quitter la manche ?',btn('Quitter','home')+btn('Continuer','close','line')),
 audio:()=>modal('Ambiance',check('sfx','Bruitages')+check('music','Musique')+btn('Terminé','close')),
 fullscreen:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{modal('Plein écran','<p>Le navigateur bloque le plein écran. Ouvre le jeu directement dans Chrome ou utilise F11 sur PC.</p>')}},
 set:chooseSetting,
 avatar:i=>gallery(+i),pickAvatar:(i,j)=>changeAvatar(+i,+j),
 start:()=>start(),again:()=>start(g.duel),
 next:powerPhase,nextDeal,castOpen,readTurn,endTurn,
 vote:()=>vote(),
 choose:v=>{
  // La fenêtre « Revoir mon mot » peut encore contenir des portraits masqués.
  const choices=app.querySelectorAll('button[data-do^="choose:"]');
  const selected=Array.from(choices).find(el=>el.dataset.do==='choose:'+v);
  if(!selected)return;
  g.choice=Number(v);
  app.querySelector('[data-do="confirm"]').disabled=false;
  choices.forEach(el=>{
   const active=el===selected;
   el.classList.toggle('on',active);
   el.setAttribute('aria-pressed',String(active));
   const mark=el.querySelector('b');
   if(mark)mark.innerHTML=active?icon('check'):'○';
  });
 },
 confirm:confirmVote,
 reset:()=>modal('Effacer tous les scores ?',btn('Effacer','erase')+btn('Annuler','scores','line')),
 erase:()=>{cfg.stats={};cfg.rounds=0;save();scores()}
};
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-do]');if(!b||b.disabled)return;
 if(sheet.open)sheet.close();unlock();sound();
 let [key,...args]=b.dataset.do.split(':');actions[key](...args)
});
home();
