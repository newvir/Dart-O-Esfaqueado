/* História completa de DART */
const S=say;
const PS=(w,e,t,o)=>{ MINI.ph(w,e); return say(w,e,t,o); };
const CHAPS=[
 ['Prólogo','A Call',ch0],['Capítulo 1','A Fuga',ch1],['Capítulo 2','O Velório',chVelorio],['Capítulo 3','O Detetive',chDetetive],['Capítulo 4','A Equipe',chEquipe],['Capítulo 5','O Hack',chHack],
 ['Capítulo 6','Duas Noites Antes',ch5],['Capítulo 7','Portugal',ch6],['Capítulo 8','A Ágora',ch7],['Capítulo 9','A Volta',ch8],['Final','O Fim',chFinal]
];
const MSG=`@Navirx @Suri @Kwai @Black

Eu só tenho 3 minutos pra escrever isso antes de jogar o celular fora. Minha namorada manipuladora me destruiu completamente. Ela me traiu, me fez dever 42 mil pro pior agiota da cidade, me isolou de todos os amigos e da família. Quando eu descobri a traição, ela me bateu com um ferro e disse que se eu abrisse a boca ela ia dizer que fui eu que bati nela e ainda ia mandar os caras me matarem. Ontem à noite os caras do agiota me pegaram. Levei 3 facadas, tô costurado correndo. Ela tá com ele agora, usando meu dinheiro pra viajar. Eu tô indo sumir no meio do mato, sem endereço, sem internet, sem nada. Esse é meu último recado na vida. Se um dia alguém perguntar por mim… diz que eu morri. Desculpa por tudo. Eu amei vocês de verdade. Adeus.`;

/* ===================== PRÓLOGO ===================== */
async function ch0(){
  SFX.music('call');
  await narr(['Sexta-feira, 13 de março. 23:40.','Riacho do Bode, interior do Ceará.','Esta é a última gravação em que alguém ouviu a voz dele.']);
  Members.off.clear();
  Call.start({channel:'call-da-madruga',big:'dart',members:[{id:'dart'},{id:'kwai'},{id:'navirx'},{id:'black'},{id:'suri'}],online:['dart','kwai','navirx','black','suri','lzin','gieny','juh']});
  await S('dart','falando','Tá, mas sério: quem foi o gênio que deixou o Kwai escolher o jogo de hoje?');
  await S('kwai','rindo','Ei! Foi democrático. Eu votei três vezes. Com o CPF de três tias minhas.');
  await S('navirx','desconfiado','Kwai, tu aplica golpe até em votação de jogo.');
  await S('suri','debochando','É o mesmo esquema do "investimento" que ele vendeu pra minha vó.');
  await S('kwai','sorrindo','Tua vó tá rendendo 3% ao mês. Ela que não sabe.');
  await S('black','rindo','kkkkkkkkk');
  await S('navirx','falando','Sabe qual a diferença entre o Kwai e um boleto vencido? O boleto um dia some do teu nome.');
  await S('black','chocado','PESADO.');
  await S('dart','sarcastico','Até o Navirx, que é o maior noob do servidor, tem mais mira que o Kwai.');
  await S('navirx','desconfiado','Ei.');
  await S('kwai','bracos','Ah é? Amanhã, 1v1. Quem perder paga uma pizza.');
  await S('dart','rindo','Fechou. Mas a pizza é de acarajé.');
  await S('suri','chocado','PIZZA DE QUÊ?');
  await S('navirx','chocado','Isso é crime na Itália e na Bahia ao mesmo tempo.');
  await S('dart','sarcastico','Vocês não têm paladar. Massa, vatapá, camarão seco. Perfeito.');
  SFX.music('tense');
  await S('suri','desconfiado','Dart... tu tá olhando pro lado toda hora. Tá tudo bem aí?');
  await S('dart','nervoso','Nada não. Só um barulho lá fora. Deve ser vizinho.');
  await S('black','preocupado','Barulho de quê, macho?');
  await S('dart','nervoso','Sei lá. Moto. Esquece. Então, sobre a pizza—');
  SFX.stop(); Call.camOff('dart'); SFX.leave(); hideDlg(); await wait(1400);
  await S('navirx','falando','Ué. Dart? Tua câmera caiu.');
  await S('kwai','rindo','Foi buscar a pizza de acarajé kkkk');
  await wait(1500);
  // caos
  $('#stage').classList.add('glitch'); Call.camOff('dart',false); Call.camBg('dart','cam_caos'); Call.set('dart','assustado'); Call.chaos('dart',true); Call.speak('dart',true);
  SFX.bang(); cap('[ BATIDAS NA PORTA ]'); flash(true); ['kwai','navirx','black','suri'].forEach(i=>Call.set(i,'preocupado')); Call.bubble('suri','Dart?',1200); await wait(1300);
  Call.camOff('dart'); SFX.scream(true); cap('[ GRITOS DE HOMEM ]'); shake(1200); ['kwai','navirx','black','suri'].forEach(i=>Call.set(i,'assustado')); Call.bubble('navirx','QUE ISSO?!',1200); Call.bubble('black','DART!',1200); await wait(1300);
  SFX.scream(false); cap('[ MULHER GRITANDO ]'); Call.bubble('kwai','MANO?!',1000); await wait(1100);
  SFX.shot(); flash(true); cap('[ TIROS ]'); shake(900); ['kwai','navirx','black','suri'].forEach(i=>Call.set(i,'chocado')); Call.bubble('suri','DART!!',1000); Call.bubble('kwai','ISSO FOI TIRO',1000); await wait(1000);
  SFX.metal(); SFX.metal(.6); cap('[ FERRO BATENDO ]'); await wait(1100);
  SFX.fx('sfx_gritaria'); SFX.scream(false,.4); SFX.shot(.9); cap('[ GRITARIA ]'); shake(1500); await wait(1500);
  show('#sfxCap',false); $('#stage').classList.remove('glitch'); Call.chaos('dart',false); Call.speak('dart',false);
  Call.set('suri','chocado'); Call.set('navirx','chocado'); Call.set('kwai','chocado'); Call.set('black','chocado');
  await S('suri','chocado','DART?!');
  await S('navirx','chocado','DART, RESPONDE!');
  await S('kwai','chocado','Mano... isso foi tiro? ISSO FOI TIRO?');
  await Call.leave('dart');
  await wait(1500);
  SFX.music('sad');
  await S('kwai','assustado','...isso é zoeira, né? Fala que é zoeira.');
  await S('navirx','preocupado','Não era zoeira. Vocês ouviram a voz dele antes. Ele tava com medo.');
  await S('black','preocupado','Alguém sabe o endereço novo dele?');
  await S('suri','triste','Ninguém sabe. Faz meses que ele não fala da família... nem de ninguém.');
  await S('kwai','desconfiado','Desde que ele começou a namorar aquela mina, né. Que ninguém nunca viu.');
  SFX.ping(); $('#badge').textContent='1'; $('#badge').classList.add('on'); $('#chGeral').classList.add('unread'); await wait(600);
  await S('navirx','lendo','Gente. Olha o #geral.');
  Chat.open('geral'); $('#badge').classList.remove('on');
  Chat.sys('<b>Dart</b> entrou na chamada <b>call-da-madruga</b>. · hoje às 23:12');
  await wait(800); await Chat.typing('dart',3200);
  await Chat.msg('dart',MSG,{mention:true,type:true,time:'hoje às 23:44'});
  await waitClick();
  await wait(600); Chat.sys('<b>Dart</b> saiu do servidor.',true); SFX.leave(); Members.off.add('dart'); Members.render(['kwai','navirx','black','suri','lzin','gieny','juh']);
  await waitClick(4000);
  SFX.stop(); Call.end();
  await narr(['E esse foi o começo de um dos maiores acontecimentos da humanidade.'],{big:true});
}

/* ===================== 1. A FUGA ===================== */
async function ch1(){
  SFX.music('run'); SFX.fx('sfx_moto',0,.5);
  await scene('w02',['Quinta-feira, 23h. Rua da Matriz. Um dia antes da call.','Essa é a versão do Dart: a noite em que "os caras do agiota" pegaram ele.']);
  hideScene();
  let r; do{ r=await MINI.runner(); if(!r.win){ MINI.close(); await narr(['Os capangas te alcançaram.','Tenta de novo.']); } }while(!r.win);
  MINI.close(); SFX.stop(); Ach.give('fuga'); if(r.score>=10) Ach.give('rapadura');
  await scene('w03',['Dart se jogou na carroceria de um pau-de-arara.','Atrás dele, os "capangas" pararam a moto. Um deles gritou alguma coisa sobre pastel.','Duas esquinas depois, o pau-de-arara parou. O Dart desceu e voltou a pé pra casa.']);
  hideScene();
  await narr(['Na noite seguinte, sexta-feira 13, aconteceu a call.','Três dias depois dela...']);
}

/* ===================== 2. O VELÓRIO ===================== */
async function chVelorio(){
  SFX.music('sad'); Members.off.add('dart');
  await narr(['Segunda-feira. Três dias depois da call.','Ninguém sabe onde o Dart está.','O servidor Omigols marcou uma call. Alguém chamou de "velório". Ninguém corrigiu.']);
  Call.start({channel:'call-da-madruga',members:['lzin','suri','navirx','black','kwai','smoka','euros','dreah'],online:['kwai','navirx','black','suri','lzin','gieny','juh','dreah','smoka','euros']});
  await S('smoka','neutro','Fala, rapaziada. Que clima, hein.');
  await S('euros','falando','Na minha espécie, quando alguém some, a gente acende uma antena por ele.');
  await S('black','desconfiado','Euros, ninguém sabe qual é a tua espécie.');
  await S('euros','rindo','Exatamente.');
  await S('kwai','triste','Eu fiquei relendo a mensagem dele. "Diz que eu morri." Quem escreve isso?');
  await S('navirx','preocupado','Quem tá muito mal. Ou quem quer muito que a gente acredite.');
  await S('dreah','policial','Gente, eu preciso falar uma coisa como policial, não como amiga. Eu puxei os registros da região: nenhum hospital atendeu ninguém com três facadas na quinta.');
  await S('suri','surpreso','Então ele mentiu?');
  await S('dreah','falando','Ou se costurou sozinho. Ou nunca levou facada nenhuma. Não dá pra saber daqui.');
  await S('lzin','falando','Por isso eu comprei a passagem. Amanhã 6h tô em Fortaleza. De lá pego o ônibus pra Riacho do Bode.');
  await S('navirx','chocado','Tu vai mesmo?');
  await S('lzin','desconfiado','A delegacia de lá tem um carro. E o carro tá quebrado. A mãe dele não sabe de nada. Alguém tem que ir.');
  await S('suri','debochando','Nego tá se achando o C.S.I.');
  await S('kwai','rindo','kkkkkkkk');
  const k=await choose(['"Ri não, Kwai. O Dart escreveu que morreu. Tu vai rir disso?" (bravo)','"Pode rir. Mas eu vou mesmo assim." (calmo)','Não responder e sair da call'],'Como o Lzin reage?',{good:1});
  if(k===0){ await S('lzin','bravo','Ri não, Kwai. Suri, o Dart escreveu "diz que eu morri". Tu vai dizer isso pra mãe dele? Porque eu não vou.'); await S('suri','triste','...foi mal, Lzin.'); G.flags.lzinBravo=1; }
  else if(k===1){ await S('lzin','neutro','Pode rir. C.S.I. de Riacho do Bode. Mas eu vou mesmo assim.'); await S('suri','preocupado','...tá. Me manda notícia, tá?'); G.pts++; }
  else { G.flags.lzinSaiu=1; }
  await S('dreah','falando','Lzin, posso fazer uma reportagem sobre o caso. Sou repórter também. Com o rosto dele na TV, alguém pode reconhecer.');
  const d=await choose(['"Faz. Quanto mais gente procurando, melhor."','"Não. Se ele fugiu por vontade própria, a TV só vai fazer ele correr mais."'],'O que o Lzin responde à Dreah?',{good:1});
  G.flags.dreahTV=d===0;
  if(d===0){ await S('dreah','reporter','Então amanhã vai ao ar. Em rede nacional, se eu conseguir.'); await S('black','preocupado','Se ele tiver se escondendo, vai ter cartaz dele em tudo que é canto.'); }
  else { await S('dreah','neutro','Tá. Então eu fico de olho pelos registros. Se aparecer algo, eu te ligo.'); G.pts++; G.flags.dreahAjuda=1; }
  await S('gieny','neutro','Eu e a Juh ficamos de plantão online. O que tu achar, manda.',{name:'Gieny (mensagem)'});
  await Call.leave('lzin');
  await S('smoka','neutro','...alguém mais acha que o Lzin vai voltar com o Dart debaixo do braço?');
  await S('euros','rindo','Eu acho que ele volta com uma galinha.');
  Call.end(); SFX.plane();
  await scene('w23',['Terça-feira, 6h. O Lzin não dormiu no voo. Releu a mensagem do Dart dezessete vezes.','Na décima oitava, sublinhou uma palavra: "costurado".']);
  await scene('w12',['Riacho do Bode. Meio-dia. Quarenta graus à sombra.','Nenhuma sombra. Ele tem até as onze da noite, quando sai o último ônibus de volta.']);
  hideScene();
}

