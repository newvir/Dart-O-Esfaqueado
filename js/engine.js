/* Motor de cenas: diálogo, narração, wallpapers, chamada e chat estilo Discord */
const $=s=>document.querySelector(s);
const HAS=new Set(window.ASSETS||[]);
const A=k=>'assets/'+k+'.webp';
function pic(who,expr){ if(HAS.has(who+'_'+expr)) return who+'_'+expr; if(HAS.has(who+'_neutro')) return who+'_neutro'; return null; }
const CH={
  dart:{n:'Dart',c:'#c9d1ff',cam:'cam_dart'}, kwai:{n:'Kwai',c:'#f0b232',cam:'cam_kwai'}, navirx:{n:'Navirx',c:'#ffffff',cam:'cam_navirx'},
  black:{n:'Black',c:'#9aa0a6',cam:'cam_black'}, suri:{n:'Suri',c:'#ff6b81',cam:'cam_suri'}, lzin:{n:'Lzin',c:'#57a6ff',cam:'cam_lzin'},
  gieny:{n:'Gieny',c:'#e06c4a',cam:'cam_gieny'}, juh:{n:'Juh',c:'#b48cff',cam:'cam_juh'}, moninha:{n:'Moninha',c:'#d7a8ff',cam:'cam_moninha'},
  marie:{n:'Marie',c:'#ff9d5c',cam:'cam_marie'}, dreah:{n:'Dreah',c:'#3ec7c2',cam:'cam_dreah'}, smoka:{n:'Smoka',c:'#7bd88f',cam:'cam_smoka'},
  euros:{n:'Euros',c:'#f7a8c4',cam:'cam_euros'}, arthur:{n:'Arthur',c:'#e8a33c',cam:'cam_cela'},
  socorro:{n:'Dona Socorro',c:'#f1c27d'}, vozefa:{n:'Vó Zefa',c:'#f1c27d'}, tonho:{n:'Primo Tonho',c:'#f1c27d'}, raimundo:{n:'Seu Raimundo',c:'#f1c27d'},
  cicero:{n:'Cícero',c:'#f1c27d'}, lucia:{n:'Dona Lúcia',c:'#f1c27d'}, ze:{n:'Zé',c:'#f1c27d'}, seguranca:{n:'Segurança',c:'#8fb3ff'},
  reporter:{n:'Repórter',c:'#ff7070'}, socrates:{n:'Sócrates',c:'#e8c46a'}, platao:{n:'Platão',c:'#7fb2ff'}, aristoteles:{n:'Aristóteles',c:'#c06c6c'},
  diogenes:{n:'Diógenes',c:'#a8a07a'}, lobo:{n:'Inspetor Lobo',c:'#e0b84a'}, narr:{n:'',c:'#fff'}, sys:{n:'',c:'#fff'}
};
const G={flags:{},skip:false};
/* ----- vozes (síntese de fala do navegador, pt-BR) ----- */
const Voice={on:false,
  sex:{dart:'m',kwai:'m',black:'m',lzin:'m',smoka:'m',euros:'m',arthur:'m',tonho:'m',raimundo:'m',cicero:'m',ze:'m',seguranca:'m',socrates:'m',platao:'m',aristoteles:'m',diogenes:'m',
       navirx:'m',suri:'f',gieny:'f',juh:'f',moninha:'f',marie:'f',dreah:'f',socorro:'f',vozefa:'f',lucia:'f',reporter:'f'},
  pitch:{dart:1.15,kwai:.85,black:.6,lzin:.95,smoka:.7,euros:1.6,arthur:1.9,tonho:1.05,raimundo:.6,cicero:.9,ze:.55,seguranca:.75,socrates:.7,platao:.8,aristoteles:.85,diogenes:.6,
       navirx:1.25,suri:1.1,gieny:1.3,juh:1.4,moninha:1.6,marie:1.35,dreah:1.15,socorro:1.05,vozefa:.95,lucia:1.1,reporter:1.2},
  pick(sex){ try{ const vs=speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang)); if(!vs.length) return null;
    const fem=/(fem|female|francisca|luciana|maria|vit[oó]ria|helo|raquel|joana|fernanda|leila|catarina|ines|in[eê]s|thalita|brenda|yara)/i, mal=/(male|masc|antonio|ant[oô]nio|daniel|felipe|ricardo|duarte|julio|j[uú]lio|fabio|f[aá]bio|donato|humberto|nicolau|valerio)/i;
    const want=vs.filter(v=>(sex==='f'?fem:mal).test(v.name)); const br=x=>x.filter(v=>/BR/i.test(v.lang)); return (br(want)[0]||want[0]||br(vs)[0]||vs[0]); }catch(e){ return null; } },
  say(who,text){ if(!this.on||!('speechSynthesis' in window)) return; try{ const sx=this.sex[who]; if(!sx) return; const t=text.replace(/\(.*?\)/g,'').replace(/[*_]/g,'').trim(); if(!t||/^[.…]+$/.test(t)) return;
    speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(t); u.lang='pt-BR'; const v=this.pick(sx); if(v) u.voice=v; let p=this.pitch[who]||1; if(v&&sx==='m'&&!/(male|masc|antonio|daniel|felipe|ricardo|duarte|julio|fabio|donato|humberto|nicolau|valerio)/i.test(v.name)) p*=.65; if(v&&sx==='f'&&/(male|antonio|daniel|felipe|ricardo|duarte|julio|fabio|donato|humberto)/i.test(v.name)) p*=1.5; u.pitch=Math.max(.1,Math.min(2,p)); u.rate=1.08; u.volume=SFX.muted?0:.9; speechSynthesis.speak(u); }catch(e){} },
  stop(){ try{ speechSynthesis.cancel(); }catch(e){} }
};
try{ speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices(); }catch(e){}

