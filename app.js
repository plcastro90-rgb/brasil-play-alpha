<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FORJA Academia | Treino e dieta feitos para você</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800&family=Barlow:wght@400;500;600&display=swap">
<style>
:root{--bg:#0c0a1d;--panel:#15122e;--line:#2b2552;--txt:#ece9ff;--mut:#9a95c4;--pink:#ff3d81;--cyan:#35e0ff;--r:14px}
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--txt);font:16px/1.55 Barlow,system-ui,sans-serif;min-height:100vh}
h1,h2,h3{font-family:'Barlow Condensed',Impact,sans-serif;line-height:1.05;letter-spacing:.01em}
h1{font-size:clamp(3rem,9vw,6.2rem);font-weight:800;text-transform:uppercase}
h2{font-size:2rem;font-weight:800}h3{font-size:1.35rem;font-weight:600}
p{max-width:62ch}
header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 5vw;border-bottom:1px solid var(--line);position:sticky;top:0;background:#0c0a1dee;backdrop-filter:blur(8px);z-index:5}
.logo{font:800 1.7rem 'Barlow Condensed';letter-spacing:.06em;color:var(--txt);text-shadow:0 0 14px var(--pink)}
.logo i{color:var(--pink);font-style:normal}
button,.btn{font:600 1rem Barlow;cursor:pointer;border-radius:10px;border:1px solid var(--pink);background:transparent;color:var(--txt);padding:10px 18px;box-shadow:0 0 14px #ff3d8155,inset 0 0 10px #ff3d8133;transition:box-shadow .2s,transform .1s}
button:hover{box-shadow:0 0 26px #ff3d81aa,inset 0 0 14px #ff3d8155}
button:active{transform:translateY(1px)}
button.solid{background:var(--pink);color:#fff}
button.ghost{border-color:var(--line);box-shadow:none}
button.cy{border-color:var(--cyan);box-shadow:0 0 14px #35e0ff55}
:focus-visible{outline:2px solid var(--cyan);outline-offset:2px}
.hero{min-height:84vh;display:grid;align-items:center;padding:8vh 5vw;position:relative;overflow:hidden;
background:linear-gradient(90deg,#0c0a1d 35%,#0c0a1d99),var(--hero,none),radial-gradient(circle at 80% 40%,#3b1a6b,#0c0a1d 65%)}
.hero svg{position:absolute;right:-4vw;top:50%;transform:translateY(-50%);width:min(60vw,720px);opacity:.9;filter:drop-shadow(0 0 22px #ff3d81aa)}
.hero>div{position:relative;max-width:760px}
.hero p{margin:20px 0 28px;color:var(--mut);font-size:1.15rem}
.grid{display:grid;gap:20px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.sec{padding:60px 5vw}
.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:22px;box-shadow:0 0 0 1px #35e0ff11,0 0 22px #35e0ff22}
.card.pk{border-color:#ff3d8188;box-shadow:0 0 24px #ff3d8133}
.card h3{margin-bottom:6px}.card p{color:var(--mut)}
.photo{height:150px;border-radius:10px;margin-bottom:14px;background:var(--img,none) center/cover,linear-gradient(135deg,#3b1a6b,#ff3d81 140%);border:1px solid var(--line)}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}
.tabs button.on{background:#ff3d8122;box-shadow:0 0 22px #ff3d81aa}
form{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));align-items:end}
label{display:grid;gap:5px;color:var(--mut);font-size:.9rem}
select,input,textarea{font:inherit;color:var(--txt);background:#0c0a1d;border:1px solid var(--line);border-radius:9px;padding:10px}
select:focus,input:focus,textarea:focus{border-color:var(--cyan);box-shadow:0 0 12px #35e0ff66;outline:0}
.wrap{padding:30px 5vw;max-width:1150px;margin:auto}
.out{margin-top:26px;display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr))}
ul{list-style:none;padding:0}
li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--line)}
li:last-child{border:0}li b{font-weight:500}li span{color:var(--cyan);white-space:nowrap}
.kpi{display:flex;gap:26px;flex-wrap:wrap;margin-top:6px}.kpi div{font:800 2.2rem 'Barlow Condensed'}.kpi small{display:block;font:400 .85rem Barlow;color:var(--mut)}
.note{color:var(--mut);font-size:.85rem;margin-top:18px}
.hide{display:none!important}
.user{display:flex;align-items:center;gap:10px}.user img{width:34px;height:34px;border-radius:50%;border:2px solid var(--cyan);box-shadow:0 0 10px var(--cyan)}
.err{color:#ff8aa8;margin-top:10px;font-size:.9rem}
footer{padding:30px 5vw;color:var(--mut);border-top:1px solid var(--line);font-size:.85rem}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
</head>
<body>
<header>
<div class="logo">FOR<i>J</i>A</div>
<div class="user hide" id="userbox"><img id="avatar" alt=""><span id="uname"></span><button class="ghost" id="logout">Sair</button></div>
<button class="solid" id="login">Entrar com Google</button>
</header>

<main id="home">
<section class="hero">
<svg viewBox="0 0 600 300" fill="none" stroke="#35e0ff" stroke-width="6" stroke-linecap="round" aria-hidden="true">
<line x1="60" y1="150" x2="540" y2="150" stroke="#ece9ff"/>
<rect x="110" y="60" width="38" height="180" rx="8" stroke="#ff3d81"/><rect x="152" y="85" width="30" height="130" rx="8"/>
<rect x="452" y="60" width="38" height="180" rx="8" stroke="#ff3d81"/><rect x="418" y="85" width="30" height="130" rx="8"/>
<rect x="40" y="120" width="30" height="60" rx="6"/><rect x="530" y="120" width="30" height="60" rx="6"/>
</svg>
<div>
<h1>Seu treino.<br>Sua dieta.<br>Seu ritmo.</h1>
<p>Responda duas perguntas rápidas e receba uma planilha de treino e um plano alimentar montados para o seu corpo, sua rotina e seu objetivo. Depois registre sua evolução e acompanhe tudo em um só lugar.</p>
<button class="solid" id="login2">Começar com minha conta Google</button>
<div class="err" id="err"></div>
</div>
</section>
<section class="sec grid">
<div class="card pk"><div class="photo" style="--img:url('images/treino.jpg')"></div><h3>Treino sob medida</h3><p>Divisão semanal, séries e repetições ajustadas ao seu nível, local de treino e limitações.</p></div>
<div class="card"><div class="photo" style="--img:url('images/dieta.jpg')"></div><h3>Dieta calculada</h3><p>Calorias e macros calculados com seus dados, distribuídos nas refeições que cabem no seu dia.</p></div>
<div class="card pk"><div class="photo" style="--img:url('images/resultados.jpg')"></div><h3>Resultados que aparecem</h3><p>Poste peso, cargas e observações e veja o gráfico da sua evolução crescer.</p></div>
</section>
</main>

<main id="app" class="wrap hide">
<div class="tabs" role="tablist">
<button data-t="treino" class="on">Meu treino</button>
<button data-t="dieta">Minha dieta</button>
<button data-t="result">Resultados</button>
</div>

<section id="treino" class="card pk">
<h2>Questionário de treino</h2><p class="note" style="margin:6px 0 16px">Sem dor, sem treino. Mas com dor no joelho, treino adaptado.</p>
<form id="fT">
<label>Objetivo<select name="obj"><option value="hip">Ganhar massa muscular</option><option value="emag">Emagrecer</option><option value="for">Ganhar força</option></select></label>
<label>Nível<select name="niv"><option value="0">Iniciante</option><option value="1">Intermediário</option><option value="2">Avançado</option></select></label>
<label>Dias por semana<select name="dias"><option>2</option><option selected>3</option><option>4</option><option>5</option><option>6</option></select></label>
<label>Local<select name="loc"><option value="gym">Academia</option><option value="home">Em casa</option></select></label>
<label>Tempo por treino<select name="tmp"><option value="3">30 min</option><option value="4" selected>45 min</option><option value="5">60 min ou mais</option></select></label>
<label>Limitação<select name="lim"><option value="">Nenhuma</option><option value="joelho">Joelho</option><option value="ombro">Ombro</option><option value="lombar">Lombar</option></select></label>
<button class="solid">Gerar meu treino</button>
</form>
<div class="out" id="oT"></div>
</section>

<section id="dieta" class="card hide">
<h2>Questionário de dieta</h2><p class="note" style="margin:6px 0 16px">Usamos a fórmula de Mifflin-St Jeor para estimar seu gasto diário.</p>
<form id="fD">
<label>Sexo<select name="sex"><option value="m">Masculino</option><option value="f">Feminino</option></select></label>
<label>Idade<input name="idade" type="number" min="14" max="90" value="25" required></label>
<label>Peso (kg)<input name="peso" type="number" min="35" max="250" step="0.1" value="75" required></label>
<label>Altura (cm)<input name="alt" type="number" min="130" max="230" value="175" required></label>
<label>Atividade no dia a dia<select name="atv"><option value="1.2">Sedentário</option><option value="1.375" selected>Leve (1 a 3 treinos)</option><option value="1.55">Moderada (3 a 5 treinos)</option><option value="1.725">Alta (6 a 7 treinos)</option></select></label>
<label>Objetivo<select name="obj"><option value="300">Ganhar massa</option><option value="-400">Emagrecer</option><option value="0">Manter o peso</option></select></label>
<label>Refeições por dia<select name="ref"><option>3</option><option>4</option><option selected>5</option><option>6</option></select></label>
<label>Restrição alimentar<select name="res"><option value="">Nenhuma</option><option value="veg">Vegetariano</option><option value="lac">Sem lactose</option><option value="glu">Sem glúten</option></select></label>
<button class="solid">Gerar minha dieta</button>
</form>
<div id="oD"></div>
</section>

<section id="result" class="card hide">
<h2>Postar resultado</h2>
<form id="fR" style="margin:14px 0">
<label>Peso (kg)<input name="p" type="number" step="0.1" min="30" max="300" required></label>
<label>Exercício e carga (opcional)<input name="c" maxlength="80" placeholder="Supino 60 kg x 8"></label>
<label>Como foi a semana?<input name="n" maxlength="140"></label>
<button class="solid">Publicar</button>
</form>
<div id="chart"></div><ul id="feed"></ul>
</section>
</main>

<footer>FORJA Academia. Os planos são estimativas gerais e não substituem avaliação de um profissional de educação física ou nutricionista.</footer>

<script type="module">
/* ====== 1) CONFIGURAÇÃO DO FIREBASE (login real do Google) ======
   Crie o projeto em console.firebase.google.com, ative Authentication > Google
   e cole abaixo o objeto firebaseConfig do app web. Depois adicione seu domínio
   (usuario.github.io) em Authentication > Configurações > Domínios autorizados. */
const firebaseConfig = {apiKey:"",authDomain:"",projectId:"",appId:""};
/* =============================================================== */

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let user=null,auth=null,api=null;
const configured=!!firebaseConfig.apiKey;

async function boot(){
 if(configured){
  try{
   const A=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
   api=await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
   auth=api.getAuth(A.initializeApp(firebaseConfig));
   api.onAuthStateChanged(auth,u=>setUser(u?{id:u.uid,name:u.displayName||u.email,photo:u.photoURL}:null));
  }catch(e){$('#err').textContent="Não foi possível carregar o login do Google. Verifique sua conexão."}
 }else{
  const d=localStorage.getItem('forja:demo');setUser(d?JSON.parse(d):null);
 }
}
async function login(){
 $('#err').textContent='';
 if(!configured){
  const u={id:'demo',name:'Modo demonstração',photo:''};localStorage.setItem('forja:demo',JSON.stringify(u));setUser(u);return;
 }
 try{await api.signInWithPopup(auth,new api.GoogleAuthProvider())}
 catch(e){$('#err').textContent="Login cancelado ou domínio não autorizado no Firebase. Confira os Domínios autorizados."}
}
async function logout(){if(configured&&auth)await api.signOut(auth);else{localStorage.removeItem('forja:demo');setUser(null)}}
$('#login').onclick=$('#login2').onclick=login;$('#logout').onclick=logout;

function setUser(u){
 user=u;const on=!!u;
 $('#home').classList.toggle('hide',on);$('#app').classList.toggle('hide',!on);
 $('#userbox').classList.toggle('hide',!on);$('#login').classList.toggle('hide',on);
 if(on){$('#uname').textContent=u.name;const a=$('#avatar');a.src=u.photo||'';a.classList.toggle('hide',!u.photo);load()}
}
const key=()=>'forja:'+user.id;
const get=()=>JSON.parse(localStorage.getItem(key())||'{}');
const put=d=>localStorage.setItem(key(),JSON.stringify(d));

$$('.tabs button').forEach(b=>b.onclick=()=>{
 $$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
 ['treino','dieta','result'].forEach(t=>$('#'+t).classList.toggle('hide',t!==b.dataset.t));
});

/* ====== TREINO ====== */
const GYM={peito:["Supino reto","Supino inclinado com halteres","Crucifixo","Crossover"],
costas:["Puxada frontal","Remada curvada","Remada baixa","Pulldown com triângulo"],
pernas:["Agachamento livre","Leg press","Cadeira extensora","Mesa flexora","Stiff"],
ombros:["Desenvolvimento com halteres","Elevação lateral","Elevação frontal"],
biceps:["Rosca direta","Rosca martelo"],triceps:["Tríceps corda","Tríceps testa"],core:["Prancha","Abdominal infra"]};
const HOME={peito:["Flexão de braço","Flexão com pés elevados","Flexão diamante"],
costas:["Remada com mochila","Remada invertida na mesa","Superman"],
pernas:["Agachamento livre","Afundo","Agachamento búlgaro","Ponte de glúteo"],
ombros:["Pike push-up","Elevação lateral com garrafas"],biceps:["Rosca com mochila","Rosca com garrafas"],
triceps:["Mergulho na cadeira","Tríceps francês com mochila"],core:["Prancha","Abdominal infra"]};
const BAN={joelho:["Agachamento livre","Leg press","Cadeira extensora","Afundo","Agachamento búlgaro"],
ombro:["Desenvolvimento com halteres","Elevação frontal","Supino inclinado com halteres","Pike push-up","Crucifixo"],
lombar:["Stiff","Remada curvada","Agachamento livre","Superman"]};
const SAFE={joelho:"Ponte de glúteo",ombro:"Elevação lateral leve",lombar:"Remada apoiada no banco"};
const SPLIT={2:["Corpo todo A","Corpo todo B"],3:["Corpo todo A","Corpo todo B","Corpo todo C"],
4:["Superior A","Inferior A","Superior B","Inferior B"],
5:["Empurrar","Puxar","Pernas","Superior","Inferior"],6:["Empurrar","Puxar","Pernas","Empurrar","Puxar","Pernas"]};
const GRP={"Corpo todo":["peito","costas","pernas","ombros","core"],"Superior":["peito","costas","ombros","triceps","biceps"],
"Inferior":["pernas","pernas","pernas","core"],"Empurrar":["peito","peito","ombros","triceps"],"Puxar":["costas","costas","biceps","biceps"],"Pernas":["pernas","pernas","pernas","core"]};
const SCHEME={hip:["8 a 12","60 s"],emag:["12 a 15","40 s"],for:["3 a 6","120 s"]};

function planTreino(f){
 const n=+f.dias,lvl=+f.niv,max=+f.tmp+1+lvl,src=f.loc==='home'?HOME:GYM,ban=BAN[f.lim]||[];
 const sets=Math.max(2,(f.obj==='for'?4:3)+(lvl===2?1:0)-(lvl===0?1:0)),[reps,rest]=SCHEME[f.obj];
 return SPLIT[n].map((name,i)=>{
  const g=GRP[Object.keys(GRP).find(k=>name.startsWith(k))],used={},list=[];
  g.forEach(grp=>{
   if(list.length>=max)return;
   const pool=src[grp].filter(e=>!ban.includes(e)),k=used[grp]=(used[grp]??i%Math.max(pool.length,1));
   let e=pool.length?pool[k%pool.length]:SAFE[f.lim];used[grp]=k+1;
   if(!list.some(x=>x[0]===e))list.push([e,grp==='core'?`3 x 30 a 45 s`:`${sets} x ${reps}`]);
  });
  if(f.obj==='emag')list.push([f.loc==='home'?"Polichinelo ou corrida no lugar":"Esteira ou bicicleta","15 a 20 min"]);
  return{name,list,rest};
 });
}
$('#fT').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
 const d=get();d.treino={f,plan:planTreino(f)};put(d);showT(d.treino)};
function showT(t){
 const o=$('#oT');o.innerHTML='';
 t.plan.forEach((day,i)=>{
  const c=document.createElement('div');c.className='card'+(i%2?'':' pk');
  const h=document.createElement('h3');h.textContent=`Dia ${i+1}: ${day.name}`;c.append(h);
  const ul=document.createElement('ul');
  day.list.forEach(([a,b])=>{const li=document.createElement('li');li.innerHTML='<b></b><span></span>';
   li.firstChild.textContent=a;li.lastChild.textContent=b;ul.append(li)});
  const p=document.createElement('p');p.className='note';p.textContent=`Descanso entre séries: ${day.rest}.`;
  c.append(ul,p);o.append(c);
 });
}

/* ====== DIETA ====== */
const FOODS={
base:{cafe:["Ovos mexidos e pão integral","Iogurte natural com aveia e banana","Tapioca com queijo e café"],
 prin:["Arroz, feijão, frango grelhado e salada","Batata-doce, carne magra e legumes","Macarrão integral, patinho moído e brócolis"],
 lan:["Fruta com pasta de amendoim","Sanduíche de frango desfiado","Iogurte com granola"],
 ceia:["Iogurte natural e castanhas","Ovos cozidos e fruta"]},
veg:{cafe:["Ovos mexidos e pão integral","Iogurte natural com aveia e banana","Tapioca com queijo e café"],
 prin:["Arroz, feijão, ovos e salada","Lentilha, quinoa e legumes","Tofu grelhado, arroz integral e brócolis"],
 lan:["Fruta com pasta de amendoim","Hummus com palitos de cenoura","Iogurte com granola"],ceia:["Iogurte natural e castanhas","Ovos cozidos e fruta"]},
lac:{cafe:["Ovos mexidos e pão integral","Tapioca com ovo e café","Vitamina de banana com bebida vegetal"],
 prin:["Arroz, feijão, frango grelhado e salada","Batata-doce, carne magra e legumes","Arroz, peixe e legumes"],
 lan:["Fruta com pasta de amendoim","Sanduíche de frango desfiado","Bebida de soja com aveia"],ceia:["Castanhas e fruta","Ovos cozidos e fruta"]},
glu:{cafe:["Ovos mexidos e tapioca","Mingau de aveia sem glúten com banana","Cuscuz com ovo"],
 prin:["Arroz, feijão, frango grelhado e salada","Batata-doce, carne magra e legumes","Mandioca, peixe e legumes"],
 lan:["Fruta com pasta de amendoim","Iogurte com castanhas","Tapioca com frango"],ceia:["Iogurte natural e castanhas","Ovos cozidos e fruta"]}};
const SPLITK={3:[.3,.4,.3],4:[.25,.35,.15,.25],5:[.22,.12,.3,.14,.22],6:[.2,.1,.27,.12,.21,.1]};
const NAMES={3:["Café da manhã","Almoço","Jantar"],4:["Café da manhã","Almoço","Lanche","Jantar"],
5:["Café da manhã","Lanche da manhã","Almoço","Lanche da tarde","Jantar"],6:["Café da manhã","Lanche da manhã","Almoço","Lanche da tarde","Jantar","Ceia"]};
const TYPE=["cafe","lan","prin","lan","prin","ceia"];
function planDieta(f){
 const w=+f.peso,h=+f.alt,a=+f.idade;
 const bmr=10*w+6.25*h-5*a+(f.sex==='m'?5:-161),kcal=Math.round(bmr*+f.atv+ +f.obj);
 const prot=Math.round(w*(+f.obj<0?2.0:1.8)),fat=Math.round(w*.9),carb=Math.max(50,Math.round((kcal-prot*4-fat*9)/4));
 const n=+f.ref,names=NAMES[n],pct=SPLITK[n],set=FOODS[f.res||'base'];
 const order=n===3?["cafe","prin","prin"]:n===4?["cafe","prin","lan","prin"]:n===5?["cafe","lan","prin","lan","prin"]:TYPE;
 const meals=names.map((nm,i)=>{const arr=set[order[i]];return{nm,kcal:Math.round(kcal*pct[i]),food:arr[(i+ +f.idade)%arr.length]}});
 return{kcal,prot,fat,carb,meals,agua:Math.round(w*35/100)/10};
}
$('#fD').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
 const d=get();d.dieta={f,plan:planDieta(f)};put(d);showD(d.dieta.plan)};
function showD(p){
 const o=$('#oD');o.innerHTML='';
 const k=document.createElement('div');k.className='card pk';k.style.marginTop='26px';
 k.innerHTML=`<h3>Sua meta diária</h3><div class="kpi"><div>${p.kcal}<small>kcal</small></div><div>${p.prot} g<small>proteína</small></div><div>${p.carb} g<small>carboidrato</small></div><div>${p.fat} g<small>gordura</small></div><div>${p.agua} L<small>água</small></div></div>`;
 const g=document.createElement('div');g.className='out';
 p.meals.forEach(m=>{const c=document.createElement('div');c.className='card';
  const h=document.createElement('h3');h.textContent=m.nm;
  const t=document.createElement('p');t.textContent=m.food;
  const s=document.createElement('p');s.className='note';s.textContent=`Cerca de ${m.kcal} kcal`;
  c.append(h,t,s);g.append(c)});
 o.append(k,g);
}

/* ====== RESULTADOS ====== */
$('#fR').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
 const d=get();(d.res=d.res||[]).unshift({t:Date.now(),p:+f.p,c:f.c.trim(),n:f.n.trim()});put(d);e.target.reset();showR(d.res)};
function showR(r){
 const feed=$('#feed');feed.innerHTML='';
 r.forEach((x,i)=>{const li=document.createElement('li');li.style.display='block';
  const top=document.createElement('div');top.style.cssText='display:flex;justify-content:space-between;gap:10px';
  const b=document.createElement('b');b.textContent=`${x.p.toFixed(1)} kg em ${new Date(x.t).toLocaleDateString('pt-BR')}`;
  const del=document.createElement('button');del.className='ghost';del.textContent='Excluir';del.style.padding='3px 10px';
  del.onclick=()=>{const d=get();d.res.splice(i,1);put(d);showR(d.res)};
  top.append(b,del);li.append(top);
  [x.c,x.n].filter(Boolean).forEach(t=>{const p=document.createElement('p');p.className='note';p.style.margin='4px 0 0';p.textContent=t;li.append(p)});
  feed.append(li)});
 const pts=[...r].reverse(),ch=$('#chart');
 if(pts.length<2){ch.innerHTML='<p class="note">Publique pelo menos dois pesos para ver o gráfico.</p>';return}
 const W=600,H=170,ps=pts.map(x=>x.p),mn=Math.min(...ps)-1,mx=Math.max(...ps)+1;
 const xy=pts.map((x,i)=>`${20+i*(W-40)/(pts.length-1)},${H-20-(x.p-mn)/(mx-mn)*(H-40)}`);
 ch.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Gráfico de peso"><polyline points="${xy.join(' ')}" fill="none" stroke="#35e0ff" stroke-width="3" style="filter:drop-shadow(0 0 6px #35e0ff)"/>${xy.map(p=>`<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="5" fill="#ff3d81"/>`).join('')}</svg>`;
}
function load(){
 const d=get();$('#oT').innerHTML='';$('#oD').innerHTML='';
 if(d.treino)showT(d.treino);if(d.dieta)showD(d.dieta.plan);showR(d.res||[]);
}
boot();
</script>
</body>
</html>