/* ===================== 3. O DETETIVE ===================== */
const CLUE={
 namorada:'A mãe nunca ouviu falar de namorada nenhuma.', mala:'Ele levou a mala grande, a de viagem.',
 cidade:'Vó Zefa: o Dart falava de uma cidade de sábios que "não morrem".', coruja:'Vó Zefa: "a porta fica numa escada em Atenas, e uma coruja mostra o caminho".',
 ferro:'Comprou um ferro "pra cerca". A casa não tem cerca.', sutura:'Perguntou onde comprar linha de sutura. Mandaram ele pra Limoeiro.',
 semagiota:'Ninguém na cidade conhece agiota nenhum.', pastel:'Seu Raimundo: na quinta, o Dart pagou 4 pastéis e 2 cocas pro Tonho e o Zé.',
 livro:'Livro "A Cidade dos que Não Morreram". Número circulado: 399.', grecia:'O Dart perguntou o preço de uma passagem pra Grécia.',
 rodoviaria:'Cícero levou o Dart à rodoviária depois da meia-noite de sábado.', tonhomoto:'O Tonho sabia que o "agiota" andava de moto.',
 tonho:'O Tonho confessou: ele e o Zé fingiram ser capangas, pagos com pastel.', curativos:'Na lixeira do quarto: gaze com sangue de verdade.',
 passaporte:'Na gaveta: protocolo de passaporte, tirado um mês antes.', postit:'Post-it no monitor: "23:40 desligar câmera".',
 socorrosabia:'Dona Socorro viu o filho sangrando na quinta. Ele disse que "ralou na moto".', hospital:'Dreah: nenhum hospital atendeu facada na quinta.'
};
const addC=id=>MINI.Inv.add(id,CLUE[id]);
async function confront(who,expr,weak,ok){
  const own=MINI.Inv.clues; if(!own.length){ await S('lzin','pensativo','(Eu ainda não tenho nenhuma pista pra jogar na cara de ninguém.)'); return; }
  const k=await choose([...own.map(c=>c.t),'(deixa pra lá)'],`Qual pista o Lzin mostra pra ${CH[who].n}?`,{right:true,good:own.map((c,i)=>weak.includes(c.id)?i:-1).filter(i=>i>=0)});
  if(k===own.length) return;
  if(weak.includes(own[k].id)) await ok(own[k].id); else { await S(who,expr,'E o que isso tem a ver comigo, rapaz?'); MINI.Inv.hours=Math.max(0,MINI.Inv.hours-0); }
}
async function chDetetive(){
  SFX.music('invest'); MINI.Inv.reset(9);
  if(G.flags.dreahAjuda) G.flags.dreahLiga=1;
  await MINI.investigate([
    {id:'casa',name:'Casa da Dona Socorro',bg:'bg_casa_socorro',talk:async (P,n)=>{
      P('socorro','desconfiada'); await S('socorro','desconfiada',n>1?'Voltou, meu filho? Senta. O café ainda tá quente.':'Você é amigo do meu filho da internet? Entra. Tem café.');
      let k; while((k=await choose(['O Dart tinha namorada?','Ele devia dinheiro pra alguém?','Posso ver o quarto dele?','Posso falar com a avó dele?','Mostrar uma pista pra Dona Socorro','Obrigado, Dona Socorro.'],'O que o Lzin faz?',{right:true}))!==5){
        if(k===0){ P('socorro','falando'); await S('socorro','falando','Namorada? Meu filho nunca trouxe moça nenhuma aqui. Nem falou de nenhuma.'); await S('lzin','pensativo','(Na mensagem ele falou de uma namorada que bateu nele com um ferro...)'); addC('namorada'); }
        if(k===1){ P('socorro','chorando'); await S('socorro','chorando','Dinheiro? Ele mal saía de casa. Passava a noite no computador falando com vocês.'); await S('socorro','chorando','Na sexta à noite ele sumiu. Levou a mala grande. A delegacia disse que adulto pode sumir se quiser.'); addC('mala'); }
        if(k===2){ P(null); await quarto(); P('socorro','neutro'); }
        if(k===3){ P('vozefa','neutro'); await S('vozefa','rindo','Ô menino bonito. Senta aqui.'); P('vozefa','segredo'); await S('vozefa','segredo','O Dart andava perguntando de "gente que não morre". Disse que tinha uma cidade onde os sábios antigos ainda tão vivos. Que pra entrar tinha que morrer pro mundo.'); addC('cidade');
          if(MINI.Inv.has('livro')&&!MINI.Inv.has('coruja')){ await S('lzin','desconfiado','Vó Zefa, ele falou desse livro? "A Cidade dos que Não Morreram"?'); P('vozefa','segredo'); await S('vozefa','segredo','Falou! Disse que a porta fica numa escada lá em Atenas. E que uma coruja mostra o caminho. Eu disse: menino, coruja aqui só a do seu Raimundo, que é empalhada.'); addC('coruja'); }
          else if(!MINI.Inv.has('livro')) await S('vozefa','rindo','Ele vivia enfiado na biblioteca, viu. A Lúcia sabe de tudo.'); }
        if(k===4){ await confront('socorro','desconfiada',['curativos','sutura','hospital'],async()=>{ P('socorro','chorando'); await S('socorro','chorando','...tá bom. Na quinta ele chegou sangrando. Disse que ralou na moto. Eu fiz que acreditei.'); await S('socorro','chorando','Mãe sabe quando o filho mente. Mas às vezes mãe prefere não saber.'); addC('socorrosabia'); G.pts++; }); }
        P('socorro','neutro');
      } }},
    {id:'merc',name:'Mercearia do Seu Raimundo',bg:'bg_mercearia',talk:async P=>{
      P('raimundo','neutro'); await S('raimundo','falando','Opa! Vai querer o quê, cabra?');
      let k; while((k=await choose(['O Dart comprou alguma coisa estranha?','Tem agiota na cidade?','O primo dele, o Tonho, passa por aqui?','Valeu, Seu Raimundo.'],'O que o Lzin pergunta?',{right:true}))!==3){
        if(k===0){ P('raimundo','lembrando'); await S('raimundo','lembrando','Comprou um ferro de construção. Disse que era pra consertar a cerca.'); P('raimundo','rindo'); await S('raimundo','rindo','Mas a casa da Socorro nem tem cerca, rapaz!'); await S('raimundo','falando','E perguntou onde vendia linha de costura de farmácia. Mandei ele pra Limoeiro.'); addC('ferro'); addC('sutura'); }
        if(k===1){ P('raimundo','rindo'); await S('raimundo','rindo','Agiota? Aqui? O maior agiota de Riacho do Bode sou eu, que vendo fiado e esqueço de cobrar!'); addC('semagiota'); }
        if(k===2){ P('raimundo','lembrando'); await S('raimundo','lembrando','O Tonho? Toda hora. Na quinta mesmo veio com o Zé, aquele grandão de óculos escuros.'); await S('raimundo','falando','Quem pagou foi o Dart: quatro pastéis e duas cocas de dois litros. Achei bonito, primo pagando lanche pra primo.'); addC('pastel'); }
        P('raimundo','neutro');
      } }},
    {id:'bib',name:'Biblioteca Municipal',bg:'bg_biblioteca',talk:async P=>{
      P('lucia','neutro'); await S('lucia','seria','Silêncio, por favor. ...Ah, você é o amigo do Dart?');
      let k; while((k=await choose(['O que o Dart pegou emprestado?','Ele disse pra onde ia?','Obrigado, Dona Lúcia.'],'O que o Lzin pergunta?',{right:true}))!==2){
        if(k===0){ P('lucia','livro'); await S('lucia','livro','Os "Diálogos" de Platão. E esse aqui, que ninguém pegava há quarenta anos: "A Cidade dos que Não Morreram".'); await S('lucia','falando','Ele devolveu na sexta, por baixo da porta. Olha: alguém circulou um número a caneta.'); hideDlg(); await scene('w26',['Na página, uma cidade grega escondida atrás de uma montanha. E uma coruja.','Circulado a caneta, no canto: 399.']); hideScene(); addC('livro'); }
        if(k===1){ P('lucia','seria'); await S('lucia','seria','Pra onde, não. Mas perguntou se eu sabia quanto custava uma passagem pra Grécia.'); await S('lzin','surpreso','Grécia?! A mensagem dizia "sumir no mato".'); addC('grecia'); }
        P('lucia','neutro');
      } }},
    {id:'praca',name:'Praça da Matriz',bg:'bg_praca',talk:async P=>{
      P('cicero','neutro'); await S('cicero','rindo','Mototáxi, chefe? Três reais pra qualquer canto.');
      let k; while((k=await choose(['Você levou o Dart a algum lugar?','Falar com o rapaz suando ali (Tonho)','Mostrar uma pista pro Tonho','Valeu, Cícero.'],'O que o Lzin faz?',{right:true}))!==3){
        if(k===0){ P('cicero','apontando'); await S('cicero','apontando','Levei! Sábado, logo depois da meia-noite, pra rodoviária. Com uma mala maior que ele, coitado. Pegou o ônibus de Fortaleza.'); await S('lzin','anotando','(Rodoviária. Não o mato.)'); addC('rodoviaria'); }
        if(k===1){ P('tonho','nervoso'); await S('tonho','nervoso','E-eu? Sou o Tonho, primo dele. Tô suando porque é calor, visse?'); await S('lzin','desconfiado','Tu viu os caras do agiota que pegaram ele?'); await S('tonho','falando','Vi! Quer dizer... ouvi falar. Quer dizer, que agiota? Ah, ESSE agiota. Grandão. Feio. De moto.'); await S('lzin','desconfiado','Como tu sabe que era de moto?'); P('tonho','nervoso'); await S('tonho','nervoso','...tenho que ir ali comprar pastel.'); addC('tonhomoto'); }
        if(k===2){ if(MINI.Inv.has('tonho')){ P('tonho','semgraca'); await S('tonho','confessando','Já contei tudo, rapaz. Deixa eu em paz.'); continue; }
          P('tonho','nervoso'); await confront('tonho','nervoso',['pastel','semagiota'],async id=>{ P('tonho','confessando'); await S('lzin','desconfiado',id==='pastel'?'Quatro pastéis e duas cocas. Pagos pelo Dart. Na quinta. Na noite do "agiota".':'Ninguém conhece agiota nessa cidade, Tonho. Nem o Seu Raimundo.');
            await S('tonho','confessando','...tá bom! Fui eu e o Zé! O Dart pagou a gente pra correr atrás dele de moto gritando "agiota mandou lembrança"!'); await S('tonho','confessando','Ele disse que era pra um vídeo! Juro! Eu não sabia que ele ia sumir de verdade!'); addC('tonho'); G.pts++; Ach.give('tonho'); }); }
        P('cicero','neutro');
      } }},
    {id:'rodo',name:'Rodoviária',bg:'bg_rodoviaria',cost:1,talk:async P=>{
      P(null); await narr(['O guichê estava fechado. Mas a lista de passageiros de sábado ainda estava presa no mural, com fita crepe.']);
      if(MINI.Inv.has('rodoviaria')){ await S('lzin','anotando','"D. — Riacho do Bode → Fortaleza, 00:40, poltrona 12." Ele foi pra Fortaleza. Fortaleza tem aeroporto internacional.'); if(!MINI.Inv.has('grecia')) addC('grecia'); }
      else await S('lzin','pensativo','Um monte de nome. Sem saber o horário, não dá pra saber qual é ele.'); }},
    {id:'dreah',name:'Ligar pra Dreah',bg:'cam_dreah',cost:1,cond:()=>G.flags.dreahLiga,talk:async P=>{
      P('dreah','policial'); await S('dreah','policial','Lzin! Puxei de novo: nenhuma facada registrada em hospital nenhum da região. E tem mais: o nome dele aparece numa lista de embarque internacional. Não consigo ver o destino.'); addC('hospital'); }}
  ]);
  // acusação
  hideDlg(); MINI.root().innerHTML=`<img src="${A('bg_praca')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.35)" alt=""><div class="note noadv" id="note"></div>`; MINI.note();
  await S('lzin','pensativo','Hora de fechar o caso. O que eu escrevo no relatório pra equipe?');
  const a1=await choose(['O Dart foi sequestrado pelos capangas do agiota','O Dart fugiu com a namorada','O Dart armou o próprio sumiço','O Dart está escondido em Riacho do Bode'],'1/3 · O que aconteceu com o Dart?',{right:true,good:2});
  const a2=await choose(['O primo Tonho (e o Zé)','Seu Raimundo','Cícero, o mototaxista','Ninguém, ele fez tudo sozinho'],'2/3 · Quem ajudou (ou quem é culpado)?',{right:true,good:0});
  const a3=await choose(['Pro mato, como disse na mensagem','Pra Fortaleza, e ficou lá','Pra fora do país: Grécia','Não faço ideia'],'3/3 · Pra onde ele foi?',{right:true,good:2});
  const right=(a1===2)+(a2===0)+(a3===2); G.flags.inv=right; G.pts+=right; if(right===3) Ach.give('detetive');
  G.flags.accuseWrong=(a1===0||a1===3);
  G.flags.sabeGrecia=a3===2;
  if(a1===0&&a2===0){ G.flags.tonhoPreso=1; }
  await S('lzin',right===3?'anotando':'pensativo',right===3?'Tá tudo aqui. Agora eu preciso que alguém prove.':right>=1?'Ainda tem buraco nessa história. Mas é o que eu tenho.':'...eu tô perdido. Mas vou mandar o que tenho pra equipe.');
  MINI.close();
  if(G.flags.tonhoPreso){ await narr(['O Lzin mandou o relatório pra Dreah: "O Tonho e o Zé pegaram o Dart".']); await scene('w27',['Na mesma noite, a polícia levou o Tonho.','Ele chorava dizendo que era tudo um vídeo. Ninguém acreditou.']); hideScene(); } if(0){ await narr(['Ele chorava dizendo que era tudo um vídeo. Ninguém acreditou.']); }
  await scene('w13',['Antes de ir embora, o Lzin prometeu à Dona Socorro que traria o filho dela de volta.','Ele não sabia se podia cumprir.']);
  hideScene();
}
async function quarto(){
  await scene('w31','O Lzin pediu licença à Dona Socorro e entrou no quarto do Dart.'); hideScene();
  await MINI.inspect('cam_dart',[
    {name:'MONITOR',x:40,y:270,w:240,h:330,fn:async()=>{ await S('lzin','desconfiado','Um post-it colado no monitor: "23:40 desligar câmera". O horário exato em que a câmera dele caiu.'); addC('postit'); }},
    {name:'POTE NA MESA',x:290,y:600,w:110,h:90,fn:async()=>{ await S('lzin','chocado','Um potinho cheio de gaze. Com sangue de verdade. Ele se machucou mesmo...'); addC('curativos'); }},
    {name:'CAIXINHA',x:335,y:615,w:100,h:70,fn:async()=>{ await S('lzin','surpreso','Dentro da caixinha: um protocolo de passaporte, tirado há um mês. Quem vai sumir no mato não precisa de passaporte.'); addC('passaporte'); }},
    {name:'PORTA',x:680,y:10,w:170,h:430,fn:async()=>{ await S('lzin','pensativo','A porta tá inteira. Sem marca de arrombamento. Ninguém entrou aqui à força.'); }},
    {name:'REDE',x:380,y:170,w:300,h:190,fn:async()=>{ await S('lzin','triste','A rede ainda tem o formato dele. Tem um papel dobrado nela: "Omigols, desculpa." Só isso.'); }},
    {name:'CADEIRA',x:420,y:380,w:140,h:200,fn:async()=>{ await S('lzin','pensativo','A cadeira gamer gigante. Os pés dele nunca alcançaram o chão daqui.'); }},
    {name:'JANELA',x:870,y:20,w:270,h:240,fn:async()=>{ await S('lzin','desconfiado','A grade da janela tá intacta. Se alguém entrou, foi pela porta. E a porta tá inteira.'); }}
  ],'QUARTO DO DART · clique nos lugares pra examinar').then(n=>{ if(n>=5) Ach.give('quarto'); });
  MINI.close(); const m=MINI.root(); m.innerHTML=`<div class="npcview"><img class="bgi" src="${A('bg_casa_socorro')}" alt=""><img class="npc" id="npcImg" src="" alt=""></div><div class="note noadv" id="note"></div>`; MINI.note();
}

