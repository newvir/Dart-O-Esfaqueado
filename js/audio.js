/* Sons sintetizados (WebAudio): sem arquivos de áudio */
const SFX=(()=>{
  let ctx=null,master=null,muted=false,musicNode=null,musicTimer=null;
  function init(){ if(ctx) return; try{ ctx=new (window.AudioContext||window.webkitAudioContext)(); master=ctx.createGain(); master.gain.value=.7; master.connect(ctx.destination);}catch(e){} }
  function resume(){ init(); if(ctx&&ctx.state==='suspended') ctx.resume(); }
  const now=()=>ctx.currentTime;
  const HA=new Set(window.AUDIO||[]); const cache={};
  function file(k,t0=0,vol=.9){ if(window.__alog&&HA.has(k)) window.__alog(JSON.stringify({ev:'sfx',k,t0,vol})); if(!HA.has(k)||muted) return HA.has(k); const go=()=>{ try{ let a=cache[k]; if(!a||!a.paused){ a=new Audio('audio/'+k+'.mp3'); cache[k]=a; } a.volume=vol; a.currentTime=0; a.play().catch(()=>{}); }catch(e){} }; if(t0) setTimeout(go,t0*1000); else go(); return true; }
  let mus=null;
  const MUS={call:'mus_call',run:'mus_fuga',game:'mus_jogo',happy:'mus_feliz',menu:'mus_menu',sad:'mus_menu',tense:'mus_tensao',invest:'mus_investigacao',board:'mus_quadro',hack:'mus_hack',aero:'mus_aeroporto',lisboa:'mus_lisboa',greek:'mus_grecia',volta:'mus_volta'};
  function tone(f,d,type='square',v=.15,t0=0,slide=0){ if(!ctx) return; const o=ctx.createOscillator(),g=ctx.createGain(); o.type=type; o.frequency.setValueAtTime(f,now()+t0); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(20,f*slide),now()+t0+d); g.gain.setValueAtTime(v,now()+t0); g.gain.exponentialRampToValueAtTime(.0001,now()+t0+d); o.connect(g); g.connect(master); o.start(now()+t0); o.stop(now()+t0+d+.05); }
  function noise(d,v=.5,t0=0,filt=null,ff=1000,q=1){ if(!ctx) return; const len=Math.floor(ctx.sampleRate*d),b=ctx.createBuffer(1,len,ctx.sampleRate),c=b.getChannelData(0); for(let i=0;i<len;i++) c[i]=(Math.random()*2-1)*Math.pow(1-i/len,2); const s=ctx.createBufferSource(); s.buffer=b; const g=ctx.createGain(); g.gain.value=v; let n=s; if(filt){ const f=ctx.createBiquadFilter(); f.type=filt; f.frequency.value=ff; f.Q.value=q; s.connect(f); n=f; } n.connect(g); g.connect(master); s.start(now()+t0); }
  const S={
    resume,
    get muted(){return muted},
    toggle(){ muted=!muted; init(); if(master) master.gain.value=muted?0:.7; if(mus) mus.volume=muted?0:.45; return muted; },
    tick(){ tone(900+Math.random()*200,.03,'square',.025); },
    join(){ if(file('sfx_entrar')) return; if(!S._jt){ S._jt=1; try{ const a=new Audio('audio/sfx_entrar.mp3'); a.oncanplay=()=>{ HA.add('sfx_entrar'); }; a.load(); }catch(e){} } tone(660,.09,'sine',.18); tone(990,.14,'sine',.18,.09); },
    leave(){ if(file('sfx_sair')) return; tone(880,.09,'sine',.18); tone(523,.18,'sine',.18,.09); },
    ping(){ if(file('sfx_mencao')) return; tone(1320,.08,'sine',.2); tone(1760,.2,'sine',.15,.07); },
    msg(){ if(file('sfx_mensagem',0,.6)) return; tone(784,.06,'triangle',.12); },
    click(){ if(file('sfx_clique',0,.6)) return; tone(440,.04,'square',.06); },
    ok(){ if(file('sfx_certo',0,.6)) return; tone(523,.08,'square',.1); tone(784,.12,'square',.1,.08); },
    bad(){ if(file('sfx_errado',0,.6)) return; tone(200,.25,'sawtooth',.12,0,.6); },
    coin(){ if(file('sfx_moeda',0,.6)) return; tone(988,.06,'square',.1); tone(1319,.12,'square',.1,.06); },
    jump(){ if(file('sfx_pulo',0,.6)) return; tone(300,.18,'square',.1,0,2.2); },
    hit(){ if(file('sfx_dano',0,.7)) return; noise(.25,.6,0,'lowpass',800); tone(120,.2,'square',.15,0,.5); },
    shot(t0=0){ if(file('sfx_tiros',t0)) return; noise(.35,.9,t0,'lowpass',2500); tone(90,.25,'sine',.5,t0,.4); },
    metal(t0=0){ if(file('sfx_ferro',t0)) return; [523,1347,2210,3150].forEach((f,i)=>tone(f,1.2-i*.2,'sine',.12,t0)); noise(.08,.4,t0,'highpass',3000); },
    bang(t0=0){ if(file('sfx_batidas',t0)) return; noise(.2,.9,t0,'lowpass',400); tone(70,.3,'sine',.6,t0,.5); },
    scream(male=true,t0=0){ if(file(male?'sfx_grito_homem':'sfx_grito_mulher',t0)) return; if(!ctx) return; const o=ctx.createOscillator(),l=ctx.createOscillator(),lg=ctx.createGain(),f=ctx.createBiquadFilter(),g=ctx.createGain(); o.type='sawtooth'; const b=male?220:620; o.frequency.setValueAtTime(b,now()+t0); o.frequency.linearRampToValueAtTime(b*1.5,now()+t0+.3); o.frequency.linearRampToValueAtTime(b*.8,now()+t0+1.1); l.frequency.value=7; lg.gain.value=b*.06; l.connect(lg); lg.connect(o.frequency); f.type='bandpass'; f.frequency.value=male?900:1600; f.Q.value=1.5; g.gain.setValueAtTime(.0001,now()+t0); g.gain.exponentialRampToValueAtTime(.35,now()+t0+.08); g.gain.exponentialRampToValueAtTime(.0001,now()+t0+1.2); o.connect(f); f.connect(g); g.connect(master); o.start(now()+t0); l.start(now()+t0); o.stop(now()+t0+1.3); l.stop(now()+t0+1.3); },
    clap(t0=0){ if(file('sfx_palma',t0,.7)) return; for(let i=0;i<3;i++) noise(.05,.5,t0+i*.012,'bandpass',1500,.8); },
    applause(d=3){ if(file('sfx_palmas')) return; for(let i=0;i<d*14;i++) S.clap(Math.random()*d); },
    typing(n=10){ if(file('sfx_digitando',0,.6)) return; for(let i=0;i<n;i++) tone(1800+Math.random()*600,.02,'square',.03,i*.09+Math.random()*.04); },
    plane(){ if(file('sfx_aviao',0,.6)) return; noise(3,.25,0,'lowpass',300); },
    fx(k,t0=0,v=.8){ file(k,t0,v); },
    title(){ if(file('sfx_titulo',0,.7)) return; S.metal(); },
    music(mood){ S.stop(); const k=MUS[mood]; if(window.__alog) window.__alog(JSON.stringify({ev:'mus',mood,k})); const synth=()=>{ if(!ctx) return; clearInterval(musicTimer); const sc={calm:[220,277,330,415],call:[220,277,330,415],tense:[110,131,147,156],run:[110,131,147,156],greek:[294,330,349,440,494],happy:[262,330,392,523],sad:[196,233,294,349],game:[262,330,392,523,659]}[mood]||[262,330,392,523]; let i=0; const step=/tense|run/.test(mood)?.42:mood==='game'?.16:.3; const tick=()=>{ if(!ctx) return; const f=sc[i%sc.length]*(i%8<4?1:2); tone(f,step*1.6,/tense|run/.test(mood)?'sawtooth':'triangle',.045); if(i%4===0) tone(sc[0]/2,step*3,'sine',.06); i++; }; tick(); musicTimer=setInterval(tick,step*1000); };
      if(!k){ synth(); return; }
      try{ const a=new Audio('audio/'+k+'.mp3'); a.loop=true; a.volume=muted?0:.45; mus=a; let fell=false; const fb=()=>{ if(fell||mus!==a) return; fell=true; mus=null; synth(); }; a.onerror=fb; a.play().catch(fb); }catch(e){ synth(); } },
    stop(){ if(window.__alog) window.__alog(JSON.stringify({ev:'stop'})); clearInterval(musicTimer); musicTimer=null; if(mus){ const m=mus; mus=null; let v=m.volume; const iv=setInterval(()=>{ v-=.05; if(v<=0){ clearInterval(iv); m.pause(); } else m.volume=v; },60); } }
  };
  return S;
})();