/* ----- avançar com clique / espaço ----- */
let adv=null;
function onAdv(){ if(adv){ const f=adv; adv=null; f(); } }
document.addEventListener('pointerdown',e=>{ SFX.resume(); if(e.target.closest('.noadv')) return; onAdv(); });
document.addEventListener('keydown',e=>{ if(e.code==='Space'||e.code==='Enter'){ if(document.activeElement&&document.activeElement.tagName==='BUTTON') return; e.preventDefault(); onAdv(); } });
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function waitClick(timeout){ return new Promise(r=>{ let t; adv=()=>{clearTimeout(t);r();}; if(timeout) t=setTimeout(()=>{ if(adv){adv=null;} r(); },timeout); }); }
function typeText(el,text,ms=24){ window.__typing=1; return new Promise(res=>{ let i=0; el.textContent=''; const iv=setInterval(()=>{ i++; el.textContent=text.slice(0,i); if(i%3===0) SFX.tick(); if(i>=text.length){ clearInterval(iv); adv=null; window.__typing=0; res(); } },ms); adv=()=>{ clearInterval(iv); el.textContent=text; window.__typing=0; res(); }; }); }

/* ----- escala do palco ----- */
function fit(){ const s=Math.min(innerWidth/1280,innerHeight/720); $('#stage').style.transform=`scale(${s})`; }
addEventListener('resize',fit); fit();

/* ----- camadas ----- */
function show(id,on=true){ $(id).classList.toggle('hidden',!on); }
function bg(key){ const im=$('#bgImg'); if(!key){ im.classList.remove('on'); return; } im.classList.remove('on'); im.onload=()=>im.classList.add('on'); im.src=A(key); }
async function narr(lines,opt={}){ show('#narr'); const el=$('#narrText'); el.className=opt.big?'big':''; for(const l of [].concat(lines)){ await typeText(el,l,opt.ms||34); await waitClick(); } if(!opt.keep) show('#narr',false); }
async function scene(key,cap){ show('#wall'); const im=$('#wallImg'); im.style.animation='none'; im.offsetWidth; im.style.animation=''; im.src=A(key); $('#wallCap').textContent=''; if(cap){ for(const c of [].concat(cap)){ await typeText($('#wallCap'),c,26); await waitClick(); } } else await waitClick(); }
function hideScene(){ show('#wall',false); }
async function title(n,name){ show('#narr'); const el=$('#narrText'); el.className='big'; el.innerHTML=''; SFX.title(); el.innerHTML=`<span class="red">${n}</span>\n${name}`; $('#hudChap').textContent=(n+' · '+name).toUpperCase(); $('#hudChap').style.display='inline-block'; await waitClick(4000); show('#narr',false); }
function flash(red=false,ms=120){ const f=$('#flash'); f.className=red?'red':''; f.style.transition='none'; f.style.opacity=.9; requestAnimationFrame(()=>{ f.style.transition=`opacity ${ms*4}ms`; f.style.opacity=0; }); }
function shake(ms){ $('#stage').classList.add('shake'); setTimeout(()=>$('#stage').classList.remove('shake'),ms); }
function cap(t,ms){ const c=$('#sfxCap'); c.textContent=t; show('#sfxCap'); if(ms) setTimeout(()=>show('#sfxCap',false),ms); }