/* ===================== 4. A EQUIPE ===================== */
const BOARDMAP={namorada:0,curativos:3,socorrosabia:3,sutura:3,ferro:1,semagiota:1,pastel:1,tonho:1,tonhomoto:1,postit:1,hospital:3,mala:2,rodoviaria:2,grecia:2,passaporte:2,livro:2,cidade:2,coruja:2};
async function chEquipe(){
  SFX.music('call');
  Call.start({channel:'investigação',members:['lzin','gieny','juh','kwai'],online:['kwai','navirx','black','suri','lzin','gieny','juh','dreah','smoka','euros']});
  await S('lzin','falando','Chamei vocês três porque cada um tem uma coisa que eu não tenho.');
  await S('gieny','celular','Eu tenho o perfil de todo mundo dessa cidade aberto em doze abas.');
  await S('juh','confiante','Eu tenho barbante vermelho e paciência.');
  await S('kwai','hackeando','E eu tenho o pior hábito de todos: entrar onde não fui chamado.');
  await S('gieny','mostrando','Olha isso: a tal "namorada" do Dart. Fiz busca reversa da única foto que ele mandou dela.');
  await S('gieny','chocado','É foto de banco de imagens. Ela tá vendendo plano odontológico em três países.');
  if(G.flags.tonhoPreso) await S('juh','preocupado','E o primo dele foi preso por causa do teu relatório, Lzin. Se a gente tiver errado, isso é muito sério.');
  await S('juh','quadro','Me passa tudo que tu anotou. Vamos ver o que se sustenta.');
  hideDlg(); Call.end(); SFX.music('board');
  const cards=[{t:'A "namorada" é foto de banco de imagens',s:0}];
  for(const c of MINI.Inv.clues){ if(BOARDMAP[c.id]!==undefined) cards.push({t:c.t,s:BOARDMAP[c.id]}); }
  cards.push({t:'Uma moto preta foi vista na rua da matriz (boato)',s:3});
  const errs=await MINI.board(cards.slice(0,12),['A namorada nunca existiu','Os agiotas eram armação','Ele foi pra longe, não pro mato','Ele se machucou de verdade / outras']);
  if(errs<=2) G.pts++;
  Call.start({channel:'investigação',members:['lzin','gieny','juh','kwai'],online:['kwai','navirx','black','suri','lzin','gieny','juh','dreah','smoka','euros']});
  await S('juh','pensativo','Então ninguém pegou o Dart. O Dart pegou a gente.');
  if(MINI.Inv.has('curativos')||MINI.Inv.has('socorrosabia')) await S('gieny','triste','E os machucados eram de verdade. Ele fez isso com ele mesmo pra parecer real.');
  await S('lzin','pensativo','A gente precisa de prova. Kwai?');
  await S('kwai','hackeando','O perfil dele tem um servidor privado. Dois membros. Senha. Me dá uma hora.');
  Call.end();
  await scene('w14','Quatro da manhã. Ventilador girando, café frio, barbante vermelho cruzando a parede.');
  hideScene();
}

/* ===================== 5. O HACK ===================== */
async function chHack(){
  SFX.music('hack');
  await scene('w15','Quarta-feira, 04:12. Kwai: três monitores, um pacote de biscoito e nenhuma intenção de dormir.');
  hideScene();
  // etapa 1: perfil público
  await S('kwai','hackeando','Etapa 1: senha. Ninguém cria senha do nada. Vamos ver o perfil público dele.');
  await MINI.feed([
    {d:'há 2 meses',t:'alguém sabe se pizza de acarajé existe? se não existir eu vou inventar',fn:async()=>{ await S('kwai','rindo','Esse homem é doente.'); }},
    {d:'há 6 semanas',t:'lendo Platão de madrugada. Sócrates bebeu cicuta e saiu de cena com estilo. respeito.',fn:async()=>{ await S('kwai','descobriu','"Cicuta". O servidor dele chama OPERAÇÃO CICUTA. Isso não é coincidência.'); MINI.Inv.add('cicuta','Perfil: o Dart postou sobre a cicuta de Sócrates.'); }},
    {d:'há 1 mês',t:'tirei foto pro passaporte e fiquei parecendo um boneco de cera de 1 metro',fn:async()=>{ await S('kwai','desconfiado','Passaporte. Pra quem ia sumir no mato.'); }},
    {d:'há 3 semanas',t:'399. só quem leu entende.',fn:async()=>{ await S('kwai','descobriu','399... foi o ano em que Sócrates morreu. Antes de Cristo.'); MINI.Inv.add('n399','Perfil: o Dart postou só "399".'); }},
    {d:'há 2 semanas',t:'se um dia eu sumir, foi porque achei um lugar melhor',fn:async()=>{ await S('kwai','triste','...ele avisou. E ninguém viu.'); }},
    {d:'há 5 dias',t:'[post apagado]',fn:async()=>{ await S('kwai','hackeando','Post apagado. Esse eu vou procurar lá dentro.'); }}
  ]);
  const hints=['OBJETIVO: entrar no servidor secreto OPERAÇÃO CICUTA.', ...MINI.Inv.clues.filter(c=>['livro','cicuta','n399','coruja','grecia'].includes(c.id)).map(c=>'pista: '+c.t)];
  if(hints.length===1) hints.push('pista: nenhuma... talvez valha voltar ao perfil dele');
  const pr=await MINI.hackPass('cicuta399',hints,5);
  MINI.close();
  if(!pr.ok){
    await scene('w32','Os três monitores ficaram vermelhos ao mesmo tempo.'); hideScene();
    await S('kwai','chocado','Bloqueou. Vinte e quatro horas.');
    await S('kwai','triste','Eu não consigo provar nada, gente. Só tenho o perfil dele.');
    G.flags.hackOk=0; G.flags.sabeGrecia=G.flags.sabeGrecia||MINI.Inv.has('grecia');
    await narr(['Sem o servidor, a equipe só tinha suposições.','E o Dart já estava do outro lado do oceano.']);
    return;
  }
  // etapa 2: servidor com rastreio
  MINI.trace=0; MINI.traceShow(true);
  show('#discord'); Call.open=false; const side=$('.side'); const saved=side.innerHTML; $('.rail .srv.active img').src=A('hk_caveira');
  const CHS=[...SECRET,{ch:'nao-abrir',trap:1,msgs:[]},{ch:'memes',msgs:[['dart','[imagem: Sócrates com óculos escuros escrito "beba com moderação"]']]}];
  const core=['roteiro','elenco','checklist','arquivos'];
  const opened=new Set(); let kicked=false;
  const renderSide=()=>{ side.innerHTML=`<header>OPERAÇÃO CICUTA</header><div class="cat">CANAIS · cada canal aberto aumenta o rastreio</div>${CHS.filter(c=>c.ch!=='rascunhos').map(c=>`<button class="ch noadv ${opened.has(c.ch)?'':'unread'}" data-c="${c.ch}" style="width:224px"><img src="${A('ic_hash')}" alt="">${c.ch}</button>`).join('')}<button class="ch noadv" data-c="__out" style="width:224px;color:#f23f43">sair do servidor</button>`; };
  renderSide(); Chat.open('servidor secreto',true); $('#members').innerHTML='<h4>MEMBROS — 2</h4>'+['dart','tonho'].map(i=>`<div class="mem off"><span class="av"><img src="${A(pic(i,'neutro'))}" alt=""></span>${CH[i].n}</div>`).join('');
  Chat.sys('<b>Kwai</b>: tô dentro, mas o Discord tá desconfiado. <b>Cada canal que eu abro sobe o rastreio.</b> Se chegar no fim, me expulsam. Escolhe bem.');
  await new Promise(done=>{ side.addEventListener('click',async e=>{ const b=e.target.closest('[data-c]'); if(!b||kicked) return; e.stopPropagation(); if(b.dataset.c==='__out'){ done(); return; } if(opened.has(b.dataset.c)) return;
    const c=CHS.find(x=>x.ch===b.dataset.c); opened.add(c.ch);
    if(c.trap){ Ach.give('armadilha'); Chat.open('nao-abrir',true); Chat.sys('<b>ALERTA</b>: canal-armadilha. Atividade suspeita registrada.',true); if(MINI.traceAdd(45)){ kicked=true; } renderSide(); if(kicked){ Chat.sys('<b>Kwai foi expulso do servidor.</b>',true); setTimeout(done,2000); } return; }
    if(MINI.traceAdd(c.ch==='memes'?12:16)){ kicked=true; }
    Chat.open(c.ch,true); for(const [w,t] of c.msgs) await Chat.msg(w,t,{time:'12/03'}); if(c.ch==='checklist') Chat.sys('<b>Kwai</b>: ...o último item tá desmarcado.');
    renderSide(); if(kicked){ Chat.sys('<b>Kwai foi expulso do servidor.</b>',true); setTimeout(done,2500); }
    else if(core.every(x=>opened.has(x))){ Chat.sys('<b>Kwai</b>: já tenho o essencial. Dá pra sair agora... ou arriscar mais.'); } }); });
  G.flags.hackOk=core.filter(x=>opened.has(x)).length>=3?1:0; if(G.flags.hackOk) G.pts+=2;
  if(opened.has('arquivos')) G.flags.sabeGrecia=1;
  // etapa 3: rascunho apagado
  if(!kicked&&G.flags.hackOk){
    Chat.sys('<b>Kwai</b>: achei um rascunho apagado. Os pedaços tão embaralhados na lixeira do servidor.');
    await waitClick(2500);
    await MINI.order(['Lzin,','se alguém descobrir','vai ser tu.','A porta é na escada norte','da Acrópole, meia-noite.','Não fala pra minha mãe','antes de eu voltar.','Se eu voltar.'],'RECUPERAR O RASCUNHO APAGADO · clique nos pedaços na ordem certa');
    MINI.close(); G.flags.rascunho=1; G.pts++; G.flags.local=1; Ach.give('rascunho');
    Chat.open('rascunhos',true); await Chat.msg('dart','Lzin, se alguém descobrir vai ser tu. A porta é na escada norte da Acrópole, meia-noite. Não fala pra minha mãe antes de eu voltar. Se eu voltar.',{time:'apagada'});
    await waitClick(3000);
  }
  MINI.traceShow(false); side.innerHTML=saved; $('.rail .srv.active img').src=A('ui_omigols');
  SFX.music('sad');
  await scene('w16','Ninguém falou nada por um minuto inteiro.');
  hideScene();
  Call.start({channel:'investigação',members:['lzin','gieny','juh',{id:'kwai',expr:'descobriu'}],online:['kwai','navirx','black','suri','lzin','gieny','juh','dreah','smoka','euros']});
  await S('kwai','descobriu',G.flags.hackOk?'Gente. Ele não morreu. Ele PRODUZIU isso. Tem até cronograma.':'Eu vi pouca coisa antes de me expulsarem. Mas deu pra ver um roteiro. Ele planejou.');
  if(G.flags.tonhoPreso) { await S('juh','chocado','O Tonho é inocente. Ele só correu atrás do Dart de moto por pastel. A gente tem que avisar a Dreah agora.'); await narr(['Às seis da manhã, a Dreah levou os prints pra delegacia.']); await scene('w28','O Tonho foi solto. Saiu pedindo um pastel. Ganhou dois.'); hideScene(); G.flags.tonhoPreso=0; G.flags.accuseWrong=0; }
  await S('gieny','chocado','Os gritos eram mp3. O agiota era o primo. A namorada era foto de plano odontológico.');
  await S('juh','triste','E o único item que ele não marcou foi "avisar a mãe".');
  if(G.flags.rascunho) await S('lzin','triste','Ele deixou um rascunho pra mim. Ele sabia que ia ser eu. E disse onde é a porta.');
  await S('lzin','pensativo','Agora a gente decide o que fazer com isso.');
  const k=await choose(['Postar tudo no #geral: todo mundo merece saber da armação','Contar só pra Dona Socorro, com cuidado','Mandar uma mensagem direta pro Dart, onde quer que ele esteja','Guardar segredo até ter certeza'],'O que o Lzin faz com a verdade?',{good:2});
  if(k===0){ G.flags.expos=1; G.pts-=2; Ach.give('expos'); await S('juh','preocupado','Isso vai virar print em todo grupo da cidade em dez minutos, Lzin.'); await S('lzin','neutro','Ele mentiu pra todo mundo. Todo mundo vai saber.'); }
  if(k===1){ G.flags.contouMae=1; G.pts++; await S('gieny','feliz_chorando','Ela precisa saber que o filho tá vivo. O resto ele explica.'); }
  if(k===2){ G.flags.dm=1; G.pts++; Ach.give('dm'); await S('lzin','falando','Vou escrever pra ele. Se ele ainda tiver o celular, ele vai ler.'); hideDlg(); Chat.open('dm-dart',true); await Chat.msg('lzin','Dart. A gente sabe de tudo. Ninguém tá com raiva do jeito que tu acha. Tua mãe acende uma vela todo dia. Volta. Ou pelo menos liga. — Lzin',{type:true,time:'hoje às 06:02'}); await waitClick(4000); }
  if(k===3){ await S('kwai','neutro','Segredo então. Mas segredo pesa, hein.'); }
  Call.end();
}
const SECRET=[
 {ch:'roteiro',msgs:[['dart','23:20 — puxar assunto aleatório (pizza de acarajé, 1v1 do Kwai)\n23:35 — olhar pra porta 2x. Parecer nervoso. NÃO EXAGERAR\n23:40 — desligar câmera\n23:40:20 — soltar gritos_homem_02.mp3, mulher_grito_05.mp3, tiro_x3.mp3, ferro_batendo.mp3\n23:41 — sair da call. NÃO VOLTAR POR NADA\n23:44 — mandar a mensagem (já tá nos rascunhos)\n23:45 — sair do servidor\n00:20 — rodoviária (Cícero)']]},
 {ch:'elenco',msgs:[['tonho','dart os grito de homem vai ser eu e o zé ou tu baixa'],['dart','baixa. tu grita mal'],['tonho','e a perseguição de moto'],['dart','sexta 23h, rua da matriz. corre atrás de mim e grita AGIOTA MANDOU LEMBRANÇA'],['tonho','quanto vai ser'],['dart','2 pastel e uma coca 2 litros cada'],['tonho','fechou. o zé quer de carne']]},
 {ch:'checklist',msgs:[['dart','[x] ferro (comprei no Seu Raimundo, disse que era pra cerca)\n[x] linha de sutura (farmácia de Limoeiro, pra ninguém daqui desconfiar)\n[x] foto da "namorada" (banco de imagens, chamar de Larissa)\n[x] texto da despedida (ler em voz alta 3x)\n[x] passagem Fortaleza → Lisboa → Atenas\n[ ] avisar a mãe']]},
 {ch:'arquivos',msgs:[['dart','[anexo] cidade_dos_que_nao_morreram.pdf\n"Só atravessa quem o mundo deu como morto."']]},
 {ch:'rascunhos',msgs:[['dart','Lzin, se alguém descobrir vai ser tu. Desculpa. Não fala pra minha mãe que eu tô vivo antes de eu voltar. Se eu voltar.']]}
];

