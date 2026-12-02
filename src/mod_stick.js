/* ================= 필드하키 · 플로어볼 (한 카테고리, 모드 선택) =================
   필드하키(FIH 규칙): 11명, 15분 × 4쿼터, 그린 카드 2분·옐로 카드 최소 5분·레드 카드(남은 경기 한 명 적게),
     페널티 코너, 페널티 스트로크, 동점이면 슛아웃(또는 무승부).
   플로어볼(IFF 규칙): 6명(필드 5 + 골키퍼), 20분 × 3피리어드, 2분·5분 벤치 페널티(팀 한 명 적게),
     10분 개인 페널티(교체 선수가 들어와 인원 그대로), 매치 페널티(퇴장 + 팀 5분),
     2분 페널티는 상대가 골을 넣으면 끝, 팀 타임아웃 30초 1번, 연장 10분(먼저 넣으면 끝) → 페널티 샷. */
MODS.stick={name:"필드하키·플로어볼",sub:"필드하키 · 플로어볼 · 카드·페널티 타이머",color:"var(--c-st)",
html:`
<div class="modebar op">
  <div class="seg" role="group" aria-label="경기 종류"><button type="button" id="skFh">필드하키</button><button type="button" id="skFb">플로어볼</button></div>
  <span class="hint" id="skHint"></span>
</div>
<div class="board">
  <section class="team" data-t="0">
    <input class="tname" id="tname0" aria-label="팀 이름">
    <div class="score" id="score0">0</div>
    <div class="pills"><span class="pill" id="court0"></span><span class="pill" id="cards0"></span><span class="pill" id="pc0"></span><span class="pill" id="tout0"></span><span class="pill" id="save0"></span></div>
    <div class="btnrow op"><button class="small" type="button" data-og="0">골 (이름 없이)</button><button class="small" type="button" data-minus="0">점수 −1</button></div>
    <div class="btnrow op"><button class="small sk-fh" type="button" data-pcn="0">페널티 코너</button><button class="small" type="button" data-ps="0"><span class="sk-fh">페널티 스트로크</span><span class="sk-fb">페널티 샷</span></button><button class="small" type="button" data-sv="0">GK 선방</button><button class="small sk-fb" type="button" data-tout="0">타임아웃</button></div>
  </section>
  <section class="center">
    <div class="qtr" id="per">1쿼터</div>
    <div class="clock" id="clock">0:00</div>
    ${K.timeCtl("sk")}
    <div class="state" id="state">대기 중</div>
    <div class="hb-tout" id="toBox" hidden><b id="toT"></b><span id="toC">0:30</span><button class="small op" type="button" id="toEnd">타임아웃 끝</button></div>
    <div class="btnrow op">
      <button class="go" id="goBtn" type="button">시작</button>
      <button class="small" id="endBtn" type="button">이번 쿼터 종료</button>
    </div>
    <button class="nextq op" id="nextBtn" type="button" hidden>다음 쿼터 시작</button>
    <div class="hb-seven" id="psBox" hidden><b id="psT"></b><span>차는(치는) 선수의 <b>골</b> 또는 <b>실패</b>를 누르세요</span><button class="small op" type="button" id="psX">취소</button></div>
    <div class="hb-seven" id="pcBox" hidden><b id="pcT"></b><span>이 코너에서 골이 나면 <b>PC 골</b>로 기록돼요</span><button class="small op" type="button" id="pcX">코너 끝</button></div>
    <div class="hb-susp" id="suspBox" hidden></div>
    <div class="pk" id="pkBox" hidden>
      <div class="lbl" style="text-align:center" id="pkLbl">슛아웃</div>
      <div class="pkrow" data-t="0"><span class="nm" id="pkn0"></span><span class="kicks" id="pkk0"></span><span class="sum" id="pks0">0</span></div>
      <div class="pkrow" data-t="1"><span class="nm" id="pkn1"></span><span class="kicks" id="pkk1"></span><span class="sum" id="pks1">0</span></div>
      <div class="pkturn" id="pkTurn"></div>
      <div class="btnrow op"><button class="go" id="pkGoal" type="button">골</button><button class="small danger" id="pkMiss" type="button">실패 · 선방</button></div>
    </div>
    <div class="btnrow op"><button class="small" id="undoBtn" type="button">되돌리기</button></div>
  </section>
  <section class="team" data-t="1">
    <input class="tname" id="tname1" aria-label="팀 이름">
    <div class="score" id="score1">0</div>
    <div class="pills"><span class="pill" id="court1"></span><span class="pill" id="cards1"></span><span class="pill" id="pc1"></span><span class="pill" id="tout1"></span><span class="pill" id="save1"></span></div>
    <div class="btnrow op"><button class="small" type="button" data-og="1">골 (이름 없이)</button><button class="small" type="button" data-minus="1">점수 −1</button></div>
    <div class="btnrow op"><button class="small sk-fh" type="button" data-pcn="1">페널티 코너</button><button class="small" type="button" data-ps="1"><span class="sk-fh">페널티 스트로크</span><span class="sk-fb">페널티 샷</span></button><button class="small" type="button" data-sv="1">GK 선방</button><button class="small sk-fb" type="button" data-tout="1">타임아웃</button></div>
  </section>
</div>
<div class="rosters">
  <div class="roster" data-t="0"><h3 id="rh0">홍팀 선수</h3><div id="r0"></div></div>
  <div class="roster" data-t="1"><h3 id="rh1">청팀 선수</h3><div id="r1"></div></div>
</div>
<div class="bgk" id="skBingo"></div>
<div class="lower">
  <div class="box"><h4>경기 기록</h4><ul class="log" id="log"></ul></div>
  <div class="box op">
    <h4>경기 설정</h4>
    <div class="cfg">
      <div class="cfgrow">
        <label><span id="lblLen">쿼터 시간(분)</span> <input id="cfgLen" type="number" min="1" max="35"></label>
        <label><span id="lblPers">쿼터 수</span> <select id="cfgPers"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label>
        <label>코트 인원 <select id="cfgCourt"></select></label>
      </div>
      <div class="cfgrow">
        <label>동점이면 <select id="cfgTie"></select></label>
        <label class="sk-fb">연장(분) <input id="cfgOt" type="number" min="1" max="20"></label>
        <label class="sk-fh">옐로 카드(분) <select id="cfgYel"><option value="5">5분</option><option value="10">10분</option></select></label>
      </div>
      <div class="names">
        <div><div class="nh"><span id="nl0">홍팀 명단</span></div><textarea id="ros0" aria-label="홍팀 명단"></textarea></div>
        <div><div class="nh"><span id="nl1">청팀 명단</span></div><textarea id="ros1" aria-label="청팀 명단"></textarea></div>
      </div>
      <div class="keys sk-fh">명단은 한 줄에 한 명, 팀당 최대 20명이에요. 처음 들어 있는 이름은 예시예요. 시계는 0분부터 올라가고 쿼터 시간이 되면 멈춥니다. 1·2쿼터와 3·4쿼터 사이에는 2분, 하프타임은 10분을 쉬어요.<br>
        <b>카드</b>: 그린 카드는 2분, 옐로 카드는 최소 5분(설정에서 10분) 동안 나가 있고 그동안 팀은 한 명 적게 뛰어요. 레드 카드는 그 경기에서 퇴장이고 팀은 남은 경기를 한 명 적게 뛰어요. 타이머 옆 ✕로 일찍 끝낼 수 있어요.<br>
        <b>페널티 코너</b>: 수비가 서클 안에서 반칙하면 줘요. '페널티 코너'를 누르면 그 코너에서 난 골이 'PC 골'로 따로 기록돼요.<br>
        <b>페널티 스트로크</b>: 서클 안에서 확실한 득점 기회를 반칙으로 막으면 6.4m 지점에서 골키퍼와 1대1. 누른 뒤 선수의 골·실패를 누르세요.<br>
        <b>동점</b>: 슛아웃은 5명씩 번갈아(23m 선에서 출발해 8초 안에), 같으면 한 명씩 이어 가요.<br>
        <kbd>Space</kbd> 시작/정지 · <kbd>Z</kbd> 되돌리기</div>
      <div class="keys sk-fb">명단은 한 줄에 한 명, 팀당 최대 20명이에요. 처음 들어 있는 이름은 예시예요. 시계는 0분부터 올라가고 피리어드 시간이 되면 멈춥니다. 피리어드 사이에는 10분을 쉬어요.<br>
        <b>페널티</b>: 2분·5분은 벤치 페널티라 그동안 팀이 한 명 적게 뛰어요. 2분 페널티 중에 상대가 골을 넣으면 그 페널티는 바로 끝나요(5분은 끝까지). 10분은 개인 페널티라 그 선수만 나가고 다른 선수가 들어와 인원은 그대로예요. 매치 페널티는 그 경기 퇴장이고 팀은 5분 동안 한 명 적게 뛰어요.<br>
        <b>타임아웃</b>: 팀마다 경기당 한 번, 30초.<br>
        <b>동점</b>: 연장은 먼저 골을 넣는 팀이 이겨요. 연장에서도 같으면 페널티 샷 5명씩, 같으면 한 명씩 이어 가요.<br>
        <kbd>Space</kbd> 시작/정지 · <kbd>Z</kbd> 되돌리기</div>
      <div><button class="danger" id="newBtn" type="button">새 경기</button></div>
    </div>
  </div>
</div>`,
init(ctx,opts){
const $=K.$,R=ctx.root,KEY="pe-stick",esc=K.esc;
const z=n=>Array(n).fill(0);
const MAXP=20;
const MD={
  fh:{name:"필드하키",len:15,pers:4,court:11,courts:[11,9,7,6,5],tie:"so",unit:"쿼터"},
  fb:{name:"플로어볼",len:20,pers:3,court:6,courts:[6,5,4],tie:"ot",unit:"피리어드"}
};
function mkTeam(name,roster){return{name,roster:roster.slice(0,MAXP),g:z(MAXP),a:z(MAXP),c1:z(MAXP),c2:z(MAXP),c3:z(MAXP),c4:z(MAXP),og:0,bg:0,sv:0,pc:0,to:0};}
function defCfg(mode){const m=MD[mode];return{mode,len:m.len,pers:m.pers,court:m.court,tie:m.tie,ot:10,yel:5};}
function fresh(cfg,keep){
  cfg=cfg||defCfg("fh");
  const k=keep||[{name:"홍팀",roster:K.EX10[0]},{name:"청팀",roster:K.EX10[1]}];
  return{cfg,teams:k.map(x=>mkTeam(x.name,x.roster)),period:1,clock:0,gt:0,running:false,periodEnd:false,ot:false,over:null,pk:null,ps:-1,pcOpen:-1,susp:[],tout:null,log:[]};
}
let S=K.load(KEY);if(!S||!S.teams)S=fresh();S.running=false;
/* 첫 화면에서 필드하키/플로어볼 버튼으로 들어오면 그 모드로 (진행 중인 다른 경기가 있으면 그대로 두고 알림) */
const wantMode=opts&&opts.mode;
if(wantMode&&MD[wantMode]&&S.cfg.mode!==wantMode){
  const started=S.log.length&&!S.over;
  if(!started){S=fresh(defCfg(wantMode),S.teams.map(T=>({name:T.name,roster:T.roster})));K.save(KEY,S);}
  else setTimeout(()=>K.toast("진행 중인 "+MD[S.cfg.mode].name+" 경기가 있어요 · 위쪽에서 "+MD[wantMode].name+"(으)로 바꿀 수 있어요","bad",3600),300);
}
let undoStack=[],lastSave=0,lastSec=-1;
const save=()=>K.save(KEY,S);
const COL=t=>t?"var(--blue)":"var(--red)";
const FH=()=>S.cfg.mode==="fh";
const M=()=>MD[S.cfg.mode];
const BG=K.bingoKit({el:$("skBingo"),key:"stick",get:()=>S,teams:()=>S.teams.map((T,t)=>({name:T.name,color:COL(t),roster:T.roster})),
  missions:["어시스트 골","골키퍼 선방","가로채기(인터셉트)","속공 골","5명 이상 패스 연결 골","백핸드 골","슛 블로킹","드리블 돌파"],bonusDef:1,unit:"골",hint:"선수가 골을 넣으면 그 칸이 채워지고",
  apply:(t,p)=>{S.teams[t].bg=(S.teams[t].bg||0)+p;},snap:()=>snap(),after:()=>{save();draw();}});
function snap(){undoStack.push(JSON.stringify(Object.assign({},S,{running:false})));if(undoStack.length>150)undoStack.shift();}
function undo(){
  if(!undoStack.length)return;
  const keep={clock:S.clock,gt:S.gt,running:S.running,tout:S.tout};
  S=Object.assign(JSON.parse(undoStack.pop()),keep);K.closeModal();save();draw();K.toast("되돌렸습니다","",1200);
}
const score=t=>S.teams[t].g.reduce((a,b)=>a+b,0)+S.teams[t].og+(S.teams[t].bg||0);
const P=()=>S.cfg.pers;
const isOt=p=>p>P();
const perName=p=>isOt(p)?"연장":P()===1?"경기":FH()&&P()===2?(p===1?"전반":"후반"):p+M().unit;
const limOf=p=>(isOt(p)?S.cfg.ot:S.cfg.len)*60000;
const lim=()=>limOf(S.period);
const minute=()=>{let m=0;for(let p=1;p<S.period;p++)m+=limOf(p)/60000;return Math.floor(S.clock/60000)+1+m;};
const fmtS=ms=>{if(!isFinite(ms))return "—";const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
/* 팀 인원을 줄이는 벌: 필드하키 g(그린)·y(옐로)·r(레드), 플로어볼 2·5·m(매치 → 팀 5분). 플로어볼 10분 개인은 인원 그대로 */
const KIND={g:{n:"그린 카드",min:2,short:true},y:{n:"옐로 카드",min:0,short:true},r:{n:"레드 카드",min:Infinity,short:true},
  "2":{n:"2분",min:2,short:true},"5":{n:"5분",min:5,short:true},"10":{n:"10분 개인",min:10,short:false},m:{n:"매치 페널티",min:5,short:true}};
const kMin=k=>k==="y"?(S.cfg.yel||5):KIND[k].min;
const active=t=>S.susp.filter(x=>x.t===t&&KIND[x.k].short);
const onCourt=t=>Math.max(1,S.cfg.court-active(t).length);

function addLog(o){o.min=minute();o.per=S.period;S.log.unshift(o);if(S.log.length>100)S.log.pop();}
function fx(t,txt){K.fx.play("goal",$("score"+t),{text:txt});}

/* ---------- 골 ---------- */
function goal(t,i){
  if(S.over||S.pk)return;snap();
  const T=S.teams[t],ps=S.ps===t,pc=S.pcOpen===t;
  if(i>=0)T.g[i]++;else T.og++;
  addLog({t,k:"g",who:i>=0?T.roster[i]:null,ps,pc});
  if(ps)S.ps=-1;if(pc)S.pcOpen=-1;
  /* 플로어볼: 2분 벤치 페널티를 받아 인원이 적은 팀이 실점하면 가장 먼저 끝나는 2분 페널티 하나가 끝난다 */
  let rel=null;
  if(!FH()&&onCourt(1-t)<onCourt(t)){
    const c=S.susp.filter(x=>x.t===1-t&&x.k==="2").sort((a,b)=>a.until-b.until)[0];
    if(c){S.susp.splice(S.susp.indexOf(c),1);rel=S.teams[1-t].roster[c.i]||"선수";}
  }
  BG.hit(t,i);
  save();draw();K.bump($("score"+t));fx(t,pc?"PC 골!":"골!");K.snd.fanfare();
  K.toast((ps?(FH()?"페널티 스트로크 ":"페널티 샷 "):pc?"PC ":"")+"골! "+T.name+(i>=0?" · "+T.roster[i]:"")+(rel?" · "+rel+" 2분 페널티 끝":""),"bingo",2600);
  if(S.ot&&isOt(S.period)&&!S.over){setTimeout(()=>{S.running=false;K.wake(false);finish();},500);}
}
function miss(t,i){
  if(S.over||S.pk||S.ps!==t)return;snap();
  const T=S.teams[t];S.ps=-1;addLog({t,k:"psx",who:T.roster[i]});
  save();draw();K.snd.stop();K.toast(T.roster[i]+(FH()?" 페널티 스트로크 실패":" 페널티 샷 실패"),"",1600);
}
function gkSave(t){
  if(S.over||S.pk)return;snap();
  const T=S.teams[t];T.sv=(T.sv||0)+1;addLog({t,k:"sv"});
  if(S.ps===1-t)S.ps=-1;
  save();draw();K.fx.play("kin",$("save"+t),{text:"선방!"});K.snd.chime();
}

/* ---------- 카드·벤치 페널티 ---------- */
const CNT={g:"c1",y:"c2",r:"c3","2":"c1","5":"c2",m:"c3","10":"c4"};
function penal(t,i,k){
  if(S.over)return;
  const T=S.teams[t],n=T.roster[i];
  if(T.c3[i]){K.toast(n+" 선수는 이미 퇴장했어요","bad",2200);return;}
  if(k!=="r"&&k!=="m"&&S.susp.some(x=>x.t===t&&x.i===i&&x.k===k)){K.toast(n+" 선수는 이미 "+KIND[k].n+" 중이에요","bad",2200);return;}
  snap();T[CNT[k]][i]++;
  if(k==="r"||k==="m")S.susp=S.susp.filter(x=>!(x.t===t&&x.i===i));
  const mn=kMin(k);
  S.susp.push({t,i,k,until:isFinite(mn)?S.gt+mn*60000:Infinity});
  addLog({t,k:"p",pk:k,who:n});
  K.snd.whistle(k==="r"||k==="m"?3:2);
  const msg=k==="r"?n+" 레드 카드 · 퇴장 · "+T.name+" 남은 경기 "+onCourt(t)+"명":
    k==="m"?n+" 매치 페널티 · 퇴장 · "+T.name+" 5분 동안 "+onCourt(t)+"명":
    k==="10"?n+" 10분 개인 페널티 · 다른 선수가 들어와요(인원 그대로)":
    n+" "+KIND[k].n+(KIND[k].n.endsWith("카드")?" · "+mn+"분":"")+" · "+T.name+" "+onCourt(t)+"명으로 경기";
  K.toast(msg,"bad",3000);
  if(k==="r"||k==="m")K.fx.play("out",$("score"+t));
  save();draw();
}
function suspTick(){
  const done=S.susp.filter(x=>x.until<=S.gt);
  if(!done.length)return;
  S.susp=S.susp.filter(x=>x.until>S.gt);
  done.forEach(x=>{const T=S.teams[x.t],n=T.roster[x.i]||"선수";
    K.toast(x.k==="m"?T.name+" 매치 페널티 5분 끝 · 다른 선수가 들어갈 수 있어요":n+" "+KIND[x.k].n+" 끝 · 들어올 수 있어요","bingo",3000);});
  K.snd.bonus();save();draw();
}

/* ---------- 타임아웃 (플로어볼만, 경기당 1번 30초) ---------- */
function timeout(t){
  if(FH()||S.over||S.pk)return;
  const T=S.teams[t];
  if(T.to){K.toast(T.name+"은(는) 타임아웃을 이미 썼어요 (경기당 1번)","bad",2400);return;}
  snap();T.to=1;S.running=false;K.wake(false);S.tout={t,left:30000};
  addLog({t,k:"to"});K.snd.whistle(1);save();draw();K.toast(T.name+" 타임아웃 (30초)","",2400);
}

/* ---------- 경기 흐름 ---------- */
function start(){if(S.over||S.periodEnd||S.pk)return;if(S.tout)S.tout=null;S.running=true;K.wake(true);draw();if(S.clock===0)K.snd.whistle(1);}
function stop(){S.running=false;K.wake(false);save();draw();}
function endPeriod(){
  S.running=false;S.periodEnd=true;S.ps=-1;S.pcOpen=-1;K.wake(false);
  const a=score(0),b=score(1),regEnd=S.period===P(),otEnd=isOt(S.period);
  K.snd.whistle(regEnd||otEnd?3:2);
  if(regEnd||otEnd){
    if(a!==b||S.cfg.tie==="draw"){finish();return;}
    if(regEnd&&S.cfg.tie==="ot"&&!FH()&&!S.ot){S.ot=true;K.toast("동점! 연장 "+S.cfg.ot+"분 · 먼저 골을 넣는 팀이 이겨요","",3600);}
    else{S.pk={k:[[],[]],first:0};K.toast("동점! "+(FH()?"슛아웃":"페널티 샷")+"으로 승부를 가립니다","",3600);}
  }else{
    const brk=FH()?(P()===4?(S.period===2?"하프타임 10분":"쉬는 시간 2분"):"쉬는 시간"):"쉬는 시간 10분";
    K.toast(perName(S.period)+" 종료 · "+brk,"",3000);
  }
  save();draw();
}
function nextPeriod(){
  if(!S.periodEnd||S.over||S.pk)return;
  const max=S.ot?P()+1:P();if(S.period>=max)return;
  S.period++;S.clock=0;S.periodEnd=false;undoStack=[];save();draw();K.toast(perName(S.period)+" 준비 · 시작을 누르세요","",2000);
}
function pkTurn(){const p=S.pk;return p.k[0].length===p.k[1].length?p.first:1-p.first;}
function pkSum(t){return S.pk.k[t].reduce((a,b)=>a+b,0);}
function pkDecided(){
  const p=S.pk,a=pkSum(0),b=pkSum(1),n0=p.k[0].length,n1=p.k[1].length;
  if(n0<=5&&n1<=5){if(a+(5-n0)<b)return 1;if(b+(5-n1)<a)return 0;}
  if(n0>=5&&n0===n1&&a!==b)return a>b?0:1;
  return -1;
}
function pkKick(res){
  if(!S.pk||S.over)return;snap();
  const t=pkTurn();S.pk.k[t].push(res);
  addLog({t,k:res?"pkg":"pkx"});
  if(res){K.snd.chime();fx(t,"골!");}else K.snd.stop();
  const d=pkDecided();save();draw();
  if(d>=0)setTimeout(()=>finish(d),400);
}
function finish(wPk){
  const a=score(0),b=score(1);
  let w=a>b?0:b>a?1:(wPk!==undefined?wPk:-1);
  S.over={w};S.running=false;S.tout=null;S.susp=[];S.ps=-1;S.pcOpen=-1;S.periodEnd=true;save();draw();K.snd.fanfare();
  const T=S.teams;let st="";
  [0,1].forEach(t=>{const tt=T[t],sc=tt.roster.map((n,i)=>tt.g[i]?n+(tt.g[i]>1?" "+tt.g[i]+"골":""):null).filter(Boolean);
    if(sc.length)st+="<div>"+esc(tt.name)+" 득점: <b>"+esc(sc.join(", "))+"</b></div>";});
  const best=topPts();if(best)st+="<div>최고 포인트(골+도움): <b>"+esc(best)+"</b></div>";
  [0,1].forEach(t=>{if(T[t].sv)st+="<div style=\"color:var(--muted)\">"+esc(T[t].name)+" 골키퍼 선방 "+T[t].sv+"번 ("+savePct(t)+"%)</div>";});
  if(S.pk)st+="<div style=\"color:var(--muted)\">"+(FH()?"슛아웃 ":"페널티 샷 ")+pkSum(0)+" : "+pkSum(1)+"</div>";
  K.modal({sub:M().name+" · 경기 종료",title:w<0?"무승부":T[w].name+" 승리",color:w<0?"var(--fg)":COL(w),score:a+" : "+b,stats:st,
    buttons:[{label:"되돌리기",fn:undo},{label:"닫기"}]});
  ctx.store(makeRec());
}
function topPts(){
  let best=0,who=[];
  S.teams.forEach(T=>T.roster.forEach((n,i)=>{const p=T.g[i]+T.a[i];if(p>best){best=p;who=[n];}else if(best&&p===best)who.push(n);}));
  return best?who.join(", ")+" "+best+"점":"";
}
function savePct(t){const sv=S.teams[t].sv||0,ga=score(1-t)-(S.teams[1-t].bg||0);return sv+ga?Math.round(sv*100/(sv+ga)):0;}
function penNote(T,i){
  return FH()?[T.c1[i]?"그린 "+T.c1[i]:"",T.c2[i]?"옐로 "+T.c2[i]:"",T.c3[i]?"레드":""].filter(Boolean).join(" "):
    [T.c1[i]?"2분 "+T.c1[i]:"",T.c2[i]?"5분 "+T.c2[i]:"",T.c4[i]?"10분 "+T.c4[i]:"",T.c3[i]?"매치":""].filter(Boolean).join(" ");
}
function makeRec(){
  if(!S.mid)S.mid=K.newId();
  const T=S.teams,a=score(0),b=score(1),d=[];
  S.log.slice().reverse().forEach(l=>{
    const tn=T[l.t].name;
    if(l.k==="g")d.push(l.min+"' "+(l.pc?"PC 골":l.ps?(FH()?"페널티 스트로크 골":"페널티 샷 골"):"골")+" · "+tn+(l.who?" "+l.who:""));
    else if(l.k==="p")d.push(l.min+"' "+KIND[l.pk].n+" · "+tn+" "+l.who);
    else if(l.k==="to")d.push(l.min+"' 타임아웃 · "+tn);
  });
  [0,1].forEach(t=>{if(T[t].sv)d.push(T[t].name+" 골키퍼 선방 "+T[t].sv+" ("+savePct(t)+"%)");if(FH()&&T[t].pc)d.push(T[t].name+" 페널티 코너 "+T[t].pc+"번");});
  if(S.pk)d.push((FH()?"슛아웃 ":"페널티 샷 ")+pkSum(0)+" : "+pkSum(1));
  if(BG.summary())d.push(BG.summary());
  const w=S.over?S.over.w:null;
  return{id:S.mid,sport:"stick",sportName:M().name,at:Date.now(),done:!!S.over,
    teams:T.map((t,i)=>({name:t.name,score:score(i)})),winner:S.over?(w<0?"무승부":T[w].name):null,
    summary:a+" : "+b+(S.ot?" (연장)":"")+(S.pk?" ("+(FH()?"슛아웃 ":"페널티 샷 ")+pkSum(0)+":"+pkSum(1)+")":""),details:d,
    players:T.flatMap(t=>t.roster.map((n,i)=>({team:t.name,name:n,pts:t.g[i],note:[t.a[i]?"도움 "+t.a[i]:"",penNote(t,i)].filter(Boolean).join(" ")})))};
}
function newGame(cfg){BG.reset();S=fresh(cfg||S.cfg,S.teams.map(T=>({name:T.name,roster:T.roster})));undoStack=[];K.closeModal();save();draw();}

/* ---------- 그리기 ---------- */
function drawClock(){
  $("per").textContent=perName(S.period);
  if(!S.running)K.fillTime("sk",S.clock,true);
  const c=$("clock");c.textContent=K.fmtUp(S.clock);c.className="clock"+(lim()-S.clock<60000&&!S.periodEnd?" low":"");
  const g=$("goBtn");g.textContent=S.running?"정지":(S.clock===0?"시작":"재개");g.classList.toggle("run",S.running);
  const st=$("state");
  st.textContent=S.over?"경기 종료":S.pk?(FH()?"슛아웃":"페널티 샷")+" 진행 중":S.periodEnd?perName(S.period)+" 종료":S.tout?"타임아웃":S.running?perName(S.period)+" 진행 중 · "+(lim()/60000)+"분"+(isOt(S.period)?" · 먼저 넣으면 끝":""):"정지 · "+(lim()/60000)+"분";
  st.classList.toggle("live",S.running);
  const tb=$("toBox");tb.hidden=!S.tout;
  if(S.tout){$("toT").textContent=S.teams[S.tout.t].name+" 타임아웃";$("toT").style.color=COL(S.tout.t);$("toC").textContent=fmtS(S.tout.left);$("toC").classList.toggle("low",S.tout.left<=10000);}
  drawSusp();
}
function drawSusp(){
  const box=$("suspBox"),list=S.susp.slice().sort((a,b)=>a.until-b.until);
  box.hidden=!list.length;
  const sig=list.map(x=>x.t+":"+x.i+":"+x.k+":"+x.until+":"+S.susp.indexOf(x)+":"+(S.teams[x.t].roster[x.i]||"")).join("|");
  if(box._sig!==sig){
    box._sig=sig;
    box.innerHTML=list.length?'<div class="lbl">'+(FH()?"카드로 나가 있는 선수":"페널티 벤치")+'</div>'+list.map(x=>{const T=S.teams[x.t];
      return '<div class="hb-sr" style="--tc:'+COL(x.t)+'"><span class="nm">'+esc(T.roster[x.i]||"선수")+'</span><span class="k">'+KIND[x.k].n+(KIND[x.k].short?" · 팀 −1명":" · 인원 그대로")+'</span><span class="tm"></span><button class="small op" type="button" data-unsusp="'+S.susp.indexOf(x)+'" aria-label="일찍 끝내기">✕</button></div>';}).join(""):"";
  }
  box.querySelectorAll(".tm").forEach((el,j)=>{const left=list[j].until-S.gt;el.textContent=fmtS(left);el.classList.toggle("low",left<=10000);});
  [0,1].forEach(t=>{
    const n=onCourt(t),cp=$("court"+t);cp.textContent="코트 "+n+"명";cp.className="pill"+(n<S.cfg.court?" bad":"");
    S.teams[t].roster.forEach((_,i)=>{const el=R.querySelector('[data-sb="'+t+':'+i+'"]');if(!el)return;
      const x=S.susp.find(s=>s.t===t&&s.i===i&&s.k!=="r");el.textContent=x?KIND[x.k].n.replace(" 카드","")+" "+fmtS(x.until-S.gt):"";el.hidden=!x;});
  });
}
function draw(){
  const fh=FH(),m=M();
  R.classList.toggle("sk-isfh",fh);R.classList.toggle("sk-isfb",!fh);
  $("skFh").setAttribute("aria-pressed",String(fh));$("skFb").setAttribute("aria-pressed",String(!fh));
  $("skHint").textContent=fh?"FIH 규칙 · 11명 · 15분 × 4쿼터":"IFF 규칙 · 6명(필드 5 + 골키퍼) · 20분 × 3피리어드";
  [0,1].forEach(t=>{
    const T=S.teams[t],n=T.roster.length;
    K.setVal("tname"+t,T.name);
    $("score"+t).innerHTML=score(t)+(S.pk?"<small>("+pkSum(t)+")</small>":"");
    const sum=k=>T[k].reduce((a,b)=>a+b,0);
    const cp=$("cards"+t);
    cp.innerHTML=fh?"<span class=\"gcard\"></span> "+sum("c1")+" &nbsp;<span class=\"ycard\"></span> "+sum("c2")+(sum("c3")?" &nbsp;<span class=\"rcard\"></span> "+sum("c3"):"")+(T.bg?" &nbsp; 빙고 +"+T.bg:""):
      "페널티 "+T.roster.reduce((a,_,i)=>a+T.c1[i]*2+T.c2[i]*5+T.c4[i]*10,0)+"분"+(sum("c3")?" · 매치 "+sum("c3"):"")+(T.bg?" &nbsp; 빙고 +"+T.bg:"");
    cp.className="pill";
    $("pc"+t).textContent="페널티 코너 "+(T.pc||0);$("pc"+t).hidden=!fh;
    $("tout"+t).textContent="타임아웃 "+(T.to?0:1);$("tout"+t).className="pill"+(T.to?" dash":"");$("tout"+t).hidden=fh;
    $("save"+t).textContent="GK 선방 "+(T.sv||0)+(T.sv?" · "+savePct(t)+"%":"");
    $("rh"+t).textContent=T.name+" 선수";$("nl"+t).textContent=T.name+" 명단 ("+n+"명)";
    let h="<div class=\"prow sk head\"><span>이름</span><span style=\"text-align:center\">골</span><span style=\"text-align:center\">도움</span><span style=\"text-align:center\">"+(fh?"카드":"페널티")+"</span><span class=\"op\"></span></div>";
    for(let i=0;i<n;i++){
      const nm=T.roster[i],out=!!T.c3[i];
      const pen=fh?K.fixN("<span class=\"gcard\"></span>"+T.c1[i],"teams."+t+".c1."+i,nm+" · 그린 카드","fixc"+(T.c1[i]?"":" zero"),5)+
          K.fixN("<span class=\"ycard\"></span>"+T.c2[i],"teams."+t+".c2."+i,nm+" · 옐로 카드","fixc"+(T.c2[i]?"":" zero"),5)+
          K.fixN("<span class=\"rcard\"></span>"+T.c3[i],"teams."+t+".c3."+i,nm+" · 레드 카드","fixc"+(T.c3[i]?"":" zero"),1):
        K.fixN("2′"+T.c1[i],"teams."+t+".c1."+i,nm+" · 2분 페널티","fixc"+(T.c1[i]?"":" zero"),9)+
          K.fixN("5′"+T.c2[i],"teams."+t+".c2."+i,nm+" · 5분 페널티","fixc"+(T.c2[i]?"":" zero"),9)+
          K.fixN("10′"+T.c4[i],"teams."+t+".c4."+i,nm+" · 10분 개인 페널티","fixc"+(T.c4[i]?"":" zero"),9);
      const ps=S.ps===t?"<button class=\"b2\" type=\"button\" data-goal=\""+i+"\" data-t=\""+t+"\">"+(fh?"스트로크 골":"샷 골")+"</button><button type=\"button\" data-miss=\""+i+"\" data-t=\""+t+"\">실패</button>":
        "<button class=\"b2\" type=\"button\" data-goal=\""+i+"\" data-t=\""+t+"\">골</button><button type=\"button\" data-ast=\""+i+"\" data-t=\""+t+"\">도움</button>";
      const pb=fh?"<button class=\"bgr\" type=\"button\" data-pen=\"g\" data-i=\""+i+"\" data-t=\""+t+"\">그린</button><button class=\"by\" type=\"button\" data-pen=\"y\" data-i=\""+i+"\" data-t=\""+t+"\">옐로</button><button class=\"br\" type=\"button\" data-pen=\"r\" data-i=\""+i+"\" data-t=\""+t+"\">레드</button>":
        "<button class=\"b2m\" type=\"button\" data-pen=\"2\" data-i=\""+i+"\" data-t=\""+t+"\">2분</button><button class=\"by\" type=\"button\" data-pen=\"5\" data-i=\""+i+"\" data-t=\""+t+"\">5분</button><button type=\"button\" data-pen=\"10\" data-i=\""+i+"\" data-t=\""+t+"\">10분</button><button class=\"br\" type=\"button\" data-pen=\"m\" data-i=\""+i+"\" data-t=\""+t+"\">매치</button>";
      h+="<div class=\"prow sk"+(out?" out":"")+"\"><span class=\"pn\">"+esc(nm)+(out?"<em>퇴장</em>":"")+"<em class=\"hb-sb\" data-sb=\""+t+":"+i+"\" hidden></em></span>"+
        K.fixN(T.g[i],"teams."+t+".g."+i,nm+" · 골(팀 점수도 함께)")+K.fixN(T.a[i],"teams."+t+".a."+i,nm+" · 도움","fl")+
        "<span class=\"fixcards\">"+pen+"</span><span class=\"btns op\">"+ps+pb+"</span></div>";
    }
    $("r"+t).innerHTML=h;
    K.setVal("ros"+t,T.roster.join("\n"));
  });
  const max=S.ot?P()+1:P();
  $("nextBtn").hidden=!(S.periodEnd&&S.period<max&&!S.over&&!S.pk);
  $("nextBtn").textContent=perName(S.period+1)+" 시작";
  $("endBtn").hidden=S.periodEnd||!!S.over;$("endBtn").textContent="이번 "+(isOt(S.period)?"연장":P()===1?"경기":fh&&P()===2?"하프":m.unit)+" 종료";
  const pb=$("psBox");pb.hidden=S.ps<0;
  if(S.ps>=0){$("psT").textContent=S.teams[S.ps].name+(fh?" 페널티 스트로크":" 페널티 샷");$("psT").style.color=COL(S.ps);}
  R.querySelectorAll("[data-ps]").forEach(b=>b.classList.toggle("on",+b.dataset.ps===S.ps));
  const cb=$("pcBox");cb.hidden=!(fh&&S.pcOpen>=0);
  if(S.pcOpen>=0){$("pcT").textContent=S.teams[S.pcOpen].name+" 페널티 코너";$("pcT").style.color=COL(S.pcOpen);}
  const pk=$("pkBox");pk.hidden=!S.pk;$("pkLbl").textContent=fh?"슛아웃":"페널티 샷";
  if(S.pk){
    [0,1].forEach(t=>{
      $("pkn"+t).textContent=S.teams[t].name;
      const k=S.pk.k[t],n=Math.max(5,S.pk.k[0].length,S.pk.k[1].length);
      let h="";for(let i=0;i<n;i++)h+=i<k.length?(k[i]?"<i class=\"g\"></i>":"<i class=\"x\"></i>"):"<i></i>";
      $("pkk"+t).innerHTML=h;$("pks"+t).textContent=pkSum(t);
    });
    const tt=pkTurn(),n=S.pk.k[tt].length+1;
    $("pkTurn").innerHTML=S.over?"승부 끝":"<span style=\"color:"+COL(tt)+"\">"+esc(S.teams[tt].name)+"</span> "+n+"번째 선수"+(n>5?" · 서든데스":"");
  }
  $("log").innerHTML=S.log.length?S.log.slice(0,14).map(l=>{
    const T=S.teams[l.t],col=COL(l.t),mm="<span class=\"p\" style=\"--c:"+col+"\">"+l.min+"'</span>";
    if(l.k==="g")return "<li>"+mm+"<span><b>"+(l.pc?"PC 골":l.ps?(fh?"스트로크 골":"페널티 샷 골"):"골")+"</b> · "+esc(T.name)+(l.who?" "+esc(l.who):"")+"</span></li>";
    if(l.k==="a")return "<li>"+mm+"<span>도움 · "+esc(T.name)+" "+esc(l.who)+"</span></li>";
    if(l.k==="psx")return "<li>"+mm+"<span>"+(fh?"페널티 스트로크":"페널티 샷")+" 실패 · "+esc(T.name)+" "+esc(l.who)+"</span></li>";
    if(l.k==="sv")return "<li>"+mm+"<span>골키퍼 선방 · "+esc(T.name)+"</span></li>";
    if(l.k==="pc")return "<li>"+mm+"<span>페널티 코너 · "+esc(T.name)+"</span></li>";
    if(l.k==="p"){const c=l.pk==="g"?"<span class=\"gcard\"></span> ":l.pk==="y"?"<span class=\"ycard\"></span> ":l.pk==="r"?"<span class=\"rcard\"></span> ":"";
      return "<li>"+mm+"<span>"+c+"<b>"+KIND[l.pk].n+"</b> · "+esc(T.name)+" "+esc(l.who)+"</span></li>";}
    if(l.k==="to")return "<li>"+mm+"<span>타임아웃 · "+esc(T.name)+"</span></li>";
    if(l.k==="m")return "<li><span class=\"p\" style=\"--c:"+col+"\">−1</span><span>"+esc(T.name)+" <span class=\"x\">점수 정정</span></span></li>";
    return "<li><span class=\"p\" style=\"--c:"+col+"\">"+(fh?"SO":"PS")+"</span><span>"+(fh?"슛아웃":"페널티 샷")+" · "+esc(T.name)+" "+(l.k==="pkg"?"<b>성공</b>":"<span class=\"x\">실패</span>")+"</span></li>";
  }).join(""):"<li class=\"empty\">아직 기록이 없습니다. 선수 옆 골·도움·"+(fh?"카드":"페널티")+" 버튼으로 기록하세요.</li>";
  $("undoBtn").disabled=!undoStack.length;
  BG.draw();
  $("lblLen").textContent=(fh?"쿼터":"피리어드")+" 시간(분)";$("lblPers").textContent=(fh?"쿼터":"피리어드")+" 수";
  K.setVal("cfgLen",S.cfg.len);$("cfgPers").value=String(S.cfg.pers);
  $("cfgCourt").innerHTML=m.courts.map(c=>"<option value=\""+c+"\">"+c+"명"+(c===m.court?" (정식)":"")+"</option>").join("");$("cfgCourt").value=String(S.cfg.court);
  $("cfgTie").innerHTML=(fh?[["so","슛아웃"],["draw","무승부"]]:[["ot","연장 후 페널티 샷"],["so","바로 페널티 샷"],["draw","무승부"]]).map(o=>"<option value=\""+o[0]+"\">"+o[1]+"</option>").join("");
  $("cfgTie").value=S.cfg.tie;K.setVal("cfgOt",S.cfg.ot);$("cfgYel").value=String(S.cfg.yel||5);
  drawClock();
}

/* ---------- 이벤트 ---------- */
K.fixKit(R,{get:()=>S,snap,after:()=>{save();draw();}});
$("goBtn").onclick=()=>{S.running?stop():start();};
K.bindTime(R,()=>S.clock,(k,v)=>{
  v=Math.max(0,Math.min(lim(),v));S.gt=Math.max(0,S.gt+(v-S.clock));S.clock=v;
  if(S.periodEnd&&!S.pk&&!S.over&&v<lim())S.periodEnd=false;
  save();draw();
},{full:()=>0,stop:()=>stop()});
$("endBtn").onclick=()=>{if(S.over||S.periodEnd)return;snap();endPeriod();};
$("nextBtn").onclick=nextPeriod;
$("pkGoal").onclick=()=>pkKick(1);
$("pkMiss").onclick=()=>pkKick(0);
$("undoBtn").onclick=undo;
$("toEnd").onclick=()=>{S.tout=null;save();draw();};
$("psX").onclick=()=>{S.ps=-1;save();draw();};
$("pcX").onclick=()=>{S.pcOpen=-1;save();draw();};
K.arm($("newBtn"),"새 경기",()=>{newGame();K.toast("새 경기 준비 완료 (팀 이름·명단 유지)","",1800);});
function setMode(mode){
  if(S.cfg.mode===mode)return;
  const started=S.log.length||score(0)||score(1);
  if(started&&!S.over&&!confirmMode){confirmMode=mode;K.toast("경기 기록이 있어요. 한 번 더 누르면 "+MD[mode].name+" 새 경기로 바꿔요","bad",3000);setTimeout(()=>{confirmMode=null;},3000);return;}
  confirmMode=null;
  newGame(defCfg(mode));K.toast(MD[mode].name+" 모드 · 새 경기 준비 완료 (팀 이름·명단 유지)","",2200);
}
let confirmMode=null;
$("skFh").onclick=()=>{if(confirmMode==="fh"||!confirmMode)setMode("fh");};
$("skFb").onclick=()=>{if(confirmMode==="fb"||!confirmMode)setMode("fb");};
R.addEventListener("click",e=>{
  let b;
  if(b=e.target.closest("[data-goal]")){goal(+b.dataset.t,+b.dataset.goal);return;}
  if(b=e.target.closest("[data-miss]")){miss(+b.dataset.t,+b.dataset.miss);return;}
  if(b=e.target.closest("[data-ast]")){const t=+b.dataset.t,i=+b.dataset.ast;if(S.over)return;snap();S.teams[t].a[i]++;addLog({t,k:"a",who:S.teams[t].roster[i]});save();draw();K.toast(S.teams[t].roster[i]+" 도움 +1","",1300);return;}
  if(b=e.target.closest("[data-pen]")){penal(+b.dataset.t,+b.dataset.i,b.dataset.pen);return;}
  if(b=e.target.closest("[data-og]")){goal(+b.dataset.og,-1);return;}
  if(b=e.target.closest("[data-sv]")){gkSave(+b.dataset.sv);return;}
  if(b=e.target.closest("[data-tout]")){timeout(+b.dataset.tout);return;}
  if(b=e.target.closest("[data-pcn]")){const t=+b.dataset.pcn;if(S.over||S.pk||!FH())return;snap();S.teams[t].pc=(S.teams[t].pc||0)+1;S.pcOpen=t;S.ps=-1;
    if(S.running)stop();addLog({t,k:"pc"});K.snd.whistle(1);K.toast(S.teams[t].name+" 페널티 코너","",2000);save();draw();return;}
  if(b=e.target.closest("[data-ps]")){const t=+b.dataset.ps;if(S.over||S.pk)return;S.ps=S.ps===t?-1:t;
    if(S.ps>=0){S.pcOpen=-1;if(S.running)stop();K.snd.whistle(1);K.toast(S.teams[t].name+(FH()?" 페널티 스트로크":" 페널티 샷")+" · 선수의 골/실패를 누르세요","",2600);}save();draw();return;}
  if(b=e.target.closest("[data-unsusp]")){const x=S.susp[+b.dataset.unsusp];if(!x)return;snap();S.susp.splice(+b.dataset.unsusp,1);save();draw();
    K.toast((S.teams[x.t].roster[x.i]||"선수")+" "+KIND[x.k].n+" 시간을 끝냈어요","",1600);return;}
  if(b=e.target.closest("[data-minus]")){const t=+b.dataset.minus,T=S.teams[t];if(score(t)<=0||S.over)return;snap();
    if(T.og>0)T.og--;else{const i=T.g.findIndex(x=>x>0);if(i>=0)T.g[i]--;else if(T.bg)T.bg--;}
    addLog({t,k:"m"});save();draw();return;}
});
R.addEventListener("input",e=>{const el=e.target;if(el.id==="tname0"||el.id==="tname1"){const t=+el.id.slice(-1);S.teams[t].name=el.value;$("rh"+t).textContent=el.value+" 선수";save();}});
R.addEventListener("change",e=>{
  const el=e.target;
  if(el.id==="ros0"||el.id==="ros1"){
    const t=+el.id.slice(-1),list=K.parseList(el.value,MAXP);if(!list.length){draw();return;}
    snap();
    const T=S.teams[t],old=T.roster,keys=["g","a","c1","c2","c3","c4"],nw={};
    keys.forEach(k=>nw[k]=z(MAXP));
    const map={};list.forEach((n,j)=>{const i=old.indexOf(n);if(i>=0){keys.forEach(k=>nw[k][j]=T[k][i]);map[i]=j;}});
    keys.forEach(k=>T[k]=nw[k]);T.roster=list;
    S.susp=S.susp.filter(x=>x.t!==t||map[x.i]!=null).map(x=>x.t===t?Object.assign(x,{i:map[x.i]}):x);
    save();draw();
  }
  else if(["cfgLen","cfgPers","cfgCourt","cfgTie","cfgOt","cfgYel"].includes(el.id)){
    const C=S.cfg;
    C.len=Math.max(1,Math.min(35,+$("cfgLen").value||M().len));C.pers=+$("cfgPers").value||M().pers;C.court=+$("cfgCourt").value||M().court;
    C.tie=$("cfgTie").value;C.ot=Math.max(1,Math.min(20,+$("cfgOt").value||10));C.yel=+$("cfgYel").value||5;
    if(S.period>P()&&!S.ot)S.period=P();
    save();draw();
  }
});
draw();
return{
  record:makeRec,
  tick(dt,now){
    if(S.tout){S.tout.left-=dt;
      if(S.tout.left<=0){S.tout=null;K.snd.buzzer();K.toast("타임아웃 끝 · 재개를 누르세요","",3000);save();draw();}
      else{const s=Math.ceil(S.tout.left/1000);if(s!==lastSec){lastSec=s;if(s<=5)K.snd.tick(6-s);drawClock();}}}
    if(!S.running)return;
    const d=Math.min(dt,lim()-S.clock);
    S.clock+=d;S.gt+=d;
    if(S.susp.length)suspTick();
    if(S.clock>=lim()){endPeriod();return;}
    if(now-lastSave>1000){save();lastSave=now;}
    drawClock();
  },
  key(e){
    if(e.code==="Space"){e.preventDefault();S.running?stop():start();}
    else if(e.key==="z"||e.key==="Z")undo();
  },
  destroy(){if(S.running){S.running=false;save();}}
};
}};