/* ----- diálogo ----- */
async function say(who,expr,text,opt={}){
  const d=$('#dlg'); show('#dlg'); const c=CH[who]||{n:who,c:'#fff'};
  $('#dlgName').textContent=opt.name||c.n; $('#dlgName').style.color=c.c;
  const k=pic(who,expr); const pf=d.querySelector('.pf'); pf.style.display=k?'block':'none'; if(k) $('#dlgPic').src=A(k);
  if(Call.open&&Call.has(who)){ Call.set(who,expr); Call.speak(who,true); }
  Voice.say(who,text);
  await typeText($('#dlgText'),text,opt.ms||24);
  await waitClick(opt.auto); Voice.stop();
  if(Call.open&&Call.has(who)) Call.speak(who,false);
  if(!opt.keep) show('#dlg',false);
}
function hideDlg(){ show('#dlg',false); }
function choose(opts,q,o={}){ const G_=o.good; const o_good=i=>G_!==undefined&&(Array.isArray(G_)?G_.includes(i):G_===i); return new Promise(r=>{ const box=$('#choices'); box.className=opts.length>8?'noadv many lots':opts.length>5?'noadv many':(o.right?'noadv right':'noadv'); box.innerHTML=(q?`<div class="q">${q}</div>`:''); opts.forEach((o,i)=>{ const b=document.createElement('button'); b.className='cbtn'+(o.card?' card':''); b.textContent=(typeof o==='string'?o:o.t); if(window.__AUTO&&o_good(i)) b.dataset.good=1; b.onclick=e=>{ e.stopPropagation(); SFX.click(); show('#choices',false); r(i); }; box.appendChild(b); }); show('#choices'); box.querySelector('button').focus(); }); }