/* ===================== 5. DUAS NOITES ANTES / AEROPORTO ===================== */
async function ch5(){
  SFX.music('tense');
  await narr(['Enquanto isso.','Quinta-feira à noite. Depois da corrida.']);
  await scene('w24',['Um banheiro de azulejo. Uma lâmpada que pisca. Um ferro enrolado num pano.','Ele leu o checklist em voz alta, como quem reza: "Pela Grécia. Pela Grécia."','A tela ficou preta muitas vezes naquela noite.']);
  await narr(['No espelho, curativos feitos, ofegante, o Dart disse sozinho:','"No roteiro isso doía menos."']);
  await scene('w04',['Sábado, meia-noite e vinte. Quarenta minutos depois da call.','A rodoviária de Riacho do Bode. Uma mala maior que ele. Um bigode falso no bolso.']);
  hideScene();
  SFX.music('aero'); SFX.fx('sfx_aeroporto');
  await narr(G.flags.dreahTV?['Três dias escondido numa pensão em Fortaleza, esperando o voo mais barato.','Nesse tempo, a reportagem da Dreah rodou o país.','Terça-feira. Aeroporto de Fortaleza. O rosto dele está em todos os cartazes.']:['Três dias escondido numa pensão em Fortaleza, esperando o voo mais barato.','A Dona Socorro mandou imprimir cartazes por conta própria. Poucos, mas estão lá.','Terça-feira. Aeroporto de Fortaleza.']);
  await aeroporto();
  await scene('w05','Ninguém reparou num baixinho de bigode torto empurrando um carrinho de malas.');
  await scene('w06',['Fortaleza → Lisboa.','Os pés dele não alcançavam o chão do avião. Ele leu Platão até o sol nascer.']);
  hideScene();
}

/* ===================== 6. PORTUGAL ===================== */
async function ch6(){
  SFX.music('lisboa');
  await scene('w20',['Lisboa. Escala de dois dias.','O Dart tinha um único contato em Portugal: a Moninha, do Discord. Vulgo "criança catarrenta".']);
  hideScene(); bg('bg_sala_moninha');
  const m=MINI.root(); m.innerHTML=`<img src="${A('bg_sala_moninha')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.6)" alt="">`;
  await S('moninha','implicando','Olha só quem apareceu. O anão do Discord. És mais baixo pessoalmente, sabias?');
  await S('dart','sarcastico','E tu é mais catarrenta pessoalmente.');
  await S('moninha','falando','Esta é a Marie, a minha melhor amiga. Mora aqui ao lado e veio ver o anão ao vivo.');
  await S('marie','rindo','Vocês se conhecem há dois minutos e já estão a brigar.');
  await S('moninha','falando','Tá. Tu dormes no sofá. Mas tens de jogar comigo. Blood Strike. Agora.');
  await S('marie','falando','Regra da casa: no Blood Strike aqui joga-se a falar mal. Quem ficar sem resposta perde a moral.');
  await S('dart','sarcastico','Duelo de implicância? Eu nasci pra isso.');
  const [pd,pm]=await duelo();
  MINI.close(); SFX.music('lisboa');
  const m2=MINI.root(); m2.innerHTML=`<img src="${A('bg_sala_moninha')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.6)" alt=""><img src="${A('moninha_marie')}" style="position:absolute;right:60px;bottom:170px;height:360px" alt="">`;
  if(pd>pm){ G.pts++; Ach.give('duelo'); await S('moninha','irritada',`Tá bem, ganhaste na conversa. ${pd} a ${pm}.`); await S('moninha','rindo','Mas no jogo perdeste. Por UM. Como sempre, anão.'); }
  else { await S('moninha','rindo',`${pm} a ${pd}. Perdeste na conversa E no jogo. Por um, claro.`); }
  await S('dart','assustado','Teu controle tem macro. Só pode.');
  await S('marie','implicando','A Moninha disse que tu ias dizer exatamente isso.');
  await S('moninha','neutro','...Ei. A Marie viu o teu nome numa notícia do Brasil. Diz que tu morreste.');
  const v=await choose(['Contar a verdade pra Moninha: foi tudo armado','Mentir: "foi um engano da polícia"','Mudar de assunto: "revanche?"'],'O que o Dart responde?',{good:0});
  if(v===0){ G.flags.verdadeMoninha=1; G.pts++; Ach.give('verdade'); await S('dart','arrependido','Fui eu. Eu armei tudo. A namorada, o agiota, os tiros. Pra sumir e ir pra Grécia.'); await S('moninha','irritada','Tu és completamente doido. ...Mas pelo menos não mentiste pra mim.'); await S('marie','neutro','Ela vai contar pros teus amigos se tu não contares.'); await S('moninha','falando','Vou mesmo. Tens até chegar na Grécia.'); }
  if(v===1){ G.pts--; await S('dart','nervoso','Foi um engano. A polícia confundiu meu nome.'); await S('moninha','desconfiado','Hum. Tu és péssimo a mentir, sabias?'); }
  if(v===2){ await S('dart','sarcastico','Revanche?'); await S('moninha','irritada','Fugir de pergunta é coisa de culpado, anão.'); }
  await S('moninha','irritada','Liga para os teus amigos, idiota.');
  await S('dart','arrependido','Ainda não. Primeiro eu preciso chegar num lugar.');
  MINI.close();
  await scene('w21','Eles jogaram até as quatro da manhã. A Moninha ganhou todas. Por um.');
  await arthurGalao();
}

async function arthurGalao(){
  SFX.music('tense');
  await scene('w22',['Na saída, o Dart deu de cara com o Arthur, o gato do bairro, parado na frente da casa da Moninha.','Com um galão de gasolina.','O Arthur olhou pra ele. Ele olhou pro Arthur. Os dois fingiram que nada tinha acontecido.']);
  hideScene();
  const ma=MINI.root(); ma.innerHTML=`<img src="${A('bg_rua_moninha')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.55)" alt=""><img src="${A('arthur_galao')}" style="position:absolute;right:90px;bottom:170px;height:420px" alt="">`;
  await S('dart','nervoso','Arthur... pra que esse galão?');
  await S('arthur','galao','É um presente pra Moninha, chefe.');
  await S('dart','assustado','Tu vai tacar fogo nela, dog?');
  await S('arthur','neutro','...Você não tinha que ir embora?');
  const g=await choose(['Tirar o galão do Arthur e jogar no lixo','Ir embora (tem um avião pra pegar)'],'O que o Dart faz?',{good:0});
  if(g===0){ G.flags.galao=1; Ach.give('galao'); await S('dart','assustado','Me dá isso aqui.'); await S('arthur','galao','...Tenho outro em casa, chefe.'); hideDlg(); await narr(['O Arthur não piscou.','O Dart foi embora ainda mais preocupado.']); }
  else { hideDlg(); await narr(['O Arthur não piscou.','O Dart foi embora preocupado. Mas tinha um avião pra pegar.']); }
  MINI.close(); bg(null); SFX.stop();
}

