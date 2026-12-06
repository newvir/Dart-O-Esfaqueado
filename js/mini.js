/* Minigames: corrida, investigação, quadro de pistas, hack, aeroporto, partida em Lisboa, debate */
const MINI={
  root(){ const m=$('#mini'); m.innerHTML=''; show('#mini'); return m; },
  close(){ const m=$('#mini'); m.innerHTML=''; show('#mini',false); },
  img(k){ const i=new Image(); i.src=A(k); return i; },

  /* ---------- 1. corrida ---------- */
  runner(){ return new Promise(done=>{
    const m=this.root(); m.innerHTML=`<canvas width="1280" height="720"></canvas><div class="mhud" id="rh"></div><div class="mtip">ESPAÇO / ↑ / toque: pular · ↓ / deslizar: abaixar</div><div class="mbtns noadv"><button id="bJ">PULAR</button><button id="bS">ABAIXAR</button></div><div class="sub hidden" id="rsub"></div>`;
    const cv=m.querySelector('canvas'),x=cv.getContext('2d'); x.imageSmoothingEnabled=false;
    const I={}; ['run_ceu','run_serras','run_casas','run_chao','dart_correndo','dart_pulando','dart_deslizando','dart_caindo','moto','ob_bode','ob_carroca','ob_buraco','ob_varal','ob_cerca','ob_galinhas','ob_tijolos','ob_rapadura','ob_cuscuz'].forEach(k=>I[k]=this.img(k));
    const GY=615, DUR=50; let pops=[],parts=[],t=0,last=0,dist=0,spd=430,vy=0,y=GY,slide=0,hurt=0,lives=3,score=0,obs=[],next=1.2,run=true,subs=[[15,'ZÉ: Dart, vai mais devagar, rapaz! Meu chinelo tá saindo!'],[32,'TONHO: AGIOTA... MANDOU LEMBRANÇA! (tá certo assim, Dart?)']];
    const TYPES=[{k:'ob_bode',h:115,low:1},{k:'ob_carroca',h:135,low:1},{k:'ob_cerca',h:105,low:1},{k:'ob_galinhas',h:75,low:1},{k:'ob_varal',h:240,high:1}];
    const jump=()=>{ if(y>=GY&&hurt<=0){ vy=-1120; SFX.jump(); slide=0; } };
    const duck=()=>{ if(hurt<=0){ slide=.75; if(y<GY) vy=900; } };
    const key=e=>{ if(['Space','ArrowUp','KeyW'].includes(e.code)){ e.preventDefault(); e.stopPropagation(); jump(); } if(['ArrowDown','KeyS'].includes(e.code)){ e.preventDefault(); duck(); } };
    addEventListener('keydown',key,true);
    let ty=null; cv.addEventListener('pointerdown',e=>{ ty=e.clientY; }); cv.addEventListener('pointerup',e=>{ if(ty!==null&&e.clientY-ty>40) duck(); else jump(); ty=null; });
    m.querySelector('#bJ').onclick=e=>{e.stopPropagation();jump();}; m.querySelector('#bS').onclick=e=>{e.stopPropagation();duck();};
    const W=(im,h)=>im.width?im.width*h/im.height:h;
    function layer(im,yb,h,par){ if(!im.width) return; const w=W(im,h); let o=-((dist*par)%w); for(;o<1280;o+=w-1) x.drawImage(im,o,yb-h,w,h); }
    function frame(ts){ if(!run) return; const dt=Math.min(.05,(ts-(last||ts))/1000); last=ts; t+=dt;
      spd=430+t*5; dist+=spd*dt; vy+=2600*dt; y=Math.min(GY,y+vy*dt); if(y>=GY) vy=0; if(slide>0) slide-=dt; if(hurt>0) hurt=Math.max(0,hurt-dt);
      next-=dt; if(next<=0&&t<DUR-2){ const T=TYPES[Math.floor(Math.random()*TYPES.length)]; obs.push({...T,x:1340}); if(Math.random()<.5) obs.push({k:Math.random()<.5?'ob_rapadura':'ob_cuscuz',x:1340+160+Math.random()*120,c:1,yy:GY-(Math.random()<.5?60:220),h:60}); next=Math.max(.75,1.6-t*.016)+Math.random()*.6; }
      // desenho
      x.fillStyle='#0b1022'; x.fillRect(0,0,1280,720);
      if(I.run_ceu.width) x.drawImage(I.run_ceu,0,0,1280,720);
      layer(I.run_serras,470,240,.15); layer(I.run_casas,GY-10,300,.45); layer(I.run_chao,720,140,1);
      const px=330, sl=slide>0&&y>=GY;
      // obstáculos
      for(const o of obs){ o.x-=spd*dt; const im=I[o.k]; const h=o.h, w=W(im,h);
        if(o.c){ if(o.got) continue; const bobc=Math.sin(t*6+o.x*.01)*6; x.drawImage(im,o.x,o.yy-h+bobc,w,h); if(Math.abs(o.x+w/2-px)<60&&Math.abs((o.yy-h/2)-(y-80))<110){ o.got=1; score++; SFX.coin(); pops.push({x:o.x+w/2,y:o.yy-h/2,t:0,txt:o.k==='ob_rapadura'?'+1 RAPADURA':'+1 CUSCUZ'}); for(let q=0;q<14;q++) parts.push({x:o.x+w/2,y:o.yy-h/2,vx:(Math.random()-.5)*420,vy:-Math.random()*420,t:0,c:Math.random()<.5?'#ffd84a':'#fff3b0'}); } continue; }
        const oy=GY-h+8; if(!(o.got)) x.drawImage(im,o.x,oy,w,h);
        const inX=o.x+w*.2<px+30&&o.x+w*.8>px-30; if(inX&&hurt<=0&&!o.hit){ let hit=false; if(o.high) hit=!sl; else if(o.hole) hit=y>=GY-5; else hit=y>GY-h+25; if(hit){ o.hit=1; lives--; hurt=.9; SFX.hit(); if(o.k==='ob_bode') SFX.fx('sfx_bode',0,.7); shake(250); } } }
      obs=obs.filter(o=>o.x>-400);
      if(window.__AUTO){ for(const o of obs){ if(o.c||o.hit) continue; const w=W(I[o.k],o.h); const dx=o.x+w*.2-(px+30); if(o.high){ if(dx>0&&dx<spd*.22) duck(); } else if(dx>0&&dx<spd*.2) jump(); } }
      // jogador
      const sk=hurt>0?'dart_caindo':y<GY?'dart_pulando':sl?'dart_deslizando':'dart_correndo'; const im=I[sk]; const ph=sl?120:180; const bob=(sk==='dart_correndo')?Math.abs(Math.sin(t*14))*8:0;
      if(!(hurt>0&&Math.floor(t*12)%2)) x.drawImage(im,px-W(im,ph)/2,y-ph-bob+8,W(im,ph),ph);
      // efeitos de coleta
      for(const q of parts){ q.t+=dt; q.vy+=900*dt; q.x+=q.vx*dt-spd*dt*.3; q.y+=q.vy*dt; x.globalAlpha=Math.max(0,1-q.t/.7); x.fillStyle=q.c; x.fillRect(q.x,q.y,6,6); }
      parts=parts.filter(q=>q.t<.7); x.globalAlpha=1;
      for(const q of pops){ q.t+=dt; x.globalAlpha=Math.max(0,1-q.t/1); x.font='16px "Press Start 2P", monospace'; x.fillStyle='#000'; x.fillText(q.txt,q.x-70+3,q.y-q.t*90+3); x.fillStyle='#ffd84a'; x.fillText(q.txt,q.x-70,q.y-q.t*90); }
      pops=pops.filter(q=>q.t<1); x.globalAlpha=1;
      // moto
      const mx=-60+(3-lives)*70+Math.sin(t*3)*10; if(I.moto.width) x.drawImage(I.moto,mx,GY-150,W(I.moto,160),160);
      // hud
      $('#rh').innerHTML=`VIDAS ${'♥'.repeat(Math.max(0,lives))}<br>RAPADURA ${score}<br>FUGA ${Math.min(100,Math.round(t/DUR*100))}%`;
      for(const s of subs){ if(!s.done&&t>=s[0]){ s.done=1; const el=$('#rsub'); el.textContent=s[1]; show('#rsub'); setTimeout(()=>show('#rsub',false),3500); } }
      if(lives<=0){ end(false); return; } if(t>=DUR){ end(true); return; }
      requestAnimationFrame(frame); }
    function end(win){ run=false; removeEventListener('keydown',key,true); done({win,score}); }
    requestAnimationFrame(frame);
  }); },

  /* ---------- 2. investigação ---------- */
  Inv:{clues:[],ids:new Set(),hours:9,
    reset(h=9){ this.clues=[]; this.ids=new Set(); this.hours=h; },
    has(id){ return this.ids.has(id); },
    add(id,t){ if(t===undefined){ t=id; } if(this.ids.has(id)) return; this.ids.add(id); this.clues.push({id,t}); SFX.ok(); MINI.note(); cap('PISTA NOVA NO CADERNO',1400); }},
  note(){ const n=$('#note'); if(!n) return; n.innerHTML=`<h5>CADERNO DO LZIN · ${this.Inv.clues.length} pistas</h5><ul>${this.Inv.clues.map(c=>`<li>${c.t}</li>`).join('')||'<li>nada ainda</li>'}</ul>`; },
  clock(){ const h=23-this.Inv.hours; return `${String(Math.max(14,h)).padStart(2,'0')}:00`; },
  async investigate(locs,opt={}){
    const visits={};
    while(true){
      const m=this.root(); const left=this.Inv.hours;
      m.innerHTML=`<div class="mtitle">RIACHO DO BODE · ${this.clock()} · o dia acaba às 23h · restam ${left}h</div><div class="map">${locs.filter(l=>!l.cond||l.cond()).map(l=>`<button class="loc noadv ${visits[l.id]?'done':''}" data-id="${l.id}"><img src="${A(l.bg)}" alt=""><span>${l.name} · ${l.cost||1}h${visits[l.id]?' · visitado':''}</span></button>`).join('')}<button class="loc noadv" data-id="fim" style="background:#1d2b55"><span style="position:static;background:none;font-size:12px;line-height:1.8;padding:12px">ENCERRAR O DIA<br>E FECHAR O CASO</span></button></div><div class="note noadv" id="note"></div>`;
      this.note();
      if(left<=0){ await say('lzin','pensativo','Já são onze da noite. Não dá pra visitar mais ninguém hoje. Hora de pensar.'); break; }
      const id=await new Promise(r=>m.querySelectorAll('.loc').forEach(b=>b.onclick=e=>{ e.stopPropagation(); SFX.click(); r(b.dataset.id); }));
      if(id==='fim'){ const k=await choose(['Sim, já sei o bastante','Não, quero investigar mais'],`Fechar o caso agora? Ainda restam ${left}h.`); if(k===0) break; else continue; }
      const L=locs.find(l=>l.id===id); this.Inv.hours-=L.cost||1; visits[id]=(visits[id]||0)+1;
      m.innerHTML=`<div class="npcview"><img class="bgi" src="${A(L.bg)}" alt=""><img class="npc" id="npcImg" src="" alt=""></div><div class="note noadv" id="note"></div><div class="mtitle">${L.name} · ${this.clock()}</div>`; this.note();
      await L.talk((who,expr)=>{ const im=$('#npcImg'); if(!who){ im.style.display='none'; return; } const k=pic(who,expr); if(k){ im.src=A(k); im.style.display='block'; } else im.style.display='none'; },visits[id]);
    }
    this.close();
  },
  /* quarto: clicar em objetos */
  inspect(bgk,spots,title){ return new Promise(done=>{
    const m=this.root(); const seen=new Set();
    m.innerHTML=`<div class="npcview"><img class="bgi" src="${A(bgk)}" alt="" style="filter:brightness(.8)"></div><div class="mtitle">${title}</div><div class="note noadv" id="note" style="top:auto;bottom:20px"></div><button class="pbtn noadv" id="insOut" style="position:absolute;left:40px;bottom:30px;z-index:7">SAIR DO QUARTO</button>`;
    this.note();
    spots.forEach((s,i)=>{ const b=document.createElement('button'); b.className='hot noadv'; b.style.cssText=`left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px`; b.innerHTML=`<span>${s.name}</span>`; b.onclick=async e=>{ e.stopPropagation(); if(m.dataset.busy) return; m.dataset.busy=1; SFX.click(); await s.fn(); seen.add(i); b.classList.add('seen'); delete m.dataset.busy; }; m.appendChild(b); });
    m.querySelector('#insOut').onclick=e=>{ e.stopPropagation(); if(m.dataset.busy) return; done(seen.size); };
  }); },

  /* ---------- 3. quadro de pistas ---------- */
  board(cards,slots){ return new Promise(done=>{
    const m=this.root(); let sel=null, ok=0, errs=0;
    m.innerHTML=`<div class="board"></div><div class="mtitle" style="z-index:2">QUADRO DA JUH · clique numa pista e depois na conclusão certa (ou descarte)</div><div class="board"><div class="cards">${cards.map((c,i)=>`<button class="pcard noadv" data-i="${i}" ${window.__AUTO?`data-s="${c.s}"`:""}>${c.t}</button>`).join('')}</div><div class="slots">${slots.map((s,i)=>`<button class="slot noadv" data-i="${i}"><b>${s}</b><span></span></button>`).join('')}</div></div>`;
    m.querySelectorAll('.pcard').forEach(b=>b.onclick=e=>{ e.stopPropagation(); if(b.classList.contains('used')) return; m.querySelectorAll('.pcard').forEach(x=>x.classList.remove('sel')); b.classList.add('sel'); sel=+b.dataset.i; SFX.click(); });
    m.querySelectorAll('.slot').forEach(s=>s.onclick=e=>{ e.stopPropagation(); if(sel===null) return; const c=cards[sel]; if(c.s===+s.dataset.i){ SFX.ok(); const sp=s.querySelector('span'); sp.textContent+=(sp.textContent?' · ':'')+c.t; s.classList.add('ok'); const b=m.querySelector(`.pcard[data-i="${sel}"]`); b.classList.add('used'); b.classList.remove('sel'); sel=null; ok++; if(ok===cards.length) setTimeout(()=>{ this.close(); done(errs); },900); } else { errs++; SFX.bad(); shake(200); cap('A JUH NÃO CONCORDA',900); } });
  }); },

  /* hack: perfil público (OSINT) */
  feed(posts){ return new Promise(done=>{
    const m=this.root(); const seen=new Set();
    m.innerHTML=`<img src="${A('bg_hack')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35" alt=""><div class="mtitle">PERFIL PÚBLICO DO DART · clique nos posts pra procurar pistas da senha</div><div class="feed">${posts.map((p,i)=>`<button class="post noadv" data-i="${i}"><b>@dart.ce</b><time>${p.d}</time><p>${p.t}</p></button>`).join('')}</div><button class="pbtn noadv" id="fdOut" style="position:absolute;left:40px;bottom:30px">TENTAR A SENHA</button><div class="note noadv" id="note" style="top:90px"></div>`;
    this.note();
    m.querySelectorAll('.post').forEach(b=>b.onclick=async e=>{ e.stopPropagation(); if(m.dataset.busy) return; m.dataset.busy=1; const p=posts[+b.dataset.i]; b.classList.add('seen'); SFX.click(); if(p.fn) await p.fn(); delete m.dataset.busy; });
    m.querySelector('#fdOut').onclick=e=>{ e.stopPropagation(); if(m.dataset.busy) return; done(); };
  }); },
  hackPass(answer,hints,maxTry=5){ return new Promise(done=>{
    const m=this.root(); let tries=0;
    m.innerHTML=`<img src="${A('bg_hack')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5" alt=""><div class="term noadv"><div>kwai@notebook:~$ ./entrar_servidor --alvo "OPERAÇÃO CICUTA"</div><div>&gt; servidor privado do Dart · membros: Dart, Tonho · protegido por senha · ${maxTry} tentativas antes de bloquear</div><br><div id="hl"></div><br><form id="hf">senha: <input id="hi" autocomplete="off" spellcheck="false"></form><div id="hm"></div></div>`;
    m.querySelector('#hl').innerHTML=hints.map((h,i)=>i===0?`<b style="color:#fff">${h}</b>`:'# '+h).join('<br>');
    const inp=m.querySelector('#hi'); setTimeout(()=>inp.focus(),100);
    inp.addEventListener('keydown',e=>{ e.stopPropagation(); SFX.tick(); });
    m.querySelector('#hf').onsubmit=e=>{ e.preventDefault(); const v=inp.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\s_-]/g,''); if(v===answer||v==='operacao'+answer){ SFX.ok(); m.querySelector('#hm').innerHTML='&gt; ACESSO LIBERADO'; setTimeout(()=>done({ok:true,tries}),900); } else { tries++; SFX.bad(); if(tries>=maxTry){ m.querySelector('#hm').innerHTML='<span class="err">&gt; CONTA BLOQUEADA POR 24H</span>'; setTimeout(()=>done({ok:false,tries}),1500); return; } m.querySelector('#hm').innerHTML=`<span class="err">&gt; senha incorreta (${tries}/${maxTry})</span>${tries>=3?'<br># Kwai: a senha junta uma palavra do nome do servidor com um número que o Dart gosta':''}`; inp.value=''; } };
  }); },
  order(frags,title){ return new Promise(done=>{
    const m=this.root(); let nx=0, errs=0; const sh=frags.map((f,i)=>({f,i})).sort(()=>Math.random()-.5);
    m.innerHTML=`<img src="${A('bg_hack')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5" alt=""><div class="mtitle">${title}</div><div class="term noadv" style="inset:110px 80px 300px"><div id="ob">&gt; </div></div><div class="frags">${sh.map(o=>`<button class="frag noadv" data-i="${o.i}">${o.f}</button>`).join('')}</div>`;
    m.querySelectorAll('.frag').forEach(b=>b.onclick=e=>{ e.stopPropagation(); if(b.disabled) return; if(+b.dataset.i===nx){ SFX.coin(); b.disabled=true; b.classList.add('ok'); m.querySelector('#ob').textContent+=frags[nx]+' '; nx++; if(nx===frags.length){ SFX.ok(); setTimeout(()=>done(errs),1500); } } else { errs++; SFX.bad(); shake(150); if(MINI.traceAdd) MINI.traceAdd(6); } });
  }); },
  /* medidor de rastreio (fica por cima do Discord) */
  trace:0,
  traceShow(on){ let t=$('#traceBar'); if(on&&!t){ t=document.createElement('div'); t.id='traceBar'; t.className='noadv'; t.innerHTML='<b>RASTREIO DO DISCORD</b><i></i>'; $('#stage').appendChild(t); } if(!on&&t) t.remove(); this.traceAdd(0); },
  traceAdd(v){ this.trace=Math.min(100,this.trace+v); const i=document.querySelector('#traceBar i'); if(i){ i.style.width=this.trace+'%'; i.style.background=this.trace>70?'#f23f43':this.trace>40?'#f0b232':'#23a55a'; } if(v>0) SFX.bad(); return this.trace>=100; },

  /* ---------- 5. aeroporto (aponte e clique) ---------- */
  airport(screens){ return new Promise(done=>{
    let si=0, glue=100;
    const run=()=>{ const S=screens[si]; const m=this.root(); let at=0, moving=false, live=true, t0=performance.now(), gluing=false, paused=false;
      m.innerHTML=`<div class="aero"><img class="bgi" src="${A(S.bg)}" alt=""></div><div class="mtitle">${S.name} · ${si+1}/${screens.length}</div><div class="meter" title="cola do bigode"><i id="gl"></i></div><div class="mtip" style="bottom:auto;top:108px">Clique no próximo esconderijo quando a câmera não estiver olhando</div><button class="pbtn glue noadv" id="glueBtn">COLAR BIGODE</button>`;
      const A_=m.querySelector('.aero');
      S.spots.forEach((s,i)=>{ const d=document.createElement('div'); d.className='spot noadv'; d.style.left=s.x+'px'; d.dataset.i=i; if(s.c) d.innerHTML=`<img class="cover" src="${A(s.c)}" alt="">`; A_.appendChild(d); });
      const cams=(S.cams||[]).map(c=>{ const cm=document.createElement('img'); cm.className='cam'; cm.src=A('it_camera'); cm.style.left=c.x+'px'; const co=document.createElement('div'); co.className='cone'; co.innerHTML='<i></i>'; A_.appendChild(co); A_.appendChild(cm); return {...c,co}; });
      let guard=null; if(S.guard){ guard=document.createElement('img'); guard.src=A('seguranca_andando'); guard.style.cssText='position:absolute;bottom:18px;height:230px;transform:translateX(-50%);z-index:2'; A_.appendChild(guard); }
      const dart=document.createElement('img'); dart.className='dartA'; dart.src=A('dart_tosco_agachado'); dart.style.left=S.spots[0].x+'px'; A_.appendChild(dart);
      const mark=()=>m.querySelectorAll('.spot').forEach(d=>d.classList.toggle('next',+d.dataset.i===at+1&&!moving));
      mark();
      const caught=async(why)=>{ if(!live) return; live=false; SFX.fx('sfx_pego'); SFX.bad(); dart.src=A('dart_tosco_pego'); dart.style.height='230px'; dart.style.transition='none'; flash(true); await say('seguranca','desconfiado',why||'Ô baixinho, esse bigode tá torto. Vem cá.'); glue=Math.max(glue,60); run(); };
      m.querySelector('#glueBtn').onclick=async e=>{ e.stopPropagation(); if(moving||gluing) return; gluing=true; dart.src=A('dart_tosco_bigode'); SFX.click(); await wait(900); glue=100; gluing=false; dart.src=A('dart_tosco_agachado'); };
      A_.addEventListener('click',async e=>{ const sp=e.target.closest('.spot'); if(!sp||!live||moving||gluing||paused) return; e.stopPropagation(); const i=+sp.dataset.i; if(i!==at+1) return;
        moving=true; mark(); dart.src=A('dart_tosco_andando'); dart.style.height='190px'; const from=S.spots[at].x, to=S.spots[i].x, dur=Math.abs(to-from)/420; dart.style.transition=`left ${dur}s linear`; dart.style.left=to+'px';
        await wait(dur*1000); if(!live) return; moving=false; at=i; dart.src=A('dart_tosco_agachado'); mark();
        if(S.event&&S.event.at===i&&!S.event.done){ S.event.done=1; paused=true; await S.event.fn(); paused=false; }
        if(at===S.spots.length-1){ live=false; SFX.ok(); si++; if(si>=screens.length){ this.close(); done(); } else run(); } });
      const tick=()=>{ if(!live) return; const t=(performance.now()-t0)/1000;
        const dx=parseFloat(getComputedStyle(dart).left);
        for(const c of cams){ const ang=Math.sin(t*2*Math.PI/c.period+(c.phase||0)); const fx=c.x+ang*c.amp; c.co.style.left=c.x+'px'; c.co.firstChild.style.transform=`rotate(${-Math.atan2(fx-c.x,560)}rad)`; 
          if(moving&&Math.abs(dx-fx)<85){ caught('Ei! Câmera 3 pegou um baixinho de bigode correndo. Parado aí!'); return; } }
        if(guard){ const gx=S.guard.from+(Math.sin(t*2*Math.PI/S.guard.period)+1)/2*(S.guard.to-S.guard.from); guard.style.left=gx+'px'; if(moving&&Math.abs(dx-gx)<90){ caught(); return; } }
        if(!paused) glue-=(moving?7:1.2)/60; const gl=m.querySelector('#gl'); if(gl) gl.style.width=Math.max(0,glue)+'%';
        if(glue<=0){ caught('Moço... seu bigode caiu no chão.'); return; }
        requestAnimationFrame(tick); }; tick();
    };
    run();
  }); },

  /* ---------- 5b. aeroporto: batatinha frita 1, 2, 3 ---------- */
  sneak(screens){ return new Promise(done=>{
    let si=0;
    const run=()=>{ const S=screens[si]; const m=this.root(); let prog=0, holding=false, live=true, paused=false, last=performance.now(), evDone=false;
      const P=S.path; const seg=[]; let tot=0; for(let i=1;i<P.length;i++){ const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]); seg.push(d); tot+=d; }
      const at=t=>{ let d=t*tot; for(let i=0;i<seg.length;i++){ if(d<=seg[i]||i===seg.length-1){ const f=Math.min(1,d/seg[i]); const a=P[i],b=P[i+1]; return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]; } d-=seg[i]; } return P[P.length-1]; };
      m.innerHTML=`<div class="aero"><img class="bgi" src="${A(S.bg)}" alt=""></div><div class="mtitle">${S.name} · ${si+1}/${screens.length}</div><div class="mtip" style="bottom:auto;top:64px">Segure ESPAÇO ou o botão ANDAR. Solte quando alguém olhar pra você.</div><div class="prog"><i id="pg"></i></div><div class="mbtns noadv"><button id="walk" style="width:180px">SEGURE PRA ANDAR</button></div>`;
      const A_=m.querySelector('.aero');
      function rnd(r){ return r[0]+Math.random()*(r[1]-r[0]); }
      const W=S.watch.map(w=>{ const o={...w,state:'away',t:rnd(w.away)}; o.el=document.createElement('img');
        if(w.type==='guard'){ const h=260*w.s; o.guard=1; o.el.src=A(HAS.has('seguranca_costas')?'seguranca_costas':'seguranca_andando'); o.el.style.cssText=`position:absolute;left:${w.x}px;top:${w.y-h}px;height:${h}px;transform:translateX(-50%) ${HAS.has('seguranca_costas')?'':'scaleX(-1)'};z-index:2`; o.bub=document.createElement('div'); o.bub.className='wbub'; o.bub.style.left=w.x+'px'; o.bub.style.top=(w.y-h-60)+'px'; }
        else { o.el.src=A('it_camera'); o.el.style.cssText=`position:absolute;left:${w.x}px;top:${w.y}px;width:90px;transform:translateX(-50%) scaleX(-1);z-index:2`; o.bub=document.createElement('div'); o.bub.className='wbub'; o.bub.style.left=w.x+'px'; o.bub.style.top=(w.y+90)+'px'; }
        A_.appendChild(o.el); A_.appendChild(o.bub); return o; });
      const dart=document.createElement('img'); dart.style.cssText='position:absolute;transform:translateX(-50%);z-index:3'; dart.src=A(HAS.has('dart_tosco_parado')?'dart_tosco_parado':'dart_tosco_jornal'); A_.appendChild(dart);
      const place=(bob=0)=>{ const [x,y,sc]=at(prog); const h=230*sc; dart.style.left=x+'px'; dart.style.top=(y-h-bob)+'px'; dart.style.height=h+'px'; };
      place();
      const setHold=v=>{ if(!live||paused) v=false; holding=v; dart.src=A(v?'dart_tosco_andando':(HAS.has('dart_tosco_parado')?'dart_tosco_parado':'dart_tosco_jornal')); };
      const kd=e=>{ if(paused||!live) return; if(e.code==='Space'||e.code==='ArrowRight'){ e.preventDefault(); e.stopPropagation(); if(!holding) setHold(true); } };
      const ku=e=>{ if(paused||!live) return; if(e.code==='Space'||e.code==='ArrowRight'){ e.preventDefault(); e.stopPropagation(); setHold(false); } };
      addEventListener('keydown',kd,true); addEventListener('keyup',ku,true);
      const wb=m.querySelector('#walk'); wb.onpointerdown=e=>{ e.stopPropagation(); setHold(true); }; wb.onpointerup=wb.onpointerleave=()=>setHold(false);
      const cleanup=()=>{ removeEventListener('keydown',kd,true); removeEventListener('keyup',ku,true); };
      const caught=async()=>{ live=false; cleanup(); SFX.fx('sfx_pego'); SFX.bad(); dart.src=A('dart_tosco_pego'); flash(true);
        const lines=['Ô baixinho de bigode. Parado aí. Volta pro começo da fila.','Esse bigode é colado com cuspe? Volta lá, moço.','Andando de jornal aberto? Isso é suspeito até pra mim.','Moço, o senhor não é o rapaz do cartaz? ...Não? Volta lá pro início.'];
        await say('seguranca','desconfiado',lines[Math.floor(Math.random()*lines.length)]); run(); };
      const tick=now=>{ if(!live) return; const dt=Math.min(.05,(now-last)/1000); last=now;
        if(!paused){
          for(const w of W){ w.t-=dt; if(w.t<=0){ if(w.state==='away'){ w.state='warn'; w.t=.75; w.bub.textContent='?'; w.bub.className='wbub on'; SFX.tick(); } else if(w.state==='warn'){ w.state='look'; w.t=rnd(w.look); if(w.guard&&HAS.has('seguranca_frente')){ w.el.src=A('seguranca_frente'); w.el.style.transform='translateX(-50%)'; } else w.el.style.transform='translateX(-50%) scaleX(1)'; w.bub.textContent='!'; w.bub.className='wbub on red'; } else { w.state='away'; w.t=rnd(w.away); if(w.guard&&HAS.has('seguranca_costas')){ w.el.src=A('seguranca_costas'); w.el.style.transform='translateX(-50%)'; } else w.el.style.transform='translateX(-50%) scaleX(-1)'; w.bub.className='wbub'; } } }
          if(holding){ const sc=at(prog)[2]; prog=Math.min(1,prog+(150*sc*dt)/tot); place(Math.abs(Math.sin(now/90))*6*sc); if(W.some(w=>w.state==='look')){ caught(); return; } }
          const pg=m.querySelector('#pg'); if(pg) pg.style.width=(prog*100)+'%';
          if(S.event&&!evDone&&prog>.5){ evDone=true; paused=true; setHold(false); S.event.fn().then(()=>{ paused=false; for(const w of W){ w.state='away'; w.t=rnd(w.away); if(w.guard&&HAS.has('seguranca_costas')){ w.el.src=A('seguranca_costas'); w.el.style.transform='translateX(-50%)'; } else w.el.style.transform='translateX(-50%) scaleX(-1)'; w.bub.className='wbub'; } }); }
          if(prog>=1){ live=false; cleanup(); SFX.ok(); si++; if(si>=screens.length){ this.close(); done(); } else run(); return; }
        }
        requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    };
    run();
  }); },

  /* ---------- 6. partida em Lisboa ---------- */
  shooter(sec=25){ return new Promise(done=>{
    const m=this.root(); let p=0,mo=0,live=true;
    m.innerHTML=`<div class="shoot noadv"><img class="bgi" src="${A('bg_jogo')}" alt=""></div><div class="score" id="sc"></div><div class="mtip">Clique na Moninha antes que ela atire em você</div>`;
    const S=m.querySelector('.shoot'), upd=()=>m.querySelector('#sc').textContent=`DART ${p}  x  ${mo} MONINHA`; upd();
    const spawn=()=>{ if(!live) return; const t=document.createElement('img'); t.className='tgt'; t.src=A('av_moninha'); t.style.left=(140+Math.random()*1000)+'px'; t.style.top=(220+Math.random()*380)+'px'; S.appendChild(t);
      const life=900+Math.random()*500; let hit=false; t.onclick=e=>{ e.stopPropagation(); if(hit||!live) return; hit=true; p++; SFX.fx('sfx_tiro_jogo',0,.6); t.remove(); upd(); };
      setTimeout(()=>{ if(!hit&&t.isConnected){ t.remove(); mo++; SFX.hit(); flash(true,80); upd(); } },life); setTimeout(spawn,500+Math.random()*450); };
    spawn(); setTimeout(()=>{ live=false; mo=Math.max(mo,p+1); upd(); setTimeout(()=>{ this.close(); done({p,mo}); },1600); },sec*1000);
  }); },

  /* ---------- 7. debate ---------- */
  debateOpen(bgk){ const m=this.root(); m.innerHTML=`<div class="deb"><img class="bgi" src="${A(bgk)}" alt=""><img class="ph" id="phImg" alt=""></div><div class="clar"><i id="clar" style="width:10%"></i></div><div class="mhud" style="top:46px">CLAREZA</div>`; },
  ph(who,expr){ const k=pic(who,expr); const i=$('#phImg'); if(i&&k) i.src=A(k); },
  clar(v){ const c=$('#clar'); if(c) c.style.width=v+'%'; }
};