/* ----- Discord: chamada ----- */
const Call={open:false,m:{},
  start(o){ show('#discord'); show('#callView'); show('#chatView',false); this.open=true; this.m={};
    $('#srvName').textContent=o.server||'Omigols'; $('#voiceName').textContent=o.channel||'call-da-madruga'; $('#topTitle').textContent=o.channel||'call-da-madruga'; $('#topIco').src=A('ic_voz');
    $('#chVoice').classList.add('active'); $('#chGeral').classList.remove('active');
    $('#grid').innerHTML=''; $('#vusers').innerHTML=''; this.big=o.big||null; this.pad=o.pad; (o.members||[]).forEach(m=>this.add(m,true)); this.layout(); Members.render(o.online||Object.keys(this.m)); },
  has(id){ return !!this.m[id]; },
  add(m,silent){ if(typeof m==='string') m={id:m}; const c=CH[m.id]; const t=document.createElement('div'); t.className='tile'+(this.big===m.id?' big':''); t.dataset.id=m.id;
    const ex=m.expr||'neutro'; const k=pic(m.id,ex);
    t.innerHTML=`<img class="cb" src="${A(m.cam||c.cam)}" alt=""><img class="who" src="${k?A(k):''}" alt=""><div class="off"><div class="ring"><img src="${A(pic(m.id,'neutro'))}" alt=""></div></div><span class="nm"><img src="${A('ic_mic')}" alt="">${m.name||c.n}</span>`;
    if(m.off) t.classList.add('camoff');
    $('#grid').appendChild(t); this.m[m.id]=t;
    const li=document.createElement('li'); li.dataset.id=m.id; li.innerHTML=`<span class="av"><img src="${A(pic(m.id,'neutro'))}" alt=""></span>${m.name||c.n}`; $('#vusers').appendChild(li);
    if(!silent){ SFX.join(); this.layout(); } },
  layout(){ const n=Object.keys(this.m).length; const cells=n+(this.big&&this.m[this.big]?3:0); const W=700, H=this.pad===0?580:430; let best=[1,100];
    for(let c=1;c<=6;c++){ if(this.big&&c<2&&n>1) continue; const r=Math.ceil(cells/c); const w=Math.min((W-(c-1)*8)/c,((H-(r-1)*8)/r)*1.6); if(w>best[1]) best=[c,w]; }
    const g=$('#grid'); g.style.gridTemplateColumns=`repeat(${best[0]},${Math.floor(best[1])}px)`; g.style.paddingBottom=(this.pad===0?12:150)+'px'; },
  set(id,expr){ const t=this.m[id]; if(!t) return; const k=pic(id,expr); if(k){ t.querySelector('.who').src=A(k); if(this.zt&&this.zt.dataset.id===id) this.zt.querySelector('.who').src=A(k); } },
  speak(id,on){ const t=this.m[id]; if(!t) return; t.classList.toggle('sp',on); const li=$(`#vusers li[data-id="${id}"]`); if(li) li.classList.toggle('sp',on); },
  zoom(id){ this.unzoom(); const t=this.m[id]; if(!t) return; const z=t.cloneNode(true); z.classList.remove('big','gone'); z.classList.add('zoomed','sp'); z.querySelectorAll('.bub').forEach(b=>b.remove()); $('#callView').appendChild(z); this.zt=z; },
  unzoom(){ if(this.zt){ const z=this.zt; this.zt=null; z.classList.add('zout'); setTimeout(()=>z.remove(),250); } },
  camOff(id,on=true){ const t=this.m[id]; if(t) t.classList.toggle('camoff',on); },
  chaos(id,on){ const t=this.m[id]; if(t) t.classList.toggle('chaos',on); },
  camBg(id,key){ const t=this.m[id]; if(t) t.querySelector('.cb').src=A(key); },
  bubble(id,txt,ms=1600){ const t=this.m[id]; if(!t) return; const b=document.createElement('div'); b.className='bub'; b.textContent=txt; t.appendChild(b); setTimeout(()=>b.remove(),ms); },
  async leave(id){ const t=this.m[id]; if(!t) return; SFX.leave(); t.classList.add('gone'); const li=$(`#vusers li[data-id="${id}"]`); if(li) li.style.opacity=0; await wait(1000); t.remove(); if(li) li.remove(); delete this.m[id]; this.layout(); },
  end(){ this.unzoom(); this.open=false; show('#discord',false); }
};
const Members={ list:['dart','kwai','navirx','black','suri','lzin','gieny','juh','dreah','smoka','euros'], off:new Set(),
  render(online){ const on=new Set(online); const el=$('#members'); el.innerHTML=`<h4>ONLINE — ${this.list.filter(x=>on.has(x)&&!this.off.has(x)).length}</h4>`+this.list.map(id=>`<div class="mem ${on.has(id)&&!this.off.has(id)?'':'off'}" data-id="${id}"><span class="av"><img src="${A(pic(id,'neutro'))}" alt=""></span>${CH[id].n}</div>`).join(''); }
};