/* ===================== 7. A ÁGORA ===================== */
async function ch7(){
  SFX.music('greek'); SFX.fx('sfx_coruja',1);
  await scene('w07',['Atenas, meia-noite.','Uma coruja de olhos dourados esperava por ele na escadaria da Acrópole. Ela olhou pro bigode falso dele e suspirou.']);
  await scene('w08',['Do outro lado da passagem, o sol nasceu sobre uma cidade que não deveria existir.','Templos pintados. Mercado cheio. E uns velhos discutindo na praça como se fosse grupo de família no zap.']);
  hideScene();
  MINI.debateOpen('bg_agora'); let cl=10; MINI.clar(cl);
  const round=async(who,opts,good,after)=>{ let wrong=0; const used=new Set(); while(true){ const av=opts.map((o,i)=>i).filter(i=>!used.has(i)).sort(()=>Math.random()-.5); const k=av[await choose(av.map(i=>({t:opts[i][0],card:true})),`Escolha uma carta · erros nesta rodada: ${wrong}/2`,{good:av.indexOf(good)})]; if(k===good){ cl+=22; MINI.clar(cl); SFX.ok(); await PS(who,opts[k][2]||'sorrindo',opts[k][1]); if(after) await after(); return true; } used.add(k); wrong++; SFX.bad(); cl=Math.max(0,cl-10); MINI.clar(cl); await PS(who,opts[k][2]||'falando',opts[k][1]); if(wrong>=2){ await PS(who,'neutro','Tá, essa rodada tu perdeu. Bora pra próxima antes que eu durma.'); return false; } } };
  // Diógenes
  await PS('diogenes','debochando','Sai da frente do meu sol.');
  await S('dart','grecia_falando','Eu nem tô na frente do sol.');
  await PS('diogenes','falando','Tá na frente do meu sol emocional. A coruja contou tudo: a call, os tiros em mp3, o amigo que pegou avião. Aqui ninguém tem segredo, baixinho.');
  await PS('diogenes','gargalhando','Eu moro num barril e sou mais resolvido que tu. Tu fingiu a própria morte pra ninguém sentir tua falta. Pergunta: sentiram?');
  await round('diogenes',[["Ninguém vai sentir minha falta.","Mano. Tu botou EFEITO SONORO DE TIRO. Quem não faz falta não precisa de trilha sonora.",'debochando'],["Isso não importa.","Fala isso sem abrir o Discord. Duvido. Tu tá com o dedo coçando agora.",'falando'],["...Sentiram.","Pronto. Entra. O careca ali vai te fazer pergunta até tu chorar. É o hobby dele.",'gargalhando']],2);
  // Sócrates
  await PS('socrates','perguntando','Só sei que nada sei. Mas sei que tu mentiu. Bora de perguntinha?');
  await PS('socrates','ironico','Quando tu era criança e quebrou um jarro, tu culpou quem?');
  await S('dart','grecia_neutro','...o gato.');
  await PS('socrates','falando','E o gato?');
  await S('dart','grecia_falando','Ficou com fama de criminoso a vida toda.');
  await PS('socrates','ironico','Pois é. Mentira é isso: tu escreve um roteiro e escala os outros sem pagar cachê. Teus amigos tão atuando de "enlutados" e nem sabem que tão num filme.');
  await PS('socrates','perguntando','Que papel tu deu pra eles?');
  await round('socrates',[["Figurantes que ficaram livres de mim.","Um deles pegou um avião pra Riacho do Bode atrás de ti. Figurante não pega avião, mano.",'ironico'],["Plateia.","Plateia vai embora quando o filme acaba. Eles ainda tão lá. Acendendo vela.",'perguntando'],["Enlutados de um morto que não existe.","Isso. Confessar não é humilhação, é devolver o roteiro. Tipo pedir desculpa no grupo antes que alguém mande print.",'surpreso']],2,async()=>{
    await PS('socrates','falando','E tu ainda se costurou pra peça ficar realista. Isso não é método de ator, rapaz. É desespero com linha de sutura.');
    await PS('socrates','ironico','E outra: cicuta eu tomei uma vez. Não recomendo. Tem gosto de segunda-feira.'); });
  // Platão
  await PS('platao','apontando','Bem-vindo ao mundo das ideias! Aqui tu tem 1,80 e a pizza de acarajé é aceita pela sociedade.');
  await S('dart','grecia_sorrindo','...sério?');
  await PS('platao','sereno','Não. Mas é bonito pensar. Agora lê teu adeus de novo.');
  await S('dart','grecia_neutro','"...diz que eu morri. Desculpa por tudo. Eu amei vocês de verdade. Adeus."');
  await PS('platao','falando','Parece status de rede social de 2012. Quantas frases falam de quem tu QUERIA ser?');
  await S('dart','arrependido','...nenhuma. Só namorada, agiota, facada.');
  await PS('platao','falando','Então tu não escreveu uma despedida. Tu escreveu uma fanfic de ti mesmo, cheia de vilão que nem existe. Quem tu queria ser, afinal?');
  await round('platao',[["Uma vítima que todo mundo ia lembrar.","Parabéns, conseguiu. Tá feliz? Porque tua cara diz que não.",'sereno'],["Um sábio morando aqui pra sempre.","Sábio sem ninguém pra encher o saco não é sábio. É ermitão com Wi-Fi ruim.",'apontando'],["Eu não sei.","Ótimo. É o primeiro passo. O segundo é parar de forjar a própria morte.",'sereno']],2,async()=>{
    await PS('platao','apontando','E saca só: tu existiu naquela call. Tu riu do Kwai. O Navirx contou a piada mais pesada da história do servidor. Isso aconteceu.');
    await PS('platao','sereno','Nem os deuses dão Ctrl+Z no passado. Tu não consegue sumir da vida deles. Só consegue faltar nela.'); });
  // Aristóteles
  await PS('aristoteles','explicando','Eu sou biólogo nas horas vagas, então vou observar o espécime. No aeroporto, quando a TV mostrou tua mãe, o que fez tua mão?');
  if(G.flags.tv) await PS('aristoteles','falando','Tremeu. Quase derrubou o bigode. O corpo decide antes da cabeça: tua mão já tinha dado Alt+F4 na fuga e tu nem tinha percebido.');
  else await PS('aristoteles','falando','Tu nem olhou pra TV. Quem tem medo de ver já sabe o que vai sentir. Observação científica.');
  await PS('aristoteles','explicando','Agora me diz: o que tu fez foi coragem?');
  await round('aristoteles',[["Foi. Ninguém teria coragem de fazer o que eu fiz.","Coragem é meio-termo: nem 8 nem 80. Fugir dos amigos é 8. Se costurar sozinho é 80. Tu fez os dois. Combo raro.",'falando'],["Foi covardia.","Metade, gênio. E a outra metade?",'explicando'],["Foi os dois. Fugi do que importava e arrisquei o que não precisava.","Agora sim tu tá pensando igual gente.",'sorrindo']],2);
  await S('dart','grecia_neutro','É que eu sempre fui pequeno. Achei que ninguém ia notar se eu sumisse.');
  await PS('aristoteles','explicando','Muita gente se faz de pequenininha pra não ter que carregar a própria vida. Tu tem uma desculpa pronta de 1 metro.');
  await PS('aristoteles','sorrindo','O tamanho de um homem não tá nos pés. Tá no peso que ele aceita carregar.');
  await PS('aristoteles','falando','Escrevi uma vez que ninguém escolheria viver sem amigos, mesmo tendo todo o resto. O homem é um animal político. Tu, no caso, é um animal de call.');
  if(G.flags.dm){ hideDlg(); await narr(['O celular rachado vibrou no bolso do Dart.','Uma mensagem do Lzin.']); await S('dart','grecia_neutro','"...Tua mãe acende uma vela todo dia. Volta. Ou pelo menos liga."'); await PS('socrates','surpreso','Teus amigos te acharam antes dos deuses, rapaz. Isso é raro.'); cl+=20; MINI.clar(cl); }
  if(G.flags.verdadeMoninha){ cl+=8; MINI.clar(cl); }
  G.flags.clareza=cl; G.flags.stay=cl<60; if(cl>=98) Ach.give('clareza');
  MINI.ph('socrates','ironico');
  if(G.flags.stay){ await PS('socrates','neutro','Tu ainda acha que sumir foi a resposta. Então fica. Aqui o Wi-Fi é ruim, mas tem azeitona.'); await S('dart','grecia_neutro','...talvez eu fique mesmo.'); MINI.close(); SFX.stop(); return; }
  await PS('socrates','ironico','Último exercício. Tu contou tua vida como se os outros fossem figurantes. Conta a do Lzin. Onde ele tá agora?');
  MINI.close();
  await scene('w25','O Dart fechou os olhos. "...Num ônibus, no sol do meio-dia, indo pra minha casa."');
  await scene('w12','E estava certo.');
  SFX.fx('sfx_mar',0,.5);
  await scene('w10',['Naquela noite, sentado numa pedra à beira do Egeu, o Dart chorou pela primeira vez desde sexta.','O celular rachado acendeu com uma notícia de Portugal.']);
  hideScene();
  await newsCast();
  MINI.close(); SFX.stop();
}

/* ===================== 8. A VOLTA ===================== */
async function ch8(){
  if(G.flags.stay) return;
  SFX.music('volta');
  await scene('w11','Os filósofos nunca tinham visto um notebook. Sócrates perguntou se a caixa também respondia perguntas com perguntas.');
  hideScene();
  Members.off.delete('dart');
  Chat.open('geral'); Members.render(['kwai','navirx','black','suri','lzin','gieny','juh','dreah','smoka','euros']);
  Chat.sys('<b>Dart</b> entrou no servidor. · conectado de Atenas, Grécia'); SFX.join(); await waitClick(3000);
  Call.start({channel:'call-da-madruga',members:['kwai','lzin'],online:['kwai','navirx','black','suri','lzin','gieny','juh','dart']});
  await S('kwai','descobriu','LZIN. ELE ENTROU NO SERVIDOR. ATENAS.');
  await S('lzin','aliviado','...ele tá vivo. Ele tá vivo mesmo.');
  await S('lzin','comemorando','CHAMA TODO MUNDO. AGORA.');
  for(const id of ['navirx','black','suri','gieny','juh']){ Call.add({id},false); await wait(350); }
  await S('suri','surpreso','Que foi? São três da manhã, macho.');
  await S('lzin','feliz_chorando','O Dart tá vivo. Tá tudo no servidor dele. Foi armação. Ele tá na Grécia.');
  await S('navirx','chocado','...O QUÊ?');
  await S('black','perto','Repete.');
  await S('suri','pensativo','...Tu era o C.S.I. mesmo, né.');
  await S('lzin','rindo','Fui.');
  await wait(800);
  Call.add({id:'dart',cam:'bg_agora',expr:'grecia_neutro'},false);
  await wait(900);
  await S('dart','grecia_falando','...oi, gente.');
  for(const id of ['kwai','navirx','black','suri','lzin','gieny','juh']) Call.set(id,'chocado');
  await S('navirx','chorando','DART.');
  await S('kwai','chorando','Tu me deve uma pizza de acarajé, desgraçado. E eu vou comer ela inteira.');
  await S('dart','grecia_sorrindo','Eu sei.');
  await S('dart','arrependido','Gente... eu menti. Tudo. A namorada, o agiota, os tiros. Eu queria sumir e chamei isso de coragem.');
  await S('dart','arrependido','Me desculpa. Lzin, desculpa. Eu fiz você atravessar o país atrás de um teatro.');
  if(G.flags.expos) await S('suri','triste','Tu sabe que tá todo mundo da cidade falando de ti, né? O Lzin postou tudo.');
  await S('lzin','feliz_chorando','Cala a boca e liga pra tua mãe. Agora. Eu espero na linha.');
  await S('juh','feliz_chorando','E depois volta. Que eu tenho um barbante vermelho inteiro com teu nome.');
  await S('gieny','rindo','E eu achei teu perfil de Lisboa perdendo pra Moninha no Blood Strike. Por um. Explica isso depois.');
  await S('dart','grecia_sorrindo','...Sócrates tá acenando pra vocês.');
  Call.end(); SFX.stop();
  await maeCall();
}

