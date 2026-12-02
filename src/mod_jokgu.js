/* ================= 족구 =================
   대한민국족구협회·국제족구연맹 규칙 기준: 한 팀 4명, 랠리마다 점수, 세트 15점(14:14부터 2점 차, 상한 19점),
   3세트 2선승, 마지막 세트 8점에 코트 교대, 세트 첫 서브는 A-B-A, 3바운드 3터치(33 원칙),
   허용 부위는 무릎 아래 다리와 턱 위 머리. '서브·직접 공격 2득점'은 일부 대회 규칙이라 설정에서 켜기. */
MODS.jokgu={name:"족구",sub:"15점 3세트 · 상한 19점 · 3바운드 3터치 도우미 · 반칙 사유 · 빙고",color:"var(--c-jg)",
html:`
<div class="board">
  <section class="team" data-t="0">
    <input class="tname" id="tname0" aria-label="팀 이름">
    <div class="serve" id="srv0">${K.SERVE_SVG}<span>서브</span></div>
    <div class="score" id="score0">0</div>
    <div class="pills"><span class="pill" id="sets0"></span><span class="pill" id="flt0"></span></div>
    <div class="btnrow op"><button class="pt" type="button" data-pt="0">득점</button><button class="pt jg-two" type="button" data-two="0">+2</button></div>
    <div class="btnrow op"><button class="small" type="button" data-foul="0">반칙·실수 (상대 +1)</button><button class="small" type="button" data-minus="0">점수 −1</button></div>
  </section>
  <section class="center">
    <div class="qtr" id="setLbl">1세트</div>
    <div class="jg-sets" id="setHist"></div>
    <div class="state" id="state"></div>
    <div class="jg-33" id="tbBox">
      <div class="lbl">이번 공 (33 원칙)</div>
      <div class="jg-row"><span>터치</span><span class="jg-dots" id="tDots"></span><button class="small op" type="button" id="tPlus">터치 +1</button></div>
      <div class="jg-row"><span>바운드</span><span class="jg-dots" id="bDots"></span><button class="small op" type="button" id="bPlus">바운드 +1</button></div>
      <button class="small op" type="button" id="tbReset">공이 넘어감 · 0으로</button>
    </div>
    <div class="gpick op" id="fpick" hidden></div>
    <div class="btnrow op"><button class="small" id="srvBtn" type="button">서브 바꾸기</button><button class="small" id="undoBtn" type="button">되돌리기</button></div>
  </section>
  <section class="team" data-t="1">
    <input class="tname" id="tname1" aria-label="팀 이름">
    <div class="serve" id="srv1">${K.SERVE_SVG}<span>서브</span></div>
    <div class="score" id="score1">0</div>
    <div class="pills"><span class="pill" id="sets1"></span><span class="pill" id="flt1"></span></div>
    <div class="btnrow op"><button class="pt" type="button" data-pt="1">득점</button><button class="pt jg-two" type="button" data-two="1">+2</button></div>
    <div class="btnrow op"><button class="small" type="button" data-foul="1">반칙·실수 (상대 +1)</button><button class="small" type="button" data-minus="1">점수 −1</button></div>
  </section>
</div>
<div class="rosters">
  <div class="roster" data-t="0"><h3 id="rh0">홍팀 선수</h3><div id="r0"></div></div>
  <div class="roster" data-t="1"><h3 id="rh1">청팀 선수</h3><div id="r1"></div></div>
</div>
<div class="bgk" id="jgBingo"></div>
<div class="lower">
  <div class="box"><h4>경기 기록</h4><ul class="log" id="log"></ul></div>
  <div class="box op">
    <h4>경기 설정</h4>
    <div class="cfg">
      <div class="cfgrow">
        <label>세트 점수 <input id="cfgTo" type="number" min="5" max="25"></label>
        <label>상한 점수 <input id="cfgCap" type="number" min="5" max="30"></label>
        <label>세트 수 <select id="cfgSets"><option value="1">단판</option><option value="3">3세트 (2선승)</option><option value="5">5세트 (3선승)</option></select></label>
      </div>
      <div class="cfgrow">
        <label>마지막 세트 코트 교대 <input id="cfgSwap" type="number" min="0" max="20"> 점 (0이면 없음)</label>
        <label><input id="cfgTwo" type="checkbox"> 서브·직접 공격 득점 2점 (일부 대회 규칙)</label>
      </div>
      <div class="names">
        <div><div class="nh"><span id="nl0">홍팀 명단</span></div><textarea id="ros0" aria-label="홍팀 명단"></textarea></div>
        <div><div class="nh"><span id="nl1">청팀 명단</span></div><textarea id="ros1" aria-label="청팀 명단"></textarea></div>
      </div>
      <div class="keys">명단은 한 줄에 한 명, 팀당 최대 12명이에요(코트 4명 + 교체). 처음 들어 있는 이름은 예시예요.<br>
        <b>점수</b>: 서브권과 상관없이 랠리를 이긴 팀이 1점. 15점을 먼저 내면 세트를 이기고, 14:14부터는 2점 차가 나야 해요. 단 19점(상한)에 먼저 닿으면 그대로 세트 승리. 3세트 중 2세트를 먼저 이기면 끝이에요.<br>
        <b>서브</b>: 세트 첫 서브는 1세트 팀 → 2세트 상대 팀 → 3세트 다시 1세트 팀(A-B-A). 앱은 랠리를 이긴 팀을 다음 서브로 표시해요. 대회 규정이 다르면 '서브 바꾸기'로 고치세요.<br>
        <b>33 원칙</b>: 한 팀은 공을 3번까지 터치하고 3번까지 바닥에 튀길 수 있어요. 같은 선수가 연속으로 두 번 차면 실점. 가운데 '이번 공' 칸에서 터치·바운드를 세면 넘을 때 알려 줘요.<br>
        <b>반칙·실수</b>: 반칙한 팀 아래 버튼을 누르고 사유를 고르면 상대 팀이 1점을 얻어요. 사용 부위는 무릎 아래 다리와 턱 위 머리만 돼요.<br>
        <b>코트 교대</b>: 세트가 끝날 때마다, 그리고 마지막 세트에서 한 팀이 8점에 먼저 닿으면 알려 줘요.<br>
        <kbd>←</kbd> <kbd>→</kbd> 왼쪽/오른쪽 팀 득점 · <kbd>Z</kbd> 되돌리기</div>
      <div><button class="danger" id="newBtn" type="button">새 경기</button></div>
    </div>
  </div>
</div>`,
init(ctx){
const $=K.$,R=ctx.root,KEY="pe-jokgu",esc=K.esc;
const MAXP=12,z=n=>Array(n).fill(0);
const COL=t=>t?"var(--blue)":"var(--red)";
const REASONS=["네트 터치","오버 네트","같은 선수 연속 터치","3터치·3바운드 초과","사용 부위 위반 (몸통·팔·허벅지)","홀딩","아웃 · 네트에 걸림","서브 실수 (라인·바운드 서브)"];
function mkTeam(name,roster){return{name,roster:roster.slice(0,MAXP),p:z(MAXP),f:0,bg:0};}
function fresh(cfg,keep){
  cfg=cfg||{to:15,cap:19,sets:3,swap:8,two:false};
  const k=keep||[{name:"홍팀",roster:K.EX10[0].slice(0,6)},{name:"청팀",roster:K.EX10[1].slice(0,6)}];
  return{cfg,teams:k.map(x=>mkTeam(x.name,x.roster)),sc:[0,0],won:[0,0],setNo:1,hist:[],srv:0,first:0,swapDone:false,setOver:false,over:null,log:[],tb:{t:0,b:0},fp:-1};
}
let S=K.load(KEY);if(!S||!S.teams)S=fresh();
let undoStack=[];
const save=()=>K.save(KEY,S);
const need=()=>Math.ceil(S.cfg.sets/2);
const deciding=()=>S.cfg.sets>1&&S.won[0]===need()-1&&S.won[1]===need()-1;
const BG=K.bingoKit({el:$("jgBingo"),key:"jokgu",get:()=>S,teams:()=>S.teams.map((T,t)=>({name:T.name,color:COL(t),roster:T.roster})),
  missions:["서브 득점","헤딩 득점","블로킹 득점","3터치 연결 득점","발등 강타 득점","수비 성공 뒤 역습 득점","노바운드 리시브","실수 없이 3연속 득점"],bonusDef:1,unit:"점",hint:"선수가 득점하면 그 칸이 채워지고",
  apply:(t,p)=>{if(S.over||S.setOver)return;S.teams[t].bg=(S.teams[t].bg||0)+p;S.sc[t]=Math.max(0,S.sc[t]+p);},snap:()=>snap(),after:()=>{checkSet();save();draw();}});
function snap(){undoStack.push(JSON.stringify(S));if(undoStack.length>200)undoStack.shift();}
function undo(){if(!undoStack.length)return;S=JSON.parse(undoStack.pop());K.closeModal();save();draw();K.toast("되돌렸습니다","",1200);}

function addLog(o){o.set=S.setNo;o.sc=S.sc.slice();S.log.unshift(o);if(S.log.length>150)S.log.pop();}
/* 점수 주기: n점, why(반칙 사유 또는 "two"), who(선수 번호) */
function award(t,n,why,who){
  if(S.over||S.setOver)return;snap();
  const T=S.teams[t];S.sc[t]+=n;
  if(who>=0)T.p[who]+=n;
  if(why&&why!=="two")S.teams[1-t].f++;
  S.srv=t;S.tb={t:0,b:0};S.fp=-1;
  addLog({t,n,why:why||null,who:who>=0?T.roster[who]:null});
  if(who>=0)BG.hit(t,who);
  K.bump($("score"+t));K.fx.play("spike",$("score"+t),{text:"+"+n});
  if(why&&why!=="two")K.toast(S.teams[1-t].name+" "+why+" · "+T.name+" +1","",1800);
  else K.snd.swish();
  checkSet();
  if(!S.setOver&&!S.over&&S.cfg.swap>0&&deciding()&&!S.swapDone&&Math.max(S.sc[0],S.sc[1])>=S.cfg.swap){
    S.swapDone=true;K.snd.horn();K.toast("마지막 세트 "+S.cfg.swap+"점! 코트를 바꾸세요","",3600);
  }
  save();draw();
}
function setWinner(){
  const [a,b]=S.sc,C=S.cfg;
  if(a>=C.cap||b>=C.cap)return a>b?0:1;
  if(a>=C.to&&a-b>=2)return 0;
  if(b>=C.to&&b-a>=2)return 1;
  return -1;
}
function checkSet(){
  if(S.setOver||S.over)return;
  const w=setWinner();if(w<0)return;
  S.setOver=true;S.won[w]++;S.hist.push(S.sc.slice());
  addLog({t:w,end:true});
  const T=S.teams;
  if(S.won[w]>=need()){
    S.over={w};K.snd.fanfare();
    let st="<div>세트 "+S.hist.map(h=>h[0]+":"+h[1]).join(" · ")+"</div>";
    const best=top();if(best)st+="<div>최다 득점: <b>"+esc(best)+"</b></div>";
    [0,1].forEach(t=>{if(T[t].f)st+="<div style=\"color:var(--muted)\">"+esc(T[t].name)+" 반칙·실수 "+T[t].f+"번</div>";});
    setTimeout(()=>K.modal({sub:"족구 · 경기 종료",title:T[w].name+" 승리",color:COL(w),score:S.won[0]+" : "+S.won[1],stats:st,buttons:[{label:"되돌리기",fn:undo},{label:"닫기"}]}),300);
    ctx.store(makeRec());
  }else{
    K.snd.bonus();
    setTimeout(()=>K.modal({sub:S.setNo+"세트 종료",title:T[w].name+" 세트 승리",color:COL(w),score:S.sc[0]+" : "+S.sc[1],
      stats:"<div>세트 "+S.won[0]+" : "+S.won[1]+" · 코트를 바꾸세요</div>",buttons:[{label:(S.setNo+1)+"세트 시작",fn:nextSet},{label:"되돌리기",fn:undo}]}),300);
    ctx.store(makeRec(),true);
  }
}
function nextSet(){
  if(!S.setOver||S.over)return;snap();
  S.setNo++;S.sc=[0,0];S.setOver=false;S.swapDone=false;S.tb={t:0,b:0};S.fp=-1;
  S.srv=S.setNo%2===1?S.first:1-S.first;
  K.closeModal();save();draw();K.toast(S.setNo+"세트 · "+S.teams[S.srv].name+" 첫 서브","",2400);
}
function top(){let best=0,who=[];S.teams.forEach(T=>T.roster.forEach((n,i)=>{if(T.p[i]>best){best=T.p[i];who=[n];}else if(best&&T.p[i]===best)who.push(n);}));return best?who.join(", ")+" "+best+"점":"";}
function makeRec(){
  if(!S.mid)S.mid=K.newId();
  const T=S.teams,d=[];
  S.hist.forEach((h,i)=>d.push((i+1)+"세트 "+h[0]+" : "+h[1]));
  if(!S.over&&!S.setOver&&(S.sc[0]||S.sc[1]))d.push(S.setNo+"세트 진행 중 "+S.sc[0]+" : "+S.sc[1]);
  [0,1].forEach(t=>{const fs={};S.log.filter(l=>l.why&&l.why!=="two"&&l.t===1-t).forEach(l=>fs[l.why]=(fs[l.why]||0)+1);
    const k=Object.keys(fs);if(k.length)d.push(T[t].name+" 반칙·실수: "+k.map(x=>x+" "+fs[x]).join(", "));});
  if(BG.summary())d.push(BG.summary());
  return{id:S.mid,sport:"jokgu",sportName:"족구",at:Date.now(),done:!!S.over,
    teams:T.map((t,i)=>({name:t.name,score:S.won[i]})),winner:S.over?T[S.over.w].name:null,
    summary:"세트 "+S.won[0]+" : "+S.won[1]+(S.hist.length?" ("+S.hist.map(h=>h[0]+"-"+h[1]).join(", ")+")":""),details:d,
    players:T.flatMap(t=>t.roster.map((n,i)=>({team:t.name,name:n,pts:t.p[i],note:""})))};
}
function newGame(){BG.reset();S=fresh(S.cfg,S.teams.map(T=>({name:T.name,roster:T.roster})));undoStack=[];K.closeModal();save();draw();K.toast("새 경기 준비 완료 (팀 이름·명단 유지)","",1800);}

function dots(n){let h="";for(let i=1;i<=Math.max(3,n);i++)h+="<i class=\""+(i<=n?(i>3?"x":"on"):"")+"\"></i>";return h;}
function draw(){
  const C=S.cfg;
  R.classList.toggle("jg-twoon",!!C.two);
  [0,1].forEach(t=>{
    const T=S.teams[t],n=T.roster.length;
    K.setVal("tname"+t,T.name);
    $("score"+t).textContent=S.sc[t];
    $("srv"+t).classList.toggle("no",S.srv!==t||!!S.over);
    $("sets"+t).textContent="세트 "+S.won[t];$("sets"+t).className="pill"+(S.won[t]?" ok":"");
    $("flt"+t).textContent="반칙·실수 "+T.f+(T.bg?" · 빙고 +"+T.bg:"");
    $("rh"+t).textContent=T.name+" 선수";$("nl"+t).textContent=T.name+" 명단 ("+n+"명)";
    let h="<div class=\"prow jg head\"><span>이름</span><span style=\"text-align:center\">득점</span><span class=\"op\"></span></div>";
    for(let i=0;i<n;i++)h+="<div class=\"prow jg\"><span class=\"pn\">"+esc(T.roster[i])+"</span>"+K.fixN(T.p[i],"teams."+t+".p."+i,T.roster[i]+" · 득점(기록만, 세트 점수는 그대로)")+
      "<span class=\"btns op\"><button class=\"b2\" type=\"button\" data-pp=\""+i+"\" data-t=\""+t+"\">+1</button>"+(C.two?"<button type=\"button\" data-pp2=\""+i+"\" data-t=\""+t+"\">+2</button>":"")+"</span></div>";
    $("r"+t).innerHTML=h;
    K.setVal("ros"+t,T.roster.join("\n"));
  });
  $("setLbl").innerHTML=(S.over?"경기 종료":S.setNo+"세트"+(deciding()&&!S.setOver?" · 마지막":""))+"<small>"+C.to+"점 · 상한 "+C.cap+" · "+(C.sets===1?"단판":need()+"선승")+"</small>";
  $("setHist").innerHTML=S.hist.map((h,i)=>"<span><b>"+(i+1)+"</b> "+h[0]+":"+h[1]+"</span>").join("");
  const [a,b]=S.sc,lead=Math.max(a,b);
  $("state").textContent=S.over?S.teams[S.over.w].name+" 승리":S.setOver?"세트 종료":
    (a===b&&a>=C.to-1&&a<C.cap-1?"듀스! 2점 차가 나야 해요":lead>=C.cap-1&&a===b?"다음 점수로 세트가 끝나요":(lead>=C.to-1&&Math.abs(a-b)>=1?"세트 포인트!":""))+"";
  const tb=S.tb;$("tDots").innerHTML=dots(tb.t);$("bDots").innerHTML=dots(tb.b);
  $("tbBox").classList.toggle("bad",tb.t>3||tb.b>3);
  const fp=$("fpick");fp.hidden=S.fp<0;
  if(S.fp>=0){fp.style.setProperty("--tc",COL(S.fp));
    fp.innerHTML="<div class=\"gph\"><b>"+esc(S.teams[S.fp].name)+"</b>의 반칙·실수 · 사유를 고르면 <b>"+esc(S.teams[1-S.fp].name)+" +1</b></div><div class=\"btnrow\">"+
      REASONS.map((r,i)=>"<button type=\"button\" class=\"gchip\" data-rs=\""+i+"\">"+esc(r)+"</button>").join("")+"<button type=\"button\" class=\"small\" data-rs=\"-1\">사유 없이</button><button type=\"button\" class=\"small\" data-fx=\"1\">취소</button></div>";}
  $("log").innerHTML=S.log.length?S.log.slice(0,14).map(l=>{
    const T=S.teams[l.t],c="<span class=\"p\" style=\"--c:"+COL(l.t)+"\">"+l.sc.join(":")+"</span>";
    if(l.end)return "<li><span class=\"p\" style=\"--c:"+COL(l.t)+"\">"+l.set+"S</span><span><b>"+esc(T.name)+" "+l.set+"세트 승리</b></span></li>";
    if(l.minus)return "<li>"+c+"<span>"+esc(T.name)+" <span class=\"x\">점수 정정 −1</span></span></li>";
    return "<li>"+c+"<span>"+esc(T.name)+" <b>+"+l.n+"</b>"+(l.who?" · "+esc(l.who):"")+(l.why&&l.why!=="two"?" <span class=\"x\">← "+esc(S.teams[1-l.t].name)+" "+esc(l.why)+"</span>":"")+(l.why==="two"?" <span class=\"x\">(서브·직접 공격 2점)</span>":"")+"</span></li>";
  }).join(""):"<li class=\"empty\">아직 기록이 없습니다. 득점 버튼이나 선수 옆 +1, 반칙·실수 버튼으로 기록하세요.</li>";
  $("undoBtn").disabled=!undoStack.length;
  BG.draw();
  K.setVal("cfgTo",C.to);K.setVal("cfgCap",C.cap);$("cfgSets").value=String(C.sets);K.setVal("cfgSwap",C.swap);$("cfgTwo").checked=!!C.two;
}
function tbAdd(k){
  if(S.over||S.setOver)return;
  S.tb[k]++;save();draw();
  if(S.tb[k]===4){K.snd.stop();K.toast((k==="t"?"터치":"바운드")+" 4번째! 33 원칙 초과 · 반칙한 팀의 '반칙·실수'를 누르세요","bad",3200);}
  else K.snd.tick(1);
}

/* ---------- 이벤트 ---------- */
K.fixKit(R,{get:()=>S,snap,after:()=>{save();draw();}});
$("srvBtn").onclick=()=>{if(S.over)return;snap();S.srv=1-S.srv;if(S.setNo===1&&!S.sc[0]&&!S.sc[1])S.first=S.srv;save();draw();};
$("undoBtn").onclick=undo;
$("tPlus").onclick=()=>tbAdd("t");
$("bPlus").onclick=()=>tbAdd("b");
$("tbReset").onclick=()=>{S.tb={t:0,b:0};save();draw();};
K.arm($("newBtn"),"새 경기",newGame);
R.addEventListener("click",e=>{
  let b;
  if(b=e.target.closest("[data-pt]")){award(+b.dataset.pt,1,null,-1);return;}
  if(b=e.target.closest("[data-two]")){award(+b.dataset.two,2,"two",-1);return;}
  if(b=e.target.closest("[data-pp]")){award(+b.dataset.t,1,null,+b.dataset.pp);return;}
  if(b=e.target.closest("[data-pp2]")){award(+b.dataset.t,2,"two",+b.dataset.pp2);return;}
  if(b=e.target.closest("[data-foul]")){if(S.over||S.setOver)return;const t=+b.dataset.foul;S.fp=S.fp===t?-1:t;save();draw();if(S.fp>=0)$("fpick").scrollIntoView({block:"nearest",behavior:"smooth"});return;}
  if(b=e.target.closest("[data-rs]")){const f=S.fp;if(f<0)return;const i=+b.dataset.rs;award(1-f,1,i>=0?REASONS[i]:"반칙·실수",-1);return;}
  if(b=e.target.closest("[data-fx]")){S.fp=-1;save();draw();return;}
  if(b=e.target.closest("[data-minus]")){const t=+b.dataset.minus;if(S.sc[t]<=0||S.over||S.setOver)return;snap();S.sc[t]--;addLog({t,minus:true});save();draw();return;}
});
R.addEventListener("input",e=>{const el=e.target;if(el.id==="tname0"||el.id==="tname1"){const t=+el.id.slice(-1);S.teams[t].name=el.value;$("rh"+t).textContent=el.value+" 선수";save();}});
R.addEventListener("change",e=>{
  const el=e.target;
  if(el.id==="ros0"||el.id==="ros1"){
    const t=+el.id.slice(-1),list=K.parseList(el.value,MAXP);if(!list.length){draw();return;}
    snap();const T=S.teams[t],np=z(MAXP);list.forEach((n,j)=>{const i=T.roster.indexOf(n);if(i>=0)np[j]=T.p[i];});T.p=np;T.roster=list;save();draw();
  }else if(["cfgTo","cfgCap","cfgSets","cfgSwap","cfgTwo"].includes(el.id)){
    const C=S.cfg;C.to=Math.max(5,Math.min(25,+$("cfgTo").value||15));C.cap=Math.max(C.to,Math.min(30,+$("cfgCap").value||19));
    C.sets=+$("cfgSets").value||3;C.swap=Math.max(0,Math.min(20,+$("cfgSwap").value||0));C.two=$("cfgTwo").checked;
    save();draw();
  }
});
if(S.setOver&&!S.over)setTimeout(()=>K.modal({sub:S.setNo+"세트 종료",title:"다음 세트를 준비하세요",color:"var(--accent)",score:S.sc[0]+" : "+S.sc[1],stats:"",buttons:[{label:(S.setNo+1)+"세트 시작",fn:nextSet},{label:"되돌리기",fn:undo}]}),200);
draw();
return{
  record:makeRec,
  key(e){
    if(e.key==="ArrowLeft"){e.preventDefault();award(0,1,null,-1);}
    else if(e.key==="ArrowRight"){e.preventDefault();award(1,1,null,-1);}
    else if(e.key==="z"||e.key==="Z")undo();
  }
};
}};