/* ----- Discord: chat ----- */
const Chat={
  open(name,secret){ show('#discord'); show('#callView',false); show('#chatView'); Call.open=false; $('#topTitle').textContent=name; $('#topIco').src=A('ic_hash'); $('#msgs').innerHTML=''; const cv=$('#chVoice'), cg=$('#chGeral'); if(cv) cv.classList.remove('active'); if(cg) cg.classList.toggle('active',!secret); $('.inp').textContent='Conversar em #'+name; },
  clock(){ return 'hoje às 23:'+String(44+Math.floor(Math.random()*3)).padStart(2,'0'); },
  esc(s){ return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
  async typing(id,ms){ $('#typing').textContent=CH[id].n+' está digitando...'; SFX.typing(Math.round(ms/150)); await wait(ms); $('#typing').textContent=''; },
  async msg(id,text,o={}){ const c=CH[id]; const d=document.createElement('div'); d.className='msg'+(o.mention?' mention':'');
    let body=this.esc(text).replace(/@(Navirx|Suri|Kwai|Black|Lzin|everyone)/g,'<span class="mt">@$1</span>');
    d.innerHTML=`<div class="av"><img src="${A(pic(id,'neutro'))}" alt=""></div><div><div class="who" style="color:${c.c}">${c.n}<time>${o.time||this.clock()}</time></div><div class="bd"></div></div>`;
    $('#msgs').appendChild(d); SFX.msg(); const bd=d.querySelector('.bd');
    if(o.type){ await new Promise(r=>{ let i=0; const plain=text; const iv=setInterval(()=>{ i+=3; bd.textContent=plain.slice(0,i); $('#msgs').scrollTop=1e9; if(i>=plain.length){ clearInterval(iv); bd.innerHTML=body; adv=null; r(); } },30); adv=()=>{ clearInterval(iv); bd.innerHTML=body; r(); }; }); }
    else bd.innerHTML=body;
    $('#msgs').scrollTop=1e9; },
  sys(html,bad){ const d=document.createElement('div'); d.className='sys'+(bad?' bad':''); d.innerHTML=html; $('#msgs').appendChild(d); $('#msgs').scrollTop=1e9; }
};

/* ----- conquistas ----- */
const ACH=[
 ['final1','Parabéns','Consiga o final verdadeiro.','finais','w19'],['final2','Volta pra Casa','Consiga o final Volta pra Casa.','finais','w04'],
 ['final3','A Cidade dos que Não Morreram','Deixe o Dart ficar na Grécia.','finais','w08'],['final4','Caso Errado','Faça o Tonho pagar por uma mentira que não é dele.','finais','w13'],
 ['fuga','Corre, Baixinho','Termine a fuga.','historia','w02'],['rapadura','Rei da Rapadura','Pegue 10 itens na fuga.','segredos','w02'],
 ['tonho','Confissão de Pastel','Faça o Tonho confessar.','historia','w12'],['detetive','C.S.I. Riacho do Bode','Acerte as 3 perguntas do caso.','historia','w13'],
 ['quarto','Mexendo nas Coisas dos Outros','Examine tudo no quarto do Dart.','segredos','cam_dart'],['armadilha','Não Era Pra Abrir','Abra o canal #nao-abrir.','segredos','bg_hack'],
 ['rascunho','Ctrl+Z','Recupere o rascunho apagado.','historia','bg_hack'],['dm','Mensagem na Garrafa','Mande mensagem direta pro Dart.','historia','w15'],
 ['expos','Print Vazado','Poste toda a verdade no #geral.','segredos','w16'],['tv','Olha a Mãe na TV','Pare pra olhar a TV no aeroporto.','historia','w05'],
 ['duelo','Munição Verbal','Ganhe o duelo de implicância da Moninha.','segredos','bg_jogo'],['verdade','Sem Mentira em Lisboa','Conte a verdade pra Moninha.','historia','w21'],
 ['galao','Tinha Outro em Casa','Tire o galão do Arthur.','segredos','w22'],['clareza','Aprovado na Ágora','Termine o debate com clareza máxima.','historia','w09'],
 ['mae','Volta Pra Casa, Filho','Seja honesto em toda a ligação com a mãe.','historia','bg_casa_socorro'],['pizza','Pizza de Acarajé','Termine o jogo. A pizza existe.','segredos','it_pizza']
];
const Ach={ get(){ try{ return JSON.parse(localStorage.getItem('dart_ach')||'{}'); }catch(e){ return {}; } },
  give(id){ const a=this.get(); if(a[id]) return; a[id]=Date.now(); try{ localStorage.setItem('dart_ach',JSON.stringify(a)); }catch(e){} const d=ACH.find(x=>x[0]===id); if(d){ cap('CONQUISTA: '+d[1].toUpperCase(),2200); SFX.ok(); } } };
const TEST=(()=>{ try{ return localStorage.getItem('dart_test')==='1'; }catch(e){ return false; } })(); // modo teste ligado por padrão (tudo liberado)

/* ----- salvar ----- */
const Save={ get(){ try{ return JSON.parse(localStorage.getItem('dart_save')||'{"max":0}'); }catch(e){ return {max:0}; } }, unlock(n){ try{ const s=this.get(); if(n>s.max){ s.max=n; localStorage.setItem('dart_save',JSON.stringify(s)); } }catch(e){} } };

/* ----- pré-carregamento ----- */
function preload(keys){ return new Promise(r=>{ let n=0; const tot=keys.length; if(!tot) r(); keys.forEach(k=>{ const i=new Image(); i.onload=i.onerror=()=>{ n++; $('#ldPct').textContent=Math.round(n/tot*100)+'%'; if(n===tot) r(); }; i.src=A(k); }); }); }