/* ===================== FINAL: PARABÉNS ===================== */
async function endParabens(){
  Members.list=['dart','kwai','navirx','black','suri','lzin','gieny','juh','dreah','smoka','euros'];
  const all=['kwai','navirx','black','suri','lzin','gieny','juh','moninha','marie','dreah','smoka','euros','arthur'];
  Call.start({channel:'parabéns',big:'dart',pad:0,members:[{id:'dart',expr:'neutro'},...all.map(id=>({id,expr:'neutro'}))],online:[...Members.list]});
  $('#topTitle').textContent='parabéns'; SFX.stop();
  const pre=new Audio(); pre.preload='auto'; pre.src='audio/parabens.mp3'; try{ pre.load(); }catch(e){}
  await S('dart','neutro','...por que vocês me chamaram aqui?');
  hideDlg(); await wait(600);
  // áudio opcional local: audio/parabens.mp3 (sincronizado pelos tempos abaixo)
  let au=null; try{ au=pre; await new Promise((ok,no)=>{ if(au.error) return no(); au.onerror=no; au.play().then(ok,no); setTimeout(no,12000); }); }catch(e){ try{ au&&au.pause(); }catch(_){} au=null; }
  const line={kwai:'Parabéns.',navirx:'Parabéns.',black:'Parabéns.',suri:'Parabéns.',lzin:'Parabéns.',gieny:'Parabéns.',juh:'Parabéns.',moninha:'Parabéns, anão.',marie:'Parabéns.',dreah:'Parabéns.',smoka:'Parabéns.',euros:'Parabéns.',arthur:'Parabéns (da cadeia).'};
  if(window.__alog&&au) __alog(JSON.stringify({ev:'sfx',k:'parabens',t0:0,vol:1}));
  const zoomOn=id=>{ const ex=id==='arthur'?'preso_parabens':'parabens'; Call.set(id,ex); Call.speak(id,true); Call.zoom(id); Call.bubble(id,'PARABÉNS',2200); if(Call.zt){ const b=document.createElement('div'); b.className='bub'; b.textContent=line[id].toUpperCase(); Call.zt.appendChild(b); } };
  const zoomOff=id=>{ Call.speak(id,false); Call.set(id,id==='arthur'?'preso_aplaudindo':'aplaudindo'); };
  if(au){
    // vozes: F F F F M F M M (bicho) M M F M + todos juntos
    const CUES=[[0.35,'suri'],[1.7,'gieny'],[3.0,'juh'],[4.3,'dreah'],[5.4,'black'],[6.6,'marie'],[7.85,'navirx',{from:11.6,len:0.95,rate:0.93}],[8.95,'kwai'],[10.4,'euros'],[11.65,'lzin'],[12.95,'smoka'],[14.25,'moninha'],[15.35,'arthur'],[16.9,'*']];
    let prev=null;
    for(const [t,id,dup] of CUES){ while(au.currentTime<t-0.05&&!au.ended&&!au.paused) await wait(30); if(prev) zoomOff(prev); if(dup){ try{ const d=new Audio(au.src); d.preservesPitch=false; d.mozPreservesPitch=false; d.webkitPreservesPitch=false; d.playbackRate=dup.rate; d.currentTime=dup.from; const v=au.volume; au.volume=0; d.play().catch(()=>{}); setTimeout(()=>{ d.pause(); au.volume=v; },dup.len/dup.rate*1000); }catch(e){} } if(id==='*'){ Call.unzoom(); for(const x of all) Call.set(x,x==='arthur'?'preso_parabens':'parabens'); prev=null; break; } zoomOn(id); prev=id; }
    while(!au.ended&&!au.paused) await wait(100);
    SFX.music('happy');
  } else { SFX.music('happy');
  for(const id of all){ const ex=id==='arthur'?'preso_parabens':'parabens'; Call.set(id,ex); Call.speak(id,true); Call.zoom(id); Call.bubble(id,'PARABÉNS',2200); if(Call.zt){ const b=document.createElement('div'); b.className='bub'; b.textContent=line[id].toUpperCase(); Call.zt.appendChild(b); } Voice.say(id,line[id].replace(/\(.*?\)/,'')); SFX.clap(); SFX.clap(.15); SFX.clap(.3); await wait(1500); Call.speak(id,false); Call.set(id,id==='arthur'?'preso_aplaudindo':'aplaudindo'); } }
  Call.unzoom();
  SFX.applause(4);
  for(const id of all) Call.set(id,id==='arthur'?'preso_aplaudindo':'aplaudindo');
  Call.zoom('lzin'); await S('lzin','parabens','Parabéns.');
  Call.zoom('moninha'); await S('moninha','parabens','Parabéns. Ainda ganho de ti por um.');
  Call.zoom('arthur'); await S('arthur','preso_parabens','Parabéns. (O Arthur foi preso. Ele não se arrepende.)');
  Call.zoom('dreah'); await S('dreah','parabens','Parabéns. E isso aqui não vai pro jornal.');
  Call.set('dart','feliz_chorando'); Call.zoom('dart');
  await S('dart','feliz_chorando','...');
  await S('dart','sorrindo','Obrigado.');
  Call.unzoom(); SFX.applause(5);
  await wait(1500); Call.end(); SFX.stop(); if(au){ try{ au.pause(); }catch(e){} }
  await narr(['A todos os amigos: obrigado.','E esse foi o começo de um dos maiores acontecimentos da humanidade:','a primeira call entre o sertão do Ceará e a Grécia Antiga.'],{big:true});
  await scene('w33',['Uma semana depois, numa calçada de Riacho do Bode.','A pizza de acarajé finalmente existiu. O Kwai pagou a aposta. Ninguém gostou, exceto o Dart.']);
  await scene('w19','FIM');
  hideScene();
  await narr(['DART','uma história do servidor Omigols','Dart · Kwai · Navirx · Black · Suri · Lzin · Gieny · Juh\nMoninha · Marie · Dreah · Smoka · Euros · Arthur (preso)','Obrigado por jogar.']);
}


/* ===================== LIGAÇÃO PRA MÃE ===================== */
async function maeCall(){
  SFX.music('sad'); G.flags.h=0;
  Call.start({channel:'ligação · Mãe',members:[{id:'dart',expr:'celular',cam:'bg_agora'},{id:'socorro',cam:'bg_casa_socorro',expr:'telefone'}],online:[]});
  await S('socorro','neutro',G.flags.contouMae?'...Dart? O Lzin me contou tudo. Fala você agora.':'Alô? Quem é? São três e vinte da manhã...');
  const q=[
   [['"Mãe, sou eu. Eu tô vivo."','"Alô... foi engano."'],0,'socorro','chorando','Meu filho... meu filho!','Engano às três da manhã, com a voz do meu filho?'],
   [['"Eu menti pra todo mundo. Inventei tudo, até os machucados."','"Uns caras me pegaram, mãe, mas eu escapei."'],0,'socorro','chorando','Eu vi o sangue na quinta e fingi que não vi. A culpa é minha também.','Dart. Eu sou sua mãe. Eu sei quando você mente.'],
   [['"Eu achei que ninguém ia sentir minha falta."','"Eu precisava de umas férias, só isso."'],0,'socorro','chorando','Eu acendi uma vela por dia. Seis velas, Dart.','Férias? Seis dias sem saber se meu filho tava vivo?'],
   [['"Eu vou voltar. E vou contar tudo pessoalmente."','"Eu não sei se eu volto."'],0,'socorro','falando','Então volta. Eu faço o cuscuz.','...então não me liga mais até saber.']
  ];
  for(const [opts,good,w,e,okT,badT] of q){ const k=await choose(opts,'O que o Dart diz pra mãe?',{good}); if(k===good){ G.flags.h++; await S(w,e,okT); } else await S(w,'desconfiada',badT); }
  Call.end(); SFX.stop();
  if(G.flags.h>=4) Ach.give('mae');
  if(G.flags.h>=3) await narr(['Ela não perguntou mais nada.','Só disse: "Volta pra casa."']);
  else await narr(['A ligação caiu.','Ou ela desligou. O Dart nunca soube.']);
}

/* ===================== FINAIS ===================== */
function recap(){ const F=G.flags, L=[];
  L.push(F.dreahTV?'Dreah foi pra TV: o aeroporto ficou mais vigiado.':'Sem TV: a Dreah te ajudou pelos registros.');
  L.push(F.inv===3?'Investigação: acertou tudo.':F.inv>=1?`Investigação: acertou ${F.inv} de 3.`:'Investigação: errou o caso.');
  if(F.tonhoPreso!==undefined||F.accuseWrong) L.push(F.accuseWrong?'O Tonho foi acusado injustamente.':'O Tonho não pagou pela mentira do primo.');
  L.push(F.hackOk?'Hack: entrou no servidor e achou as provas.':'Hack: não conseguiu provar nada.');
  if(F.rascunho) L.push('Recuperou o rascunho: sabiam onde era a porta.');
  L.push(F.dm?'Mandou mensagem pro Dart: ele leu na Grécia.':F.expos?'Expôs tudo no #geral: a cidade inteira soube.':F.contouMae?'Contou pra Dona Socorro primeiro.':'Guardou segredo.');
  if(F.verdadeMoninha) L.push('O Dart contou a verdade pra Moninha.');
  L.push(F.stay?'No debate, o Dart não se convenceu e ficou na Grécia.':`No debate, a clareza chegou a ${F.clareza||'?'}%.`);
  if(!F.stay&&F.h!==undefined) L.push(`Na ligação, foi honesto ${F.h} de 4 vezes.`);
  return 'Suas escolhas:\n· '+L.join('\n· '); }
async function endCard(n,name,txt){ Ach.give('final'+n); if(n===1) Ach.give('pizza'); await narr([recap()],{ms:8}); await narr([`FINAL ${n} DE 4`,name,...txt],{big:false}); try{ const s=JSON.parse(localStorage.getItem('dart_end')||'[]'); if(!s.includes(n)){ s.push(n); localStorage.setItem('dart_end',JSON.stringify(s)); } }catch(e){} }
async function chFinal(){
  const p=G.pts;
  if(G.flags.stay&&G.flags.accuseWrong&&!G.flags.hackOk){ await endCaso(); return; }
  if(G.flags.stay){ await endCidade(); return; }
  if((G.flags.h||0)>=3&&p>=6){ await endParabens(); await endCard(1,'PARABÉNS',['Você encontrou o final verdadeiro.']); return; }
  await endVolta();
}
async function endVolta(){
  SFX.music('volta');
  await scene('w04',['Uma semana depois. A rodoviária de Riacho do Bode.','O Dart desceu do ônibus com a mesma mala maior que ele.']);
  await scene('w30','A Dona Socorro já estava na porta. Ninguém falou nada por um tempo.');
  hideScene(); const m=MINI.root(); m.innerHTML=`<div class="npcview"><img class="bgi" src="${A('bg_casa_socorro')}" alt=""><img class="npc" id="npcImg" src="${A('socorro_desconfiada')}" alt=""></div>`;
  await S('socorro','desconfiada','Entra. Tem cuscuz. A gente conversa depois.');
  await S('dart','arrependido','Mãe...');
  await S('socorro','chorando','Depois, Dart. Hoje eu só quero olhar pra você.');
  MINI.close();
  Chat.open('geral'); Members.render(['kwai','navirx','black','suri','lzin','gieny','juh','dart']);
  await Chat.msg('dart','cheguei. desculpa. sério.',{time:'hoje às 19:02'}); await waitClick(1500);
  await Chat.msg('kwai','vc ainda me deve uma pizza de acarajé',{time:'hoje às 19:03'}); await waitClick(1500);
  await Chat.msg('lzin','bem-vindo de volta. a gente conversa no sábado. pessoalmente.',{time:'hoje às 19:10'}); await waitClick(2500);
  SFX.stop();
  await endCard(2,'VOLTA PRA CASA',['O Dart voltou. Mas algumas coisas demoram mais pra voltar do que um ônibus.','Dica: seja honesto com a mãe dele e investigue melhor pra encontrar o final verdadeiro.']);
}
async function endCidade(){
  SFX.music('greek');
  await scene('w29',['O Dart ficou.','Aprendeu grego antigo, perdeu todos os debates pro Sócrates e ganhou todas as partidas de dados do Diógenes.']);
  hideScene();
  Chat.open('geral'); Members.render(['kwai','navirx','black','suri','lzin','gieny','juh']);
  Chat.sys('<b>Dart</b> entrou no servidor. · conectado de: local desconhecido'); await waitClick(1500);
  await Chat.msg('dart','tô bem. não procurem. aqui o tempo não passa. obrigado por tudo.',{type:true,time:'hoje às 00:00'}); await waitClick(2000);
  Chat.sys('<b>Dart</b> saiu do servidor.',true); await waitClick(2500);
  SFX.stop();
  await endCard(3,'A CIDADE DOS QUE NÃO MORRERAM',['Na Grécia Antiga, ninguém morre.','Em Riacho do Bode, uma mãe ainda acende uma vela por dia.','Dica: no debate, escolha as respostas honestas. E deixe os amigos falarem com ele.']);
}
async function endCaso(){
  SFX.music('sad');
  const m=MINI.root(); m.innerHTML=`<div class="npcview"><img class="bgi" src="${A('cam_cela')}" alt="" style="filter:brightness(.5)"><img class="npc" src="${A('tonho_confessando')}" alt=""></div>`;
  await S('tonho','confessando','Era um vídeo! Era só um vídeo! Pergunta pro Zé!');
  MINI.close();
  await narr(['O relatório do Lzin dizia que o Tonho e o Zé pegaram o Dart.','Sem o servidor, ninguém provou o contrário.','O Dart nunca voltou pra explicar.']);
  SFX.stop();
  await endCard(4,'CASO ERRADO',['Às vezes a pior coisa de uma mentira é quem paga por ela.','Dica: confronte o Tonho com as pistas certas antes de acusar.']);
}
/* ===================== fluxo ===================== */
function saveState(i){ try{ localStorage.setItem('dart_state_'+i,JSON.stringify({flags:G.flags,pts:G.pts,clues:MINI.Inv.clues})); }catch(e){} }
function loadState(i){ try{ const s=JSON.parse(localStorage.getItem('dart_state_'+i)||'null'); if(s){ G.flags=s.flags||{}; G.pts=s.pts||0; MINI.Inv.reset(9); (s.clues||[]).forEach(c=>{ MINI.Inv.ids.add(c.id); MINI.Inv.clues.push(c); }); return; } }catch(e){} G.flags={hackOk:1,sabeGrecia:1}; G.pts=6; }
async function play(from,preset){
  G.flags={}; G.pts=0; MINI.Inv.reset(9);
  show('#menu',false); $('#hud').style.display='flex';
  for(let i=from;i<CHAPS.length;i++){ const [n,name,fn]=CHAPS[i]; Save.unlock(i); try{ localStorage.setItem('dart_last',i); }catch(e){} if(i===from&&from>0){ if(preset){ G.flags={...preset.flags}; G.pts=preset.pts; } else loadState(i); } saveState(i); if(name) await title(n,name); await fn(); hideDlg(); Call.end(); MINI.close(); hideScene(); show('#chatView',false); bg(null); }
  Save.unlock(CHAPS.length-1); location.href=location.pathname;
}
const PRESETS={
  bom:{label:'Caminho bom',flags:{hackOk:1,sabeGrecia:1,rascunho:1,dm:1,verdadeMoninha:1,tv:1,dreahAjuda:1},pts:10},
  ruim:{label:'Caminho ruim',flags:{hackOk:0,accuseWrong:1,tonhoPreso:1,dreahTV:1,expos:1},pts:0},
  padrao:{label:'Sem escolhas',flags:{hackOk:1,sabeGrecia:1},pts:6}
};
function startWith(i,preset){ const P=PRESETS[preset]; play(i,{flags:{...P.flags},pts:P.pts}); }
function panel(title,count,tabs,cur,body,onTab){ const p=$('#panel'); p.innerHTML=`<div class="ph"><b>${title}</b><span>${count||''}</span><button class="pbtn alt sm" id="pX">VOLTAR</button></div>${tabs?`<div class="tabs">${tabs.map(t=>`<button class="${t[0]===cur?'on':''}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>`:''}<div class="body">${body}</div>`; show('#panel'); $('#pX').onclick=()=>{ SFX.click(); show('#panel',false); }; p.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ SFX.click(); onTab(b.dataset.t); }); }
function viewer(k,cap){ const v=document.createElement('div'); v.className='viewer noadv'; v.innerHTML=`<div style="text-align:center"><img src="${A(k)}" alt=""><p>${cap||k}</p></div>`; v.onclick=()=>v.remove(); $('#panel').appendChild(v); }
function pageChapters(preset='padrao'){
  const s=Save.get(); const tabs=Object.entries(PRESETS).map(([k,v])=>[k,'Começar com: '+v.label]);
  panel('CAPÍTULOS',TEST?'modo teste: tudo liberado':'',tabs,preset,`<div class="plist">${CHAPS.map((c,i)=>{ const lock=!TEST&&i>s.max; return `<button class="pitem ${lock?'lock':''}" data-i="${i}" ${lock?'disabled':''}><img src="${A(CHAPIMG[i]||'bg_inicio')}" alt=""><div><b>${c[0]} · ${c[1]}</b>${CHAPDESC[i]||''}</div><span class="go">JOGAR</span></button>`; }).join('')}</div>`,t=>pageChapters(t));
  $('#panel').querySelectorAll('.pitem[data-i]').forEach(b=>b.onclick=()=>{ SFX.click(); show('#panel',false); startWith(+b.dataset.i,preset); });
}
const CHAPIMG=['cam_dart','w02','cam_smoka','bg_praca','w14','w15','w05','w21','w09','w11','w19'];
const CHAPDESC=['A call, o caos e a mensagem.','Corrida pelas ruas do sertão.','O velório no Discord e a decisão do Lzin.','Investigação com tempo, quarto do Dart e acusação.','Quadro de pistas da Juh.','Perfil, senha, rastreio, rascunho e decisão.','Banheiro e aeroporto: batatinha frita 1, 2, 3.','Moninha, Marie, duelo de implicância e Arthur.','Debate meme com os filósofos.','A call da volta e a ligação pra mãe.','O final, conforme as escolhas.'];
const ENDS=[
 [1,'PARABÉNS','O final verdadeiro: todo mundo no canal de voz.','w19',{stay:false,h:4},10],
 [2,'VOLTA PRA CASA','Ele volta, mas fica tudo estremecido.','w04',{stay:false,h:1},2],
 [3,'A CIDADE DOS QUE NÃO MORRERAM','O Dart fica na Grécia.','w08',{stay:true,hackOk:1},4],
 [4,'CASO ERRADO','O Tonho preso e o Dart nunca volta.','w13',{stay:true,accuseWrong:1,hackOk:0},0]
];
function pageEnds(){
  let got=[]; try{ got=JSON.parse(localStorage.getItem('dart_end')||'[]'); }catch(e){}
  panel('FINAIS',`${got.length} de 4 encontrados`,null,null,`<div class="plist">${ENDS.map(e=>{ const lock=!TEST&&!got.includes(e[0]); return `<button class="pitem ${lock?'lock':''}" data-e="${e[0]}" ${lock?'disabled':''}><img src="${A(e[3])}" alt=""><div><b>FINAL ${e[0]} · ${lock?'???':e[1]}</b>${lock?'Ainda não encontrado.':e[2]}</div><span class="go">VER</span></button>`; }).join('')}</div><p class="credits" style="margin-top:16px">Como chegar:\n1 · Investigue bem, recupere o rascunho, mande mensagem pro Dart, vá bem no debate e seja honesto com a mãe.\n2 · Volte da Grécia, mas minta ou hesite na ligação.\n3 · Perca rodadas do debate (escolha respostas defensivas).\n4 · Acuse sequestro, falhe no hack e deixe o Dart ficar na Grécia.</p>`);
  $('#panel').querySelectorAll('[data-e]').forEach(b=>b.onclick=async()=>{ SFX.click(); const e=ENDS.find(x=>x[0]===+b.dataset.e); show('#panel',false); show('#menu',false); $('#hud').style.display='flex'; G.flags={...e[4]}; G.pts=e[5]; await chFinal(); location.href=location.pathname; });
}
function pageAch(cat='all'){
  const a=Ach.get(); const n=ACH.filter(x=>a[x[0]]).length; const cats=[['all','Todas'],['historia','História'],['finais','Finais'],['segredos','Segredos']];
  const list=ACH.filter(x=>cat==='all'||x[3]===cat);
  panel('CONQUISTAS',`${n} / ${ACH.length}`,cats,cat,`<div class="plist">${list.map(x=>{ const ok=a[x[0]]; const show_=ok||TEST; return `<div class="pitem ${ok?'':'lock'}"><img src="${A(x[4])}" alt=""><div><b>${show_?x[1]:'???'}</b>${show_?x[2]:'Segredo.'}${ok?'':' <i style="color:#e8c46a">(não conseguida)</i>'}</div></div>`; }).join('')}</div>`,t=>pageAch(t));
}
const GALCATS=[['cenas','Cenas',k=>/^w\d/.test(k)],['lugares','Lugares',k=>/^(bg_|cam_)/.test(k)],['amigos','Amigos',k=>/^(dart|kwai|navirx|black|suri|lzin|gieny|juh)_/.test(k)],['lisboa','Lisboa e cia',k=>/^(moninha|marie|arthur|dreah|smoka|euros|av_)/.test(k)],['cidade','Riacho do Bode',k=>/^(socorro|vozefa|tonho|raimundo|cicero|lucia|ze|seguranca|reporter)_/.test(k)],['grecia','Grécia',k=>/^(socrates|platao|aristoteles|diogenes|coruja|ag_)/.test(k)],['itens','Itens',k=>/^(it_|ob_|hk_|ic_|ui_|run_)/.test(k)]];
function pageGal(cat='cenas'){
  const c=GALCATS.find(x=>x[0]===cat); const keys=(window.ASSETS||[]).filter(c[2]);
  panel('GALERIA',`${keys.length} imagens`,GALCATS.map(x=>[x[0],x[1]]),cat,`<div class="ggrid">${keys.map(k=>`<button data-k="${k}" title="${k}"><img src="${A(k)}" alt="" loading="lazy"></button>`).join('')}</div>`,t=>pageGal(t));
  $('#panel').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>viewer(b.dataset.k,b.dataset.k.replace(/_/g,' ')));
}
function pageCred(){ panel('CRÉDITOS','',null,null,`<div class="credits">DART
Uma história do servidor Omigols.

Elenco: Dart · Kwai · Navirx · Black · Suri · Lzin · Gieny · Juh · Moninha · Marie · Dreah · Smoka · Euros · Arthur (preso)
Riacho do Bode: Dona Socorro · Vó Zefa · Primo Tonho · Zé · Seu Raimundo · Cícero · Dona Lúcia
Grécia: Sócrates · Platão · Aristóteles · Diógenes · a coruja

Imagens geradas pelo grupo. Músicas e efeitos sem direitos autorais.
Nenhuma pizza de acarajé foi ferida na produção deste jogo.</div>`); }
function pagePass(){ panel('SENHA','',null,null,`<div class="sbox"><p>Fale a senha.</p><input id="sIn" maxlength="24" autocomplete="off" spellcheck="false"><button class="pbtn sm" id="sGo">OK</button><p id="sMsg"></p><p style="font-size:18px;color:#777">Modo teste atual: ${TEST?'LIGADO (tudo liberado)':'desligado'}</p></div>`);
  const go=()=>{ const v=$('#sIn').value.trim().toLowerCase().replace(/\s/g,''); if(v==='pizzadeacaraje'){ try{ localStorage.setItem('dart_test','1'); }catch(e){} $('#sMsg').textContent='Tudo liberado. Recarregando...'; SFX.ok(); setTimeout(()=>location.reload(),900); } else if(v==='bloquear'){ try{ localStorage.setItem('dart_test','0'); }catch(e){} $('#sMsg').textContent='Modo teste desligado. Recarregando...'; setTimeout(()=>location.reload(),900); } else { $('#sMsg').textContent='Nada acontece.'; SFX.bad(); } };
  $('#sGo').onclick=go; $('#sIn').onkeydown=e=>{ e.stopPropagation(); if(e.key==='Enter') go(); }; setTimeout(()=>$('#sIn').focus(),50); }
const MINIS=[
 ['Corrida','A fuga pelas ruas do sertão.','w02',async()=>{ let r; do{ r=await MINI.runner(); MINI.close(); await narr([r.win?`Escapou! Itens: ${r.score}`:'Os capangas te alcançaram.']); }while(!r.win); }],
 ['Investigação','O dia do Lzin em Riacho do Bode, com acusação no final.','bg_praca',async()=>{ await chDetetive(); }],
 ['Quarto do Dart','Clicar nos objetos do quarto.','cam_dart',async()=>{ MINI.Inv.reset(9); await quarto(); MINI.close(); }],
 ['Quadro de pistas','Ligar as pistas às conclusões (com todas as pistas).','w14',async()=>{ MINI.Inv.reset(9); Object.keys(CLUE).forEach(id=>{ MINI.Inv.ids.add(id); MINI.Inv.clues.push({id,t:CLUE[id]}); }); await chEquipe(); }],
 ['Hack completo','Perfil, senha, servidor com rastreio, rascunho e decisão.','w15',async()=>{ MINI.Inv.reset(9); await chHack(); }],
 ['Rascunho apagado','Só o quebra-cabeça de montar a mensagem.','bg_hack',async()=>{ await MINI.order(['Lzin,','se alguém descobrir','vai ser tu.','A porta é na escada norte','da Acrópole, meia-noite.','Não fala pra minha mãe','antes de eu voltar.','Se eu voltar.'],'RECUPERAR O RASCUNHO APAGADO · clique nos pedaços na ordem certa'); MINI.close(); }],
 ['Aeroporto','Batatinha frita 1, 2, 3 com o segurança e as câmeras.','w05',async()=>{ await aeroporto(); }],
 ['Duelo da Moninha','Duelo de implicância em Lisboa.','bg_jogo',async()=>{ const [a,b]=await duelo(); MINI.close(); await narr([`Moral final: Dart ${a} x ${b} Moninha`]); }],
 ['Debate na Ágora','Os quatro filósofos.','w09',async()=>{ await ch7(); }],
 ['Ligação pra mãe','A conversa com a Dona Socorro.','bg_casa_socorro',async()=>{ await maeCall(); }],
 ['Budegas News','A reportagem do incêndio em Lisboa (cena).','it_tv_incendio',async()=>{ await newsCast(); }]
];
function pageMinis(){
  panel('MINIGAMES','jogue só a parte que quer testar',null,null,`<div class="plist">${MINIS.map((m,i)=>`<button class="pitem" data-m="${i}"><img src="${A(m[2])}" alt=""><div><b>${m[0]}</b>${m[1]}</div><span class="go">JOGAR</span></button>`).join('')}</div>`);
  $('#panel').querySelectorAll('[data-m]').forEach(b=>b.onclick=async()=>{ SFX.click(); show('#panel',false); show('#menu',false); $('#hud').style.display='flex'; G.flags={...PRESETS.padrao.flags}; G.pts=6; const m=MINIS[+b.dataset.m]; $('#hudChap').textContent='MINIGAME · '+m[0].toUpperCase(); $('#hudChap').style.display='inline-block'; await m[3](); hideDlg(); Call.end(); MINI.close(); hideScene(); location.href=location.pathname; });
}
function menu(){
  show('#menu'); show('#testTag',TEST);
  try{ const e=JSON.parse(localStorage.getItem('dart_end')||'[]'); if(e.length) $('#mhint').innerHTML=`Finais encontrados: ${e.length} de 4 · Clique, toque ou ESPAÇO para avançar.<br>Contém temas sensíveis: violência e autolesão.`; }catch(err){}
  document.addEventListener('pointerdown',()=>{ if(!$('#menu').classList.contains('hidden')&&!G.menuMus){ G.menuMus=1; SFX.music('menu'); } },{once:true}); $('#hudChap').style.display='none';
  let last=null; try{ last=localStorage.getItem('dart_last'); }catch(e){} $('#btnCont').disabled=last===null; if(last===null) $('#btnCont').style.opacity=.4;
  $('#btnNew').onclick=()=>{ SFX.resume(); SFX.click(); play(0); };
  $('#btnCont').onclick=()=>{ if(last===null) return; SFX.resume(); SFX.click(); play(+last); };
  $('#btnChapters').onclick=()=>{ SFX.resume(); SFX.click(); pageChapters(); };
  $('#btnEnds').onclick=()=>{ SFX.resume(); SFX.click(); pageEnds(); };
  $('#btnMinis').onclick=()=>{ SFX.resume(); SFX.click(); pageMinis(); };
  $('#btnAch').onclick=()=>{ SFX.resume(); SFX.click(); pageAch(); };
  $('#btnGal').onclick=()=>{ SFX.resume(); SFX.click(); pageGal(); };
  $('#btnCred').onclick=()=>{ SFX.resume(); SFX.click(); pageCred(); };
  $('#btnPass').onclick=()=>{ SFX.resume(); SFX.click(); pagePass(); };
  $('#btnFs').onclick=()=>{ try{ document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}); }catch(e){} };
}
$('#btnMute').onclick=()=>{ const m=SFX.toggle(); $('#btnMute').textContent=m?'MUDO':'SOM'; if(m) Voice.stop(); };
$('#btnMenu').onclick=()=>{ location.href=location.pathname; };
(async()=>{ await preload(['bg_inicio','ui_logo','ui_omigols','cam_dart','cam_kwai','cam_navirx','cam_black','cam_suri','dart_neutro','kwai_neutro','navirx_neutro','black_neutro','suri_neutro']); show('#loading',false); $('#hud').style.display='none'; menu(); const h=location.hash.match(/^#cap(\d+)$/); if(h) play(+h[1]); preload((window.ASSETS||[]).filter(k=>/^(w\d|bg_|cam_)/.test(k))); })();

async function aeroporto(){
  const tvEvent={at:2,fn:async()=>{
    MINI.root; const tv=document.createElement('img'); tv.src=A('it_tv'); tv.style.cssText='position:absolute;left:50%;top:40px;width:560px;transform:translateX(-50%);z-index:8'; $('#mini').appendChild(tv);
    if(G.flags.dreahTV) await S('dreah','reporter','Aqui é Dreah, direto de Riacho do Bode. O jovem conhecido como Dart segue desaparecido. A mãe dele fez um apelo.',{name:'Dreah (TV)'}); else await S('reporter','falando','No interior do Ceará, uma mãe procura o filho desaparecido desde sexta.',{name:'Telejornal'});
    tv.style.opacity=.25; await S('socorro','chorando','Meu filho... se você tá vendo isso, só me liga. Eu não quero saber de nada. Só liga.',{name:'Dona Socorro (TV)'});
    const k=await choose(['Parar e olhar a TV','Seguir em frente sem olhar'],'A mãe dele está na TV.',{good:0});
    G.flags.tv=k===0; if(k===0) Ach.give('tv');
    if(k===0){ await S('dart','tosco_bigode','(As mãos dele tremeram tanto que o bigode quase caiu.)',{name:'Dart'}); } else { await S('dart','tosco_andando','(Ele não olhou. Quem tem medo de ver já sabe o que vai sentir.)',{name:'Dart'}); }
    tv.remove(); }};
  const hard=G.flags.dreahTV?1:0;
  await MINI.sneak([
    {name:'DESEMBARQUE',bg:'bg_desembarque',path:[[200,715,1.05],[420,610,.85],[600,500,.62],[680,450,.5]],watch:[{type:'guard',x:1040,y:445,s:.55,look:[1.6-hard*.3,2.4],away:[2.2,3.8]}]},
    {name:'CHECK-IN',bg:'bg_checkin',path:[[40,650,.95],[380,565,.8],[720,475,.6],[1000,445,.5]],watch:[{type:'cam',x:640,y:40,look:[1.4,2.2],away:[1.8-hard*.4,3.2]}]},
    {name:'CORREDOR DAS TVs',bg:'bg_corredor',path:[[470,718,1.1],[580,620,.85],[650,545,.62],[690,505,.5]],watch:[{type:'guard',x:780,y:560,s:.62,look:[1.4,2.4],away:[1.8-hard*.3,3.4]}],event:tvEvent},
    {name:'RAIO-X',bg:'bg_raiox',path:[[80,718,1.05],[720,718,1.05],[940,650,.9],[1140,615,.82]],watch:[{type:'guard',x:780,y:470,s:.6,look:[1.4,2.2],away:[2,3.4]},{type:'cam',x:500,y:40,look:[1.2,2],away:[2.4,4]}]}
  ]);
}

async function duelo(){
  hideDlg(); SFX.music('game');
  const mj=MINI.root(); mj.innerHTML=`<img src="${A('bg_jogo')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.7)" alt=""><img src="${A('av_dart')}" style="position:absolute;left:120px;bottom:180px;height:300px" alt=""><img src="${A('av_moninha')}" style="position:absolute;right:120px;bottom:180px;height:300px;transform:scaleX(-1)" alt=""><div class="score" id="duel">MORAL · DART 0 x 0 MONINHA</div>`;
  let pd=0, pm=0; const upd=()=>{ const e=$('#duel'); if(e) e.textContent=`MORAL · DART ${pd} x ${pm} MONINHA`; };
  const R=[
   ['Jogas tão mal que o teu boneco pediu transferência de conta.',['Pelo menos o meu boneco não fala "autocarro".','Ah é? E daí?','Ai, que maldade.'],0],
   ['No Brasil vocês chamam isso de mira? Aqui chamamos de decoração.',['Tu é chata.','Vocês chamam celular de "telemóvel" e querem falar de alguma coisa?','Para, por favor.'],1],
   ['És tão baixo que o teu respawn é no rodapé.',['Isso é preconceito com gente de 1 metro.','...','E tu és tão catarrenta que o teu respawn vem com lenço.'],2],
   ['Admite: vieste a Portugal só pra perder pra mim.',['Vim pra Grécia. Tu é só a escala.','Sim.','Não.'],0],
   ['Última: o teu headshot é tão raro que devia estar num museu.',['Igual ao teu bom-dia: ninguém nunca viu.','Tu também não acerta nada.','Desisto.'],0]
  ];
  for(const [prov,ops,good] of R){
    await S('moninha','implicando',prov);
    const k=await choose(ops,'Responde à altura (pouca altura, mas responde)',{good});
    if(k===good){ pd++; SFX.fx('sfx_tiro_jogo',0,.6); flash(false,80); upd(); await S('marie','rindo',['Ui! Ele respondeu à altura. Pouca altura, mas respondeu.','KKKKK essa doeu. Moninha, levanta.','Headshot verbal.','Ela vai lembrar disso no casamento dela.','O baixinho tem munição!'][pd%5]); }
    else { pm++; SFX.hit(); flash(true,80); upd(); await S('marie','implicando',['Fraquinho.','Isso foi uma resposta ou um suspiro?','Moninha 1, dignidade do Dart 0.','Até o Arthur responde melhor que isso.'][pm%4]); }
  }
  return [pd,pm];
}

/* ===================== BUDEGAS NEWS ===================== */
async function newsCast(){
  const has=k=>HAS.has(k); const K=(...ks)=>ks.find(has);
  SFX.stop(); SFX.fx('sfx_titulo',0,.6);
  await scene(has('w34')?'w34':'w10',has('w34')?['Uma taberna da Grécia Antiga. Uma televisão de tubo em cima de um barril.','"Trouxe da última vez que fui pro futuro", disse o Diógenes. Ninguém perguntou mais nada.']:['O celular rachado do Dart acendeu com uma transmissão de Portugal.']);
  hideScene();
  const m=MINI.root();
  m.innerHTML=`<img src="${A(K('w34','bg_agora'))}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.3) blur(2px)" alt="">
  <div class="tvbox"><div class="tvscr"><img id="nwBg" src="${A(K('news_rua_incendio','bg_rua_moninha'))}" alt=""><div class="fire"></div><img id="nwP" alt="">
  <div class="nlogo">${has('budegas_logo')?`<img src="${A('budegas_logo')}" alt="">`:'<b>BUDEGAS</b> NEWS'}</div><div class="live">● AO VIVO · LISBOA</div>
  <div class="lt"><b id="ltN"></b><span id="ltT"></span></div><div class="tick"><span>PLANTÃO BUDEGAS · CASA PEGA FOGO EM LISBOA · SUSPEITO É UM GATO · GATO NEGA E DIZ QUE "APRESENTOU O FOGO À CASA" · POLÍCIA NUNCA ALGEMOU UMA PATA ANTES · PIZZA DE ACARAJÉ: CRIME OU CULINÁRIA? DEBATE AO VIVO DEPOIS DO INTERVALO ·</span></div></div>
  ${has('tv_crt')?`<img class="tvframe" src="${A('tv_crt')}" alt="">`:''}</div>`;
  const NS=async(who,keys,title,text,opt={})=>{ const k=K(...keys); const im=$('#nwP'); if(k){ im.src=A(k); im.style.display='block'; } else im.style.display='none'; $('#ltN').textContent=CH[who].n.toUpperCase(); $('#ltT').textContent=title; await S(who,keys[0].split('_').slice(1).join('_')||'neutro',text,opt); };
  const D=['dreah_reporter_noite','dreah_reporter'], A_=['arthur_algemado','arthur_neutro'], M=['moninha_furiosa','moninha_irritada'], L=['lobo_falando','lobo_neutro'], LE=['lobo_explicando','lobo_falando','lobo_neutro'], LI=['lobo_incredulo','lobo_neutro'], LB=['lobo_bravo','lobo_neutro'];
  SFX.fx('sfx_fogo',0,.5);
  if(HAS.has('news_estudio')){ $('#nwBg').src=A('news_estudio'); $('#nwP').style.display='none'; $('#ltN').textContent='PLANTÃO'; $('#ltT').textContent='urgente de Lisboa'; SFX.fx('sfx_titulo',0,.5); await S('reporter','seria','Boa noite. Interrompemos a programação para um plantão urgente. Uma casa pegou fogo em Lisboa e o suspeito é... um gato. Vamos ao vivo com a nossa enviada especial.',{name:'Âncora · Budegas News'}); $('#nwBg').src=A(HAS.has('news_rua_incendio')?'news_rua_incendio':'bg_rua_moninha'); }
  await NS('dreah',D,'repórter enviada especial','Boa noite! Eu estou aqui em Lisboa, onde há poucas horas uma casa pegou fogo de forma, no mínimo, suspeita. Ao meu lado, o principal suspeito.');
  await NS('dreah',D,'repórter enviada especial','Senhor Arthur. O senhor colocou fogo na casa?');
  await NS('arthur',A_,'suspeito · gato','Eu não coloquei fogo em nada. Eu apresentei o fogo à casa. Eles se gostaram.');
  await NS('moninha',M,'dona da casa (ex-casa)','ME SOLTA! ME DEIXA SÓ UM MINUTO COM ESSE GATO!');
  await NS('dreah',D,'repórter enviada especial','A senhora é a dona da casa?');
  await NS('moninha',M,'dona da casa (ex-casa)','ERA! ERA DONA! AGORA É UMA CHURRASQUEIRA COM AZULEJO!');
  await NS('arthur',A_,'suspeito · gato','Eu avisei que era presente, chefe.');
  await NS('moninha',M,'dona da casa (ex-casa)','PRESENTE?! TU DESTE-ME UM INCÊNDIO DE PRESENTE!');
  await NS('dreah',D,'repórter enviada especial','Vamos ouvir a polícia. Inspetor Lobo, o que se sabe até agora?');
  await NS('lobo',L,'polícia de Lisboa','Nós sabemos que o suspeito é um gato. Sabemos que ele tinha um galão. E sabemos que ele não tem NIF, nem CPF, nem vergonha.');
  if(G.flags.galao){
    await NS('lobo',LE,'polícia de Lisboa','Correção: ele tinha DOIS galões. Testemunhas dizem que um baixinho de bigode tirou o primeiro dele. O gato foi em casa e voltou com outro.');
    await NS('moninha',M,'dona da casa (ex-casa)','BAIXINHO DE BIGODE?! ...DART?!');
  }
  await NS('dreah',D,'repórter enviada especial','E como é que um gato comprou gasolina, inspetor?');
  await NS('lobo',LE,'polícia de Lisboa','Pagou em dinheiro vivo. O frentista disse que achou que era um cliente normal. Só um pouco mais peludo.');
  await NS('dreah',D,'repórter enviada especial','Isso é inacreditável.');
  await NS('lobo',LI,'polícia de Lisboa','Minha senhora, em vinte anos de polícia eu nunca algemei uma pata. Hoje eu algemei quatro.');
  await NS('dreah',D,'repórter enviada especial','Senhor Arthur, quer mandar um recado?');
  await NS('arthur',A_,'suspeito · gato','Quero. Dart, se tu estiver vendo: tu tinha razão. Era pra ela.');
  await NS('moninha',M,'dona da casa (ex-casa)','O DART SABIA?! ANÃO, EU VOU TE ENCONTRAR NA GRÉCIA!');
  await NS('lobo',LB,'polícia de Lisboa','A senhora acalme-se ou vai sair daqui algemada junto com o gato!');
  await NS('dreah',D,'repórter enviada especial','Direto de Lisboa, para a Budegas News. Dreah.');
  hideDlg(); SFX.fx('sfx_titulo',0,.5); await wait(600);
  await S('diogenes','gargalhando','Esse gato é mais cínico que eu. Respeito. Quero ele no meu barril.');
  await S('dart','grecia_neutro',G.flags.galao?'...eu tirei o galão dele. Ele tinha outro em casa.':'...eu sabia. Eu SABIA.');
  await S('dart','grecia_falando','E a Moninha vai me matar.');
  await S('diogenes','debochando','Pelo menos alguém vai sentir tua falta.');
  MINI.close();
}
