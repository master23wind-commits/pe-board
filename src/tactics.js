/* ================= 전술판: 종목 경기장 위에서 선수·공을 옮기고 화살표로 움직임을 그린다 =================
   - 점수판 위쪽 '전술판' 버튼으로 연다. 넓은 화면은 오른쪽에 붙어(점수판은 왼쪽으로 줄어 그대로 보임), 좁은 화면은 전체 화면.
   - 경기장 좌표는 미터(x = 길이 방향, y = 너비 방향). 세로 화면이면 그림만 90° 돌린다(저장 값은 그대로).
   - 장면(scene)마다 말 위치와 선을 저장. '+ 장면'을 누르면 화살표 끝으로 선수·공이 옮겨진 다음 장면이 생기고, '재생'으로 장면 사이를 움직여 보여 준다.
   - 저장: pe-tac-<경기장 키> = {sc:[{tok,ln}], si, sv:[{n,sc,at}]}  (pe-로 시작하니 백업에 함께 담긴다) */
(()=>{
const TC=["#ff5a3c","#38aefc","#a3a3a3"];
const TN=["홍","청","3팀"];
const FLOOR="#5b4330",GRASS="#1f5a36",ICE="#dcebf5";
const f=n=>+n.toFixed(2),EN=K.LANG==="en";
/* ---- 그림 조각 (모든 선은 화면 기준 두께) ---- */
const ln=(x1,y1,x2,y2,a)=>'<line x1="'+f(x1)+'" y1="'+f(y1)+'" x2="'+f(x2)+'" y2="'+f(y2)+'"'+(a||"")+'/>';
const rc=(x,y,w,h,a)=>'<rect x="'+f(Math.min(x,x+w))+'" y="'+f(Math.min(y,y+h))+'" width="'+f(Math.abs(w))+'" height="'+f(Math.abs(h))+'"'+(a||"")+'/>';
const ci=(x,y,r,a)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'"'+(a||"")+'/>';
const pa=(d,a)=>'<path d="'+d+'"'+(a||"")+'/>';
const tx=(x,y,s,sz,a)=>'<text x="'+f(x)+'" y="'+f(y)+'" font-size="'+f(sz)+'" text-anchor="middle" class="tc-lbl"'+(a||"")+'>'+s+'</text>';
const DASH=' stroke-dasharray="6 5"',THICK=' stroke-width="4"';
const spot=(x,y,r)=>ci(x,y,r,' fill="#fff" stroke="none"');
/* 농구 한쪽 끝: x0 = 엔드라인, s = 코트 안쪽 방향(+1/-1) */
const bbEnd=(x0,s)=>{const bx=x0+s*1.575,cx=x0+s*2.99;
  return rc(x0,5.05,s*5.8,4.9)+ci(x0+s*5.8,7.5,1.8)+ln(x0+s*1.2,6.6,x0+s*1.2,8.4,THICK)+ci(bx,7.5,.23,' stroke="#ff8a3d"')+
    ln(x0,.9,cx,.9)+ln(x0,14.1,cx,14.1)+pa("M"+f(cx)+" .9A6.75 6.75 0 0 "+(s>0?1:0)+" "+f(cx)+" 14.1");};
/* 골 지역 D자(풋살·핸드볼): 골대 기둥(y1,y2) 둘레 반지름 rr */
const dArea=(x0,s,y1,y2,rr,a,H)=>{const sw=s>0?1:0;let top,bot,st="",en="";
  if(y1-rr<0){const dx=Math.sqrt(rr*rr-y1*y1);top=[x0+s*dx,0];bot=[x0+s*dx,H];}else{top=[x0,y1-rr];bot=[x0,y2+rr];}
  return pa("M"+f(top[0])+" "+f(top[1])+"A"+rr+" "+rr+" 0 0 "+sw+" "+f(x0+s*rr)+" "+y1+"L"+f(x0+s*rr)+" "+y2+"A"+rr+" "+rr+" 0 0 "+sw+" "+f(bot[0])+" "+f(bot[1]),a);};
const goal=(x0,s,y1,y2,d)=>rc(x0,y1,-s*d,y2-y1,' fill="rgba(255,255,255,.25)"');
const mir=(W,arr,t)=>arr.map(p=>[t,W-p[1],p[2],p[3]]);
const T=(t,arr)=>arr.map(p=>[t,p[0],p[1],p[2]==null?"":p[2]]);
const roundRect=(W,H,r)=>pa("M"+r+" 0H"+(W-r)+"A"+r+" "+r+" 0 0 1 "+W+" "+r+"V"+(H-r)+"A"+r+" "+r+" 0 0 1 "+(W-r)+" "+H+"H"+r+"A"+r+" "+r+" 0 0 1 0 "+(H-r)+"V"+r+"A"+r+" "+r+" 0 0 1 "+r+" 0Z");
/* 야구·티볼: b = 누 사이, R = 외야 펜스, k = 수비 위치 배율 */
const park=(b,R,kin,kout,ten)=>{const W=R*1.5+6,H=R+10,hx=W/2,hy=H-5,d=b/Math.SQRT2,P=(x,y)=>f(hx+x)+" "+f(hy+y),Rr=R/Math.SQRT2;
  const svg='<path d="M'+P(0,0)+"L"+P(-Rr,-Rr)+"A"+R+" "+R+" 0 0 1 "+P(Rr,-Rr)+'Z" fill="#1f5a36" stroke="#fff"/>'+
    '<path d="M'+P(0,0)+"L"+P(d,-d)+"L"+P(0,-2*d)+"L"+P(-d,-d)+'Z" fill="#7a5a3a" stroke="#fff"/>'+
    ci(hx,hy-b*.67,b*.05,' fill="#9a744c"')+[[0,0],[d,-d],[0,-2*d],[-d,-d]].map(p=>rc(hx+p[0]-b*.025,hy+p[1]-b*.025,b*.05,b*.05,' fill="#fff" stroke="none"')).join("")+
    tx(hx+d+b*.12,hy-d+b*.02,"1루",b*.09,' class="tc-cl"')+tx(hx,hy-2*d-b*.1,"2루",b*.09,' class="tc-cl"')+tx(hx-d-b*.12,hy-d+b*.02,"3루",b*.09,' class="tc-cl"');
  const fi=[[0,-.67*b/kin,"1"],[0,3.5,"2"],[14,-16,"3"],[7,-23,"4"],[-14,-16,"5"],[-7,-23,"6"]].map(p=>[1,hx+p[0]*kin,hy+p[1]*kin,p[2]]);
  const fo=(ten?[[-21,-36,"7"],[-7,-43,"8"],[7,-43,"10"],[21,-36,"9"]]:[[-21,-36,"7"],[0,-43,"8"],[21,-36,"9"]]).map(p=>[1,hx+p[0]*kout,hy+p[1]*kout,p[2]]);
  return {free:1,W,H,m:2,bg:"#173f28",r:b*.065,svg:()=>svg,def:()=>fi.concat(fo,[[0,hx-b*.08,hy-b*.01,EN?"B":"타"],["b",hx+b*.03,hy-b*.03]])};};

const C={
bbFull:{n:"농구 전체 코트",W:28,H:15,m:1.2,bg:FLOOR,r:.45,svg:()=>ln(14,0,14,15)+ci(14,7.5,1.8)+bbEnd(0,1)+bbEnd(28,-1),
  def:()=>T(0,[[20,7.5,"1"],[22.5,2.2,"2"],[22.5,12.8,"3"],[26.2,4.2,"4"],[26.2,10.8,"5"]]).concat(T(1,[[21.4,7.5,"1"],[23.6,3.2,"2"],[23.6,11.8,"3"],[26.8,5.4,"4"],[26.8,9.6,"5"]]),[["b",19.5,8.1]])},
bbHalf:{n:"농구 반코트",W:14,H:15,m:1.2,bg:FLOOR,r:.45,svg:()=>pa("M14 5.7A1.8 1.8 0 0 0 14 9.3")+bbEnd(0,1),
  def:()=>T(0,[[8,7.5,"1"],[5.5,2.2,"2"],[5.5,12.8,"3"],[1.8,4.2,"4"],[1.8,10.8,"5"]]).concat(T(1,[[6.6,7.5,"1"],[4.4,3.2,"2"],[4.4,11.8,"3"],[1.2,5.4,"4"],[1.2,9.6,"5"]]),[["b",8.5,8.1]])},
bb3:{n:"3x3 코트",W:11,H:15,m:1.2,bg:FLOOR,r:.45,svg:()=>bbEnd(0,1),
  def:()=>T(0,[[8.5,7.5,"1"],[5,2.5,"2"],[5,12.5,"3"]]).concat(T(1,[[7.1,7.5,"1"],[3.9,3.5,"2"],[3.9,11.5,"3"]]),[["b",9,8.1]])},
vb:{n:"배구 코트",W:18,H:9,m:3,bg:FLOOR,r:.5,svg:()=>ln(9,-.6,9,9.6,' stroke-width="5"')+ln(6,0,6,9)+ln(12,0,12,9)+tx(9,-1,"네트",.6),
  def:()=>T(0,[[3,7.5,"1"],[7,7.5,"2"],[7,4.5,"3"],[7,1.5,"4"],[3,1.5,"5"],[3,4.5,"6"]]).concat(T(1,[[15,1.5,"1"],[11,1.5,"2"],[11,4.5,"3"],[11,7.5,"4"],[15,7.5,"5"],[15,4.5,"6"]]),[["b",3.7,8.2]])},
jg:{n:"족구 코트",W:15,H:6.5,m:3.2,bg:FLOOR,r:.45,svg:()=>ln(7.5,-.5,7.5,7,' stroke-width="5"')+ln(-3,0,0,0,DASH)+ln(-3,6.5,0,6.5,DASH)+ln(15,0,18,0,DASH)+ln(15,6.5,18,6.5,DASH),
  def:()=>T(0,[[2.2,1.6,"1"],[2.2,4.9,"2"],[5.4,1.8,"3"],[5.4,4.7,"4"]]).concat(mir(15,T(0,[[2.2,1.6,"1"],[2.2,4.9,"2"],[5.4,1.8,"3"],[5.4,4.7,"4"]]),1),[["b",2.8,5.4]])},
bd:{n:"배드민턴 코트",W:13.4,H:6.1,m:1.6,bg:"#2f5d50",r:.38,svg:()=>ln(0,.46,13.4,.46)+ln(0,5.64,13.4,5.64)+ln(4.72,0,4.72,6.1)+ln(8.68,0,8.68,6.1)+ln(.76,0,.76,6.1)+ln(12.64,0,12.64,6.1)+ln(0,3.05,4.72,3.05)+ln(8.68,3.05,13.4,3.05)+ln(6.7,-.4,6.7,6.5,' stroke-width="5"'),
  def:()=>T(0,[[3.2,1.6,"1"],[3.2,4.5,"2"]]).concat(T(1,[[10.2,1.6,"1"],[10.2,4.5,"2"]]),[["b",3.7,4.9]])},
pb:{n:"피클볼 코트",W:13.41,H:6.1,m:1.6,bg:"#2c5a7a",r:.38,svg:()=>rc(4.575,0,4.26,6.1,' fill="rgba(255,255,255,.08)"')+ln(4.575,0,4.575,6.1)+ln(8.835,0,8.835,6.1)+ln(0,3.05,4.575,3.05)+ln(8.835,3.05,13.41,3.05)+ln(6.705,-.4,6.705,6.5,' stroke-width="5"')+tx(6.705,-.6,"키친",.45),
  def:()=>T(0,[[.9,1.5,"1"],[.9,4.6,"2"]]).concat(T(1,[[9.4,1.5,"1"],[9.4,4.6,"2"]]),[["b",1.4,5.1]])},
tt:{n:"탁구대",W:7,H:4.5,m:.4,bg:"#3a3f4b",r:.26,ballR:.07,svg:()=>rc(2.13,1.4875,2.74,1.525,' fill="#1d4f91"')+ln(2.13,2.25,4.87,2.25,' stroke-width="1"')+ln(3.5,1.3,3.5,3.2,' stroke-width="5"'),
  def:()=>[[0,1.3,2.25,"1"],[1,5.7,2.25,"1"],["b",1.75,2.35]]},
soc:{n:"축구장",W:105,H:68,m:4,bg:GRASS,r:1.6,svg:()=>{let s=ln(52.5,0,52.5,68)+ci(52.5,34,9.15)+spot(52.5,34,.35);
  [[0,1],[105,-1]].forEach(([x0,k])=>{const ax=x0+k*16.5;s+=rc(x0,13.84,k*16.5,40.32)+rc(x0,24.84,k*5.5,18.32)+spot(x0+k*11,34,.35)+pa("M"+f(ax)+" 26.69A9.15 9.15 0 0 "+(k>0?1:0)+" "+f(ax)+" 41.31")+goal(x0,k,30.34,37.66,1.8);});return s;},
  def:()=>{const a=T(0,[[3,34,"1"],[16,9,"2"],[15,26,"4"],[15,42,"5"],[16,59,"3"],[32,10,"7"],[30,27,"6"],[30,41,"8"],[32,58,"11"],[43,28,"9"],[43,40,"10"]]);return a.concat(mir(105,a,1),[["b",52.5,34]]);}},
fut:{n:"풋살장",W:40,H:20,m:2,bg:FLOOR,r:.75,svg:()=>{let s=ln(20,0,20,20)+ci(20,10,3)+spot(20,10,.15);
  [[0,1],[40,-1]].forEach(([x0,k])=>{s+=dArea(x0,k,8.5,11.5,6,"",20)+spot(x0+k*6,10,.15)+spot(x0+k*10,10,.15)+goal(x0,k,8.5,11.5,.9);});return s;},
  def:()=>{const a=T(0,[[1.5,10,"1"],[8,10,"2"],[13,4,"3"],[13,16,"4"],[18,10,"5"]]);return a.concat(mir(40,a,1),[["b",20,10]]);}},
hb:{n:"핸드볼 코트",W:40,H:20,m:2,bg:FLOOR,r:.75,svg:()=>{let s=ln(20,0,20,20)+spot(20,10,.15);
  [[0,1],[40,-1]].forEach(([x0,k])=>{s+=dArea(x0,k,8.5,11.5,6,' fill="rgba(56,174,252,.15)"',20)+dArea(x0,k,8.5,11.5,9,DASH,20)+ln(x0+k*7,9.5,x0+k*7,10.5)+goal(x0,k,8.5,11.5,.9);});return s;},
  def:()=>T(0,[[1.5,10,"GK"],[25,4,"LB"],[24,10,"CB"],[25,16,"RB"],[35.6,1,"LW"],[31.8,10,"P"],[35.6,19,"RW"]]).concat(T(1,[[38.6,10,"GK"],[34.6,2.4,"2"],[33.8,5.4,"3"],[33.5,8.6,"4"],[33.5,11.4,"5"],[33.8,14.6,"6"],[34.6,17.6,"7"]]),[["b",24.7,10.8]])},
dg:{n:"피구 코트",W:18,H:9,m:3.5,bg:FLOOR,r:.5,svg:()=>ln(9,0,9,9,THICK)+rc(-3,-3,24,15,DASH)+tx(-1.7,-1.4,"외야",.6)+tx(19.7,-1.4,"외야",.6),
  def:()=>{const a=[];[2.5,5.5].forEach((x,i)=>[1.5,3.5,5.5,7.5].forEach((y,j)=>a.push([0,x,y,String(i*4+j+1)])));return a.concat(mir(18,a,1),[[0,19.8,4.5,EN?"O":"외"],[1,-1.8,4.5,EN?"O":"외"],["b",6.4,4.5]]);}},
kin:{n:"킨볼 코트",W:20,H:20,m:2,bg:FLOOR,r:.65,ballR:.61,colors:["#ff6fae","#9ca3af","#1f2937"],names:["분홍","회색","검정"],teams:3,svg:()=>ci(10,10,.25,' fill="#fff"'),
  def:()=>T(0,[[8.9,10,"1"],[11.1,10,"2"],[10,11.1,"3"],[10,8.3,"4"]]).concat(T(1,[[4,4,"1"],[4,16,"2"],[6.5,10,"3"],[2,10,"4"]]),T(2,[[16,4,"1"],[16,16,"2"],[13.5,10,"3"],[18,10,"4"]]),[["b",10,10]])},
tee:Object.assign({n:"티볼 경기장"},park(18.29,55,1,1,true)),
bsb:Object.assign({n:"야구장"},park(27.43,100,1.5,1.82,false)),
ult:{n:"얼티밋 경기장",W:100,H:37,m:3,bg:GRASS,r:1.3,svg:()=>rc(0,0,18,37,' fill="rgba(255,255,255,.07)"')+rc(82,0,18,37,' fill="rgba(255,255,255,.07)"')+ln(18,0,18,37)+ln(82,0,82,37)+tx(36,19.2,"×",2.4,' class="tc-cl"')+tx(64,19.2,"×",2.4,' class="tc-cl"')+tx(9,-1,"엔드존",1.6)+tx(91,-1,"엔드존",1.6),
  def:()=>T(0,[[40,18.5,"1"],[35,11,"2"],[47,18.5,"3"],[52.5,18.5,"4"],[58,18.5,"5"],[63.5,18.5,"6"],[69,18.5,"7"]]).concat(T(1,[[41.8,20.2,"1"],[36.6,12.8,"2"],[48.2,21.4,"3"],[53.7,21.4,"4"],[59.2,21.4,"5"],[64.7,21.4,"6"],[70.2,21.4,"7"]]),[["b",40.9,17.4]])},
track:{free:1,n:"육상 트랙",W:172.03,H:87.64,m:3,bg:"#8a3b2b",r:1.6,svg:()=>{const a=43.82,b=128.21;let s="";
  for(let k=0;k<=6;k++){const r=36.5+1.22*k;s+=pa("M"+a+" "+f(a-r)+"H"+b+"A"+f(r)+" "+f(r)+" 0 0 1 "+b+" "+f(a+r)+"H"+a+"A"+f(r)+" "+f(r)+" 0 0 1 "+a+" "+f(a-r)+"Z",k?' stroke-width="1"':' fill="#1f5a36"');}
  return s+ln(b,a+36.5,b,a+43.82,THICK)+tx(b,a+33.4,"결승선",3);},
  def:()=>[0,1,2,3,4,5].map(i=>[i<3?0:1,118-5*i,80.9+(i%3)*2.4,String(i+1)])},
tch:{n:"츄크볼 코트",W:27,H:16,m:2,bg:FLOOR,r:.65,svg:()=>ln(13.5,0,13.5,16)+[[0,1],[27,-1]].map(([x0,k])=>pa("M"+x0+" 5A3 3 0 0 "+(k>0?1:0)+" "+x0+" 11",' fill="rgba(255,90,60,.18)"')+rc(x0,7.5,-k*.6,1,' fill="#ffd23a" stroke="none"')).join("")+tx(1.9,4.5,"D존",.55)+tx(25.1,4.5,"D존",.55),
  def:()=>T(0,[[6,8,"1"],[9,3,"2"],[9,13,"3"],[13,8,"4"],[16,4,"5"],[16,12,"6"],[19,8,"7"]]).concat(T(1,[[22,3,"1"],[22,13,"2"],[24.5,6,"3"],[24.5,10,"4"],[20.5,8.2,"5"],[17.5,2,"6"],[17.5,14,"7"]]),[["b",13.6,8.7]])},
nb:{n:"넷볼 코트",W:30.5,H:15.25,m:1.6,bg:FLOOR,r:.62,svg:()=>ln(10.17,0,10.17,15.25)+ln(20.33,0,20.33,15.25)+ci(15.25,7.625,.45)+pa("M0 2.725A4.9 4.9 0 0 1 0 12.525")+pa("M30.5 2.725A4.9 4.9 0 0 0 30.5 12.525")+ci(-.15,7.625,.2,' stroke="#ff8a3d"')+ci(30.65,7.625,.2,' stroke="#ff8a3d"'),
  def:()=>T(0,[[27,6,"GS"],[24,10.2,"GA"],[21,3.5,"WA"],[15.25,7.625,"C"],[12,11.5,"WD"],[8,5,"GD"],[3,8,"GK"]]).concat(T(1,[[28.4,6.9,"GK"],[25.2,11,"GD"],[22,4.4,"WD"],[16.8,8.8,"C"],[11.6,10.2,"WA"],[7.4,6.2,"GA"],[3.4,9.2,"GS"]]),[["b",15.9,7.1]])},
ice:{free:1,n:"아이스하키 링크",W:60,H:30,m:1.5,bg:ICE,r:.85,line:"#c0392b",ball:"#111",svg:()=>roundRect(60,30,8.5)+ln(30,0,30,30,' stroke="#d62828" stroke-width="5"')+ln(22.86,0,22.86,30,' stroke="#1f6fd6" stroke-width="5"')+ln(37.14,0,37.14,30,' stroke="#1f6fd6" stroke-width="5"')+
  ci(30,15,4.5,' stroke="#1f6fd6"')+[[4,1],[56,-1]].map(([x0,k])=>ln(x0,.8,x0,29.2,' stroke="#d62828"')+pa("M"+x0+" 13.17A1.83 1.83 0 0 "+(k>0?1:0)+" "+x0+" 16.83",' fill="rgba(31,111,214,.25)" stroke="#d62828"')+rc(x0,14.1,-k*1.1,1.8,' fill="rgba(0,0,0,.15)" stroke="#d62828"')+ci(x0+k*6.1,8.3,4.5,' stroke="#d62828"')+ci(x0+k*6.1,21.7,4.5,' stroke="#d62828"')).join(""),
  def:()=>T(0,[[6,15,"G"],[38.5,8,"D"],[38.5,22,"D"],[44,15,"C"],[47,6,"W"],[47,24,"W"]]).concat(T(1,[[54.5,15,"G"],[51,11,"D"],[51,19,"D"],[42.5,17.5,"C"],[44.5,8.6,"W"],[44.5,21.4,"W"]]),[["b",44.9,14.3]])},
flag:{n:"플래그 풋볼 경기장",W:64,H:23,m:2.5,bg:GRASS,r:.9,svg:()=>rc(0,0,9.14,23,' fill="rgba(255,255,255,.08)"')+rc(54.86,0,9.14,23,' fill="rgba(255,255,255,.08)"')+ln(9.14,0,9.14,23)+ln(54.86,0,54.86,23)+ln(32,0,32,23,THICK)+
  [13.71,27.43,36.57,50.29].map(x=>ln(x,0,x,23,DASH)).join("")+tx(4.57,-.8,"엔드존",1.2)+tx(59.43,-.8,"엔드존",1.2)+tx(32,-.8,"하프라인",1.2),
  def:()=>T(0,[[20,11.5,"C"],[16.8,11.5,"QB"],[14.6,8.6,"RB"],[20,3,"WR"],[20,20,"WR"]]).concat(T(1,[[23.8,11.5,"R"],[23,3.4,"CB"],[23,19.6,"CB"],[29,7.5,"S"],[29,15.5,"S"]]),[["b",20.9,11.5]])},
boc:{n:"보치아 코트",W:12.5,H:6,m:1.1,bg:"#46506a",r:.2,ballR:.16,ball:"#fff",svg:()=>ln(2.5,0,2.5,6)+[1,2,3,4,5].map(y=>ln(0,y,2.5,y)).join("")+pa("M2.5 1.5L4 3L2.5 4.5")+ln(6,2.8,6.5,3.2,' stroke-width="1.5"')+ln(6,3.2,6.5,2.8,' stroke-width="1.5"')+tx(1.25,-.25,"투구 구역",.35)+tx(4.5,.4,"V 라인",.3),
  def:()=>{const a=[];for(let i=0;i<6;i++){a.push([0,12.2-i*.36,-.5,""]);a.push([1,12.2-i*.36,6.5,""]);}return a.concat([["b",8.5,3]]);}},
fh:{n:"필드하키 경기장",W:91.4,H:55,m:3,bg:"#1d5b7a",r:1.4,svg:()=>{let s=ln(45.7,0,45.7,55)+ln(22.9,0,22.9,55)+ln(68.5,0,68.5,55);
  [[0,1],[91.4,-1]].forEach(([x0,k])=>{s+=pa("M"+x0+" 11.04A14.63 14.63 0 0 "+(k>0?1:0)+" "+f(x0+k*14.63)+" 25.67L"+f(x0+k*14.63)+" 29.33A14.63 14.63 0 0 "+(k>0?1:0)+" "+x0+" 43.96")+spot(x0+k*6.4,27.5,.3)+goal(x0,k,25.67,29.33,1.2);});return s;},
  def:()=>{const a=T(0,[[3,27.5,"GK"],[17,8],[16,21],[16,34],[17,47],[32,13],[30,27.5],[32,42],[42,10],[44,27.5],[42,45]]);a.forEach((p,i)=>{if(!p[3])p[3]=String(i+1);});return a.concat(mir(91.4,a,1),[["b",45.7,27.5]]);}},
fb:{free:1,n:"플로어볼 경기장",W:40,H:20,m:1.5,bg:FLOOR,r:.75,svg:()=>roundRect(40,20,3)+ln(20,0,20,20)+spot(20,10,.15)+[[0,1],[40,-1]].map(([x0,k])=>rc(x0+k*2.85,7.5,k*4,5,' fill="rgba(56,174,252,.13)"')+ln(x0+k*3.5,8.6,x0+k*3.5,11.4)+rc(x0+k*3.5,9.2,-k*.65,1.6,' fill="rgba(255,255,255,.3)"')).join(""),
  def:()=>{const a=T(0,[[4.4,10,"GK"],[11,5,"2"],[11,15,"3"],[18.6,10,"4"],[16,3,"5"],[16,17,"6"]]);return a.concat(mir(40,a,1),[["b",20,10]]);}},
blank:{n:"빈 바닥",W:24,H:14,m:1,bg:FLOOR,r:.55,svg:()=>ln(12,0,12,14,DASH),
  def:()=>T(0,[[6,4,"1"],[6,7,"2"],[6,10,"3"]]).concat(T(1,[[18,4,"1"],[18,7,"2"],[18,10,"3"]]),[["b",7,7]])}
};
const BY={bb3:["bb3","bbFull"],bb5:["bbFull","bbHalf","bb3"],bbrot:["bbHalf","bbFull"],volley:["vb"],tt:["tt"],bd:["bd"],pb:["pb"],soccer:["soc","fut"],futsal:["fut","soc"],
  handball:["hb"],dodge:["dg"],kin:["kin"],base:["tee","bsb"],ult:["ult"],run:["track"],tchouk:["tch"],netball:["nb"],hockey:["ice"],flag:["flag"],boccia:["boc"],
  stick:["fh","fb"],stickfh:["fh","fb"],stickfb:["fb","fh"],jokgu:["jg"]};
K.tacOf=id=>BY[id]||null;

/* ================= 화면 ================= */
let ov=null,S=null,ck="",sport="",mode="move",sel=null,undo=[],play=null,dock=false,RR=1;
const $q=s=>ov.querySelector(s);
const court=()=>C[ck];
const colorOf=t=>t==="b"?(court().ball||"#ffd23a"):t==="c"?"#ff9f1c":((court().colors||TC)[t]||"#ccc");
const newId=()=>Math.random().toString(36).slice(2,8);
const fresh=()=>({tok:court().def().map(p=>({id:newId(),t:p[0],x:p[1],y:p[2],l:p[3]||""})),ln:[]});
const key=()=>"pe-tac-"+ck;
function load(){S=K.load(key(),null);if(!S||!Array.isArray(S.sc)||!S.sc.length)S={sc:[fresh()],si:0,sv:(S&&S.sv)||[]};if(!S.sv)S.sv=[];S.si=Math.min(S.si||0,S.sc.length-1);undo=[];sel=null;}
const save=()=>K.save(key(),S);
const scn=()=>S.sc[S.si];
function snap(){undo.push(JSON.stringify({sc:S.sc,si:S.si}));if(undo.length>60)undo.shift();}
function doUndo(){const u=undo.pop();if(!u){K.toast("되돌릴 것이 없어요","",1200);return;}const o=JSON.parse(u);S.sc=o.sc;S.si=o.si;sel=null;save();render();}
function fit(){const b=$q(".tc-stage"),c=court(),m=2*c.m;if(!b)return {v:false,k:20};const r=b.getBoundingClientRect(),w=r.width||600,h=r.height||400;
  const kh=Math.min(w/(c.W+m),h/(c.H+m)),kv=Math.min(w/(c.H+m),h/(c.W+m));return kv>kh*1.08?{v:true,k:kv}:{v:false,k:kh};}
const vertical=()=>fit().v;

function shell(){
  const opts=BY[sport].map(k=>'<option value="'+k+'"'+(k===ck?" selected":"")+'>'+C[k].n+'</option>').join("");
  ov.innerHTML='<div class="tc-head"><div class="tc-ttl"><small>전술판</small><b>'+(K.venueOf&&K.venueOf(sport)?K.venueOf(sport).t:"")+'</b></div>'+
    (BY[sport].length>1?'<select class="tc-court" aria-label="경기장 고르기">'+opts+'</select>':'')+
    '<span class="tc-sp"></span><button type="button" class="small tc-dock" title="점수판 옆에 붙이기 / 크게 보기"></button><button type="button" class="small tc-x">닫기</button></div>'+
    '<div class="tc-tools" role="toolbar" aria-label="전술판 도구">'+
      [["move","✋ 옮기기"],["run","➜ 달리기"],["pass","⇢ 패스"],["drib","〰 드리블"],["pen","✎ 펜"],["erase","⌫ 선 지우기"]].map(m=>'<button type="button" class="small tc-m" data-m="'+m[0]+'">'+m[1]+'</button>').join("")+
      '<span class="tc-gap"></span>'+
      (court().teams===3?[0,1,2]:[0,1]).map(t=>'<button type="button" class="small tc-add" data-add="'+t+'" style="--tk:'+colorOf(t)+'">+ '+(court().names||TN)[t]+'</button>').join("")+
      '<button type="button" class="small tc-add" data-add="b" style="--tk:'+colorOf("b")+'">+ 공</button><button type="button" class="small tc-add" data-add="c" style="--tk:#ff9f1c">+ 콘</button>'+
      '<span class="tc-gap"></span><button type="button" class="small tc-undo">↶ 되돌리기</button><button type="button" class="small tc-clr">선 모두 지우기</button><button type="button" class="small tc-reset">처음 배치</button></div>'+
    '<div class="tc-selbar" hidden><span class="tc-dot"></span><label>글자 <input class="tc-lab" maxlength="6" size="5" autocomplete="off"></label><button type="button" class="small tc-del">이 말 빼기</button><span class="tc-tip">말을 끌어 옮기고, 달리기·패스·드리블은 말에서 시작해 그리면 그 선수의 선이 돼요</span></div>'+
    '<div class="tc-stage"><svg class="tc-svg" xmlns="http://www.w3.org/2000/svg"></svg></div>'+
    '<div class="tc-scenes"><span class="tc-sl">장면</span><span class="tc-chips"></span><button type="button" class="small tc-next" title="화살표 끝으로 선수·공이 옮겨진 새 장면을 만들어요">+ 장면 (화살표대로 이동)</button>'+
      '<button type="button" class="small tc-play">▶ 재생</button><button type="button" class="small tc-sdel">이 장면 지우기</button><span class="tc-gap"></span><button type="button" class="small tc-box">작전 보관함</button></div>'+
    '<div class="tc-boxp" hidden><div class="tc-saverow"><input class="tc-name" maxlength="30" placeholder="작전 이름 (예: 2-3 지역 수비 깨기)"><button type="button" class="small tc-save">지금 작전 저장</button><button type="button" class="small tc-new">새 작전</button></div><ul class="tc-list"></ul></div>';
  wire();render();
}
/* 옆에 붙이기: 점수판을 줄이지 않고 통째로 축소(zoom)해 왼쪽에 둔다 → 점수판 배치(화면 폭 기준)가 그대로 유지된다 */
const canDock=()=>window.innerWidth>=1000;
function fitDock(){const app=document.querySelector(".app");if(!ov||!app)return;
  if(!dock){ov.style.width="";app.style.zoom="";return;}
  const w=window.innerWidth,pw=Math.round(Math.max(420,Math.min(w*.42,820)));ov.style.width=pw+"px";
  app.style.zoom=Math.min(1,(w-pw-14)/Math.min(1320,w-24)).toFixed(3);}
function setDock(on,quiet){dock=on&&canDock();ov.classList.toggle("dock",dock);document.body.classList.toggle("tac-dock",dock);
  const b=$q(".tc-dock");b.textContent=dock?"크게 보기":"점수판 옆에 두기";b.hidden=!canDock();if(!quiet)K.save("pe-tac-dock",dock?1:0);fitDock();setTimeout(render,30);}

/* ---- 그리기 ---- */
function lineD(l){const p=l.pts;if(l.k==="pass")return "M"+f(p[0][0])+" "+f(p[0][1])+"L"+f(p[p.length-1][0])+" "+f(p[p.length-1][1]);
  if(l.k==="drib"){const r=RR,st=r*.55,pts=resample(p,st);let d="M"+f(pts[0][0])+" "+f(pts[0][1]);
    for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,o=(i%2?1:-1)*r*.32*(i<pts.length-1?1:0);d+="L"+f(b[0]-dy/L*o)+" "+f(b[1]+dx/L*o);}return d;}
  return "M"+p.map(q=>f(q[0])+" "+f(q[1])).join("L");}
function resample(p,st){const o=[p[0]];let acc=0;for(let i=1;i<p.length;i++){let a=p[i-1];const b=p[i];let d=Math.hypot(b[0]-a[0],b[1]-a[1]);
  while(acc+d>=st){const t=(st-acc)/d;a=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];o.push(a);d=Math.hypot(b[0]-a[0],b[1]-a[1]);acc=0;}acc+=d;}
  const e=p[p.length-1];if(Math.hypot(e[0]-o[o.length-1][0],e[1]-o[o.length-1][1])>st*.2)o.push(e);return o;}
function head(l){if(l.k==="pen")return "";const p=l.pts,b=p[p.length-1];let a=p[0];for(let i=p.length-2;i>=0;i--){if(Math.hypot(b[0]-p[i][0],b[1]-p[i][1])>RR*.6){a=p[i];break;}}
  if(l.k==="pass")a=p[0];const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,s=RR*.85;
  return '<path d="M'+f(b[0])+" "+f(b[1])+"L"+f(b[0]-ux*s-uy*s*.55)+" "+f(b[1]-uy*s+ux*s*.55)+"L"+f(b[0]-ux*s+uy*s*.55)+" "+f(b[1]-uy*s-ux*s*.55)+'Z" fill="'+l.c+'" stroke="none"/>';}
function lineSvg(l,fade){const dash=l.k==="pass"?' stroke-dasharray="9 7"':"";
  return '<g class="tc-ln'+(fade?" fade":"")+'" data-l="'+l.id+'"><path d="'+lineD(l)+'" class="tc-hit"/><path d="'+lineD(l)+'" fill="none" stroke="'+l.c+'" stroke-width="'+(l.k==="pen"?3:3.5)+'" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"'+dash+'/>'+head(l)+'</g>';}
function tokSvg(t,vert){const c=court(),col=colorOf(t.t);let r=RR,body;
  if(t.t==="b"){r=Math.max(c.ballR||0,r*.5);body=ci(0,0,r,' fill="'+col+'" stroke="'+(col==="#111"||col==="#fff"?"#555":"#222")+'" stroke-width="1.5" vector-effect="non-scaling-stroke"');}
  else if(t.t==="c"){r=r*.6;body='<path d="M0 '+f(-r)+"L"+f(r*.9)+" "+f(r*.7)+"L"+f(-r*.9)+" "+f(r*.7)+'Z" fill="'+col+'" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/>';}
  else{body=ci(0,0,r,' fill="'+col+'" stroke="'+(col==="#1f2937"?"#fff":"rgba(0,0,0,.55)")+'" stroke-width="2" vector-effect="non-scaling-stroke"');}
  const lb=t.l?'<text y="'+f(r*.36)+'" font-size="'+f(r*(t.l.length>2?.72:t.l.length>1?.92:1.05))+'" text-anchor="middle" class="tc-tk"'+(vert?' transform="rotate(-90)"':'')+'>'+esc(t.l)+'</text>':"";
  return '<g class="tc-tok'+(sel===t.id?" sel":"")+'" data-t="'+t.id+'" transform="translate('+f(t.x)+" "+f(t.y)+')">'+(sel===t.id?ci(0,0,r*1.35,' fill="none" stroke="#ffd23a" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-dasharray="4 3"'):"")+ci(0,0,Math.max(r*1.5,RR),' fill="transparent" stroke="none"')+body+lb+'</g>';}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function render(){if(!ov)return;const c=court(),svg=$q(".tc-svg"),F=fit(),vert=F.v;RR=Math.max(c.r,15/F.k);const m=c.m,W=c.W,H=c.H;
  svg.setAttribute("viewBox",vert?f(-m)+" "+f(-m)+" "+f(H+2*m)+" "+f(W+2*m):f(-m)+" "+f(-m)+" "+f(W+2*m)+" "+f(H+2*m));
  const s=scn(),pl=play;
  svg.innerHTML='<rect x="'+f(-m)+'" y="'+f(-m)+'" width="'+f((vert?H:W)+2*m)+'" height="'+f((vert?W:H)+2*m)+'" fill="'+c.bg+'"/>'+
    '<g class="tc-main"'+(vert?' transform="translate('+H+' 0) rotate(90)"':'')+'><g class="tc-court" fill="none" stroke="'+(c.line||"#fff")+'" stroke-width="2" stroke-opacity=".9">'+
    (c.free?"":rc(0,0,W,H,' fill="rgba(255,255,255,.04)"'))+c.svg()+'</g>'+
    '<g class="tc-lines" translate="no">'+(pl?pl.lines:s.ln).map(l=>lineSvg(l,!!pl)).join("")+'</g><g class="tc-pre"></g>'+
    '<g class="tc-toks" translate="no">'+(pl?pl.tok:s.tok).filter(t=>t.t==="c").concat((pl?pl.tok:s.tok).filter(t=>t.t!=="c"&&t.t!=="b"),(pl?pl.tok:s.tok).filter(t=>t.t==="b")).map(t=>tokSvg(t,vert)).join("")+'</g></g>';
  svg.querySelectorAll(".tc-court *").forEach(e=>e.setAttribute("vector-effect","non-scaling-stroke"));
  if(vert)svg.querySelectorAll(".tc-court text").forEach(e=>e.setAttribute("transform","rotate(-90 "+e.getAttribute("x")+" "+e.getAttribute("y")+")"));
  ov.querySelectorAll(".tc-m").forEach(b=>b.classList.toggle("on",b.dataset.m===mode));
  $q(".tc-stage").dataset.mode=mode;
  $q(".tc-chips").innerHTML=S.sc.map((x,i)=>'<button type="button" class="small tc-chip'+(i===S.si?" on":"")+'" data-s="'+i+'">'+(i+1)+'</button>').join("");
  $q(".tc-play").textContent=play?"■ 멈춤":"▶ 재생";$q(".tc-sdel").disabled=S.sc.length<2;
  const st=sel&&s.tok.find(t=>t.id===sel);const sb=$q(".tc-selbar");sb.classList.toggle("on",!!st);
  if(st){sb.querySelector(".tc-dot").style.background=colorOf(st.t);const li=sb.querySelector(".tc-lab");if(document.activeElement!==li)li.value=st.l||"";}
  sb.hidden=false;
}
/* ---- 좌표·입력 ---- */
function pt(e){const g=$q(".tc-main"),p=$q(".tc-svg").createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(g.getScreenCTM().inverse());return [q.x,q.y];}
const clampP=p=>{const c=court(),m=c.m*.92;return [Math.max(-m,Math.min(c.W+m,p[0])),Math.max(-m,Math.min(c.H+m,p[1]))];};
let drag=null;
function down(e){if(play)return;if(e.button>0)return;const svg=$q(".tc-svg");const tg=e.target.closest(".tc-tok"),lg=e.target.closest(".tc-ln"),p=clampP(pt(e)),s=scn();
  if(mode==="erase"){if(lg){snap();s.ln=s.ln.filter(l=>l.id!==lg.dataset.l);save();render();}e.preventDefault();return;}
  if(mode==="move"){if(!tg){if(sel){sel=null;render();}return;}const t=s.tok.find(x=>x.id===tg.dataset.t);if(!t)return;
    drag={k:"mv",t,ox:t.x-p[0],oy:t.y-p[1],moved:false,start:JSON.stringify({sc:S.sc,si:S.si})};}
  else{const t=tg&&s.tok.find(x=>x.id===tg.dataset.t);const st=t?[t.x,t.y]:p;
    drag={k:"ln",l:{id:newId(),k:mode,pts:[st],from:t?t.id:null,c:mode==="pen"?"#ffd23a":t&&t.t!=="b"&&t.t!=="c"?colorOf(t.t):mode==="pass"?"#ffffff":"#ffd23a"}};}
  try{svg.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();}
function move(e){if(!drag)return;const p=clampP(pt(e));
  if(drag.k==="mv"){const t=drag.t,nx=p[0]+drag.ox,ny=p[1]+drag.oy;if(!drag.moved&&Math.hypot(nx-t.x,ny-t.y)<RR*.15)return;drag.moved=true;t.x=nx;t.y=ny;
    const g=$q('.tc-tok[data-t="'+t.id+'"]');if(g)g.setAttribute("transform","translate("+f(t.x)+" "+f(t.y)+")");return;}
  const pts=drag.l.pts,lst=pts[pts.length-1];if(Math.hypot(p[0]-lst[0],p[1]-lst[1])<RR*.25)return;pts.push(p);
  $q(".tc-pre").innerHTML=pts.length>1?lineSvg(drag.l,false):"";}
function up(){if(!drag)return;const d=drag;drag=null;const s=scn();
  if(d.k==="mv"){if(d.moved){undo.push(d.start);if(undo.length>60)undo.shift();save();}else sel=sel===d.t.id?null:d.t.id;render();return;}
  const pts=d.l.pts;let len=0;for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  $q(".tc-pre").innerHTML="";
  if(len<RR*1.2){if(d.l.from){sel=sel===d.l.from?null:d.l.from;render();}return;}
  if(d.l.k!=="pass"&&pts.length>2)d.l.pts=simplify(pts,RR*.12);
  d.l.pts=d.l.pts.map(q=>[f(q[0]),f(q[1])]);
  snap();s.ln.push(d.l);save();render();}
function simplify(p,eps){if(p.length<3)return p;const a=p[0],b=p[p.length-1];let mx=0,ix=0;
  for(let i=1;i<p.length-1;i++){const d=segD(p[i],a,b);if(d>mx){mx=d;ix=i;}}
  return mx>eps?simplify(p.slice(0,ix+1),eps).slice(0,-1).concat(simplify(p.slice(ix),eps)):[a,b];}
function segD(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy;if(!L)return Math.hypot(p[0]-a[0],p[1]-a[1]);let t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L;t=Math.max(0,Math.min(1,t));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);}

/* ---- 장면: 화살표대로 다음 장면 만들기 ---- */
const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)<=RR*2.3;
function holder(s,ball){let best=null,bd=1e9;s.tok.forEach(t=>{if(t.t==="b"||t.t==="c")return;const d=Math.hypot(t.x-ball.x,t.y-ball.y);if(d<bd&&near(t,ball)){bd=d;best=t;}});return best;}
function plan(s){/* 장면 s의 선을 해석: 각 말의 경로 */
  const mv={};s.ln.forEach(l=>{if(!l.from||l.k==="pen"||l.k==="pass")return;mv[l.from]=l;});
  const ball=s.tok.find(t=>t.t==="b"),out={mv,ball:null};
  if(ball){const h=holder(s,ball);const ps=s.ln.find(l=>l.k==="pass"&&(l.from===ball.id||(h&&l.from===h.id)));
    if(ps)out.ball={k:"pass",l:ps};else{const car=mv[ball.id]?null:(h&&mv[h.id]?h:null);if(mv[ball.id])out.ball={k:"self"};else if(car)out.ball={k:"carry",by:car.id,dx:ball.x-car.x,dy:ball.y-car.y};}}
  return out;}
function nextScene(){const s=scn(),P=plan(s),n={tok:s.tok.map(t=>Object.assign({},t)),ln:[]};let moved=0;
  n.tok.forEach(t=>{const l=P.mv[t.id];if(l){const e=l.pts[l.pts.length-1];t.x=e[0];t.y=e[1];moved++;}});
  const b=n.tok.find(t=>t.t==="b");
  if(b&&P.ball){if(P.ball.k==="pass"){const e=P.ball.l.pts[P.ball.l.pts.length-1];b.x=e[0];b.y=e[1];moved++;}
    else if(P.ball.k==="carry"){const c=n.tok.find(t=>t.id===P.ball.by);b.x=c.x+P.ball.dx;b.y=c.y+P.ball.dy;}}
  snap();S.sc.splice(S.si+1,0,n);S.si++;sel=null;save();render();
  K.toast(moved?"화살표 끝으로 옮긴 새 장면을 만들었어요":"새 장면을 만들었어요 · 말에서 시작한 화살표가 있으면 그 끝으로 옮겨져요","",2200);}
/* ---- 재생 ---- */
function pathAt(pts,t){let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d;}
  let want=L*t;for(let i=0;i<seg.length;i++){if(want<=seg[i]||i===seg.length-1){const k=seg[i]?Math.min(1,want/seg[i]):1;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k];}want-=seg[i];}return pts[pts.length-1];}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function frame(a,b,t){const P=plan(a),k=ease(t),pos={};
  const tp=(x,tt)=>{const y=b.tok.find(z=>z.id===x.id);if(!y)return null;const l=P.mv[x.id],e=l&&l.pts[l.pts.length-1];
    if(e&&Math.hypot(e[0]-y.x,e[1]-y.y)<.01)return pathAt(l.pts,ease(tt));const q=ease(tt);return [x.x+(y.x-x.x)*q,x.y+(y.y-x.y)*q];};
  a.tok.forEach(x=>{pos[x.id]=tp(x,t);});
  const bl=a.tok.find(x=>x.t==="b"),bb=bl&&b.tok.find(z=>z.id===bl.id);
  if(bl&&bb&&P.ball){
    if(P.ball.k==="pass"){const l=P.ball.l,e=l.pts[l.pts.length-1];
      if(Math.hypot(e[0]-bb.x,e[1]-bb.y)<.01){const fr=l.from!==bl.id&&a.tok.find(z=>z.id===l.from);
        const pre=tt=>{if(fr){const q=tp(fr,tt);if(q)return [q[0]+bl.x-fr.x,q[1]+bl.y-fr.y];}return [bl.x,bl.y];};
        const R=.35;if(t<R)pos[bl.id]=pre(t);else{const q0=pre(R),u=ease((t-R)/(1-R));pos[bl.id]=[q0[0]+(e[0]-q0[0])*u,q0[1]+(e[1]-q0[1])*u];}}}
    else if(P.ball.k==="carry"&&pos[P.ball.by])pos[bl.id]=[pos[P.ball.by][0]+P.ball.dx,pos[P.ball.by][1]+P.ball.dy];}
  return a.tok.filter(x=>pos[x.id]).map(x=>Object.assign({},x,{x:pos[x.id][0],y:pos[x.id][1]}));}
function startPlay(){if(play){stopPlay();return;}if(S.sc.length<2){K.toast("장면이 2개 이상이어야 재생돼요 · 화살표를 그리고 '+ 장면'을 눌러 보세요","",2600);return;}
  sel=null;let from=S.si>=S.sc.length-1?0:S.si;const DUR=1500,PAUSE=450;let t0=performance.now();
  play={tok:S.sc[from].tok,lines:S.sc[from].ln,raf:0};S.si=from;render();
  const step=now=>{if(!play)return;let e=now-t0;
    if(e<DUR){play.tok=frame(S.sc[from],S.sc[from+1],e/DUR);play.lines=S.sc[from].ln;}
    else if(e<DUR+PAUSE){play.tok=S.sc[from+1].tok;play.lines=[];S.si=from+1;}
    else{from++;t0=now;if(from>=S.sc.length-1){stopPlay();return;}}
    redrawPlay();play.raf=requestAnimationFrame(step);};
  play.raf=requestAnimationFrame(step);}
function redrawPlay(){const vert=vertical(),g=$q(".tc-toks"),lg=$q(".tc-lines");if(!g)return;
  const tk=play.tok;g.innerHTML=tk.filter(t=>t.t==="c").concat(tk.filter(t=>t.t!=="c"&&t.t!=="b"),tk.filter(t=>t.t==="b")).map(t=>tokSvg(t,vert)).join("");
  lg.innerHTML=play.lines.map(l=>lineSvg(l,true)).join("");
  ov.querySelectorAll(".tc-chip").forEach((b,i)=>b.classList.toggle("on",i===S.si));}
function stopPlay(){if(!play)return;cancelAnimationFrame(play.raf);play=null;render();}

/* ---- 버튼 ---- */
function wire(){
  ov.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
    if(b.classList.contains("tc-x")){K.tacClose();return;}
    if(b.classList.contains("tc-dock")){setDock(!dock);return;}
    if(play&&!b.classList.contains("tc-play")){stopPlay();}
    if(b.dataset.m){mode=b.dataset.m;render();return;}
    if(b.dataset.add!=null){const s=scn(),t=b.dataset.add,c=court();const tt=t==="b"||t==="c"?t:+t;
      const cnt=s.tok.filter(x=>x.t===tt).length;if(tt==="b"&&cnt>=6){K.toast("공은 6개까지예요","",1400);return;}
      snap();const n={id:newId(),t:tt,x:c.W/2+(Math.random()-.5)*c.W*.12,y:c.H/2+(Math.random()-.5)*c.H*.2,l:typeof tt==="number"?String(cnt+1):""};
      s.tok.push(n);sel=typeof tt==="number"?n.id:null;mode="move";save();render();return;}
    if(b.classList.contains("tc-undo")){doUndo();return;}
    if(b.classList.contains("tc-clr")){if(!scn().ln.length)return;snap();scn().ln=[];save();render();K.toast("이 장면의 선을 지웠어요 · 되돌리기 가능","",1600);return;}
    if(b.classList.contains("tc-reset")){if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="한 번 더 누르면 처음 배치";setTimeout(()=>{b.dataset.arm="";b.textContent="처음 배치";},2200);return;}
      snap();S.sc[S.si]=fresh();sel=null;save();render();return;}
    if(b.dataset.s!=null){S.si=+b.dataset.s;sel=null;save();render();return;}
    if(b.classList.contains("tc-next")){nextScene();return;}
    if(b.classList.contains("tc-play")){startPlay();return;}
    if(b.classList.contains("tc-sdel")){if(S.sc.length<2)return;snap();S.sc.splice(S.si,1);S.si=Math.max(0,S.si-1);sel=null;save();render();K.toast("장면을 지웠어요 · 되돌리기 가능","",1500);return;}
    if(b.classList.contains("tc-del")){const s=scn();if(!sel)return;snap();s.tok=s.tok.filter(t=>t.id!==sel);s.ln=s.ln.filter(l=>l.from!==sel);sel=null;save();render();return;}
    if(b.classList.contains("tc-box")){const p=$q(".tc-boxp");p.hidden=!p.hidden;if(!p.hidden)list();return;}
    if(b.classList.contains("tc-save")){const nm=$q(".tc-name").value.trim()||("작전 "+(S.sv.length+1));
      const i=S.sv.findIndex(x=>x.n===nm),item={n:nm,sc:JSON.parse(JSON.stringify(S.sc)),at:Date.now()};
      if(i>=0)S.sv[i]=item;else S.sv.unshift(item);if(S.sv.length>40)S.sv.length=40;save();list();K.toast(i>=0?"같은 이름의 작전을 덮어썼어요":"작전을 저장했어요","bingo",1800);return;}
    if(b.classList.contains("tc-new")){if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="한 번 더 누르면 새 작전";setTimeout(()=>{b.dataset.arm="";b.textContent="새 작전";},2200);return;}
      snap();S.sc=[fresh()];S.si=0;sel=null;$q(".tc-name").value="";save();render();return;}
    if(b.dataset.ld!=null){const it=S.sv[+b.dataset.ld];if(!it)return;snap();S.sc=JSON.parse(JSON.stringify(it.sc));S.si=0;sel=null;$q(".tc-name").value=it.n;save();render();K.toast("작전을 불러왔어요","",1500);return;}
    if(b.dataset.rm!=null){if(b.dataset.arm!=="1"){b.dataset.arm="1";b.textContent="한 번 더";setTimeout(()=>{if(b.isConnected){b.dataset.arm="";b.textContent="지우기";}},2200);return;}
      S.sv.splice(+b.dataset.rm,1);save();list();return;}
  });
  const cs=$q(".tc-court");if(cs)cs.onchange=()=>{stopPlay();ck=cs.value;K.save("pe-tac-ck-"+sport,ck);load();shell();setDock(dock,true);};
  const li=$q(".tc-lab");li.addEventListener("focus",()=>{const t=sel&&scn().tok.find(x=>x.id===sel);if(t)snap();});
  li.addEventListener("input",()=>{const t=sel&&scn().tok.find(x=>x.id===sel);if(!t)return;t.l=li.value.slice(0,6);save();
    const g=$q('.tc-tok[data-t="'+t.id+'"]');if(g)g.outerHTML=tokSvg(t,vertical());});
    const svg=$q(".tc-svg");svg.addEventListener("pointerdown",down);svg.addEventListener("pointermove",move);svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
}
function list(){const ul=$q(".tc-list");ul.innerHTML=S.sv.length?S.sv.map((x,i)=>'<li><b>'+esc(x.n)+'</b><small>🎬 '+x.sc.length+' · '+K.fmtDate(x.at)+'</small><button type="button" class="small" data-ld="'+i+'">불러오기</button><button type="button" class="small" data-rm="'+i+'">지우기</button></li>').join(""):'<li class="tc-empty">저장한 작전이 없어요. 이름을 쓰고 \'지금 작전 저장\'을 눌러 보세요.</li>';}

K.tacOpen=id=>{if(!BY[id])return;K.tacClose();sport=id;const pref=K.load("pe-tac-ck-"+id,null);ck=pref&&BY[id].includes(pref)?pref:BY[id][0];mode="move";load();
  ov=document.createElement("div");ov.id="tacOv";ov.className="tc-ov";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","전술판");
  document.body.appendChild(ov);shell();
  const wantDock=K.load("pe-tac-dock",null);setDock(wantDock!==0,true);};
K.tacClose=()=>{if(!ov)return;stopPlay();ov.remove();ov=null;drag=null;document.body.classList.remove("tac-dock");const app=document.querySelector(".app");if(app)app.style.zoom="";};
K.tacIsOpen=()=>!!ov;
K.tacKey=e=>{/* 열려 있을 때 키보드: 전체 화면이면 점수판 단축키를 막고, 옆에 붙였을 때는 전술판 안에서 누른 키만 막는다 */
  if(!ov)return;const inside=ov.contains(e.target);
  if(e.key==="Escape"&&(inside||!dock)){K.tacClose();e.stopPropagation();return;}
  if(inside&&!(e.target.matches&&e.target.matches("input,select,textarea"))){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){doUndo();e.preventDefault();}}
  if(inside||!dock){if(e.key!=="Tab")e.stopPropagation();}};
window.addEventListener("resize",()=>{if(!ov)return;clearTimeout(K._tcR);K._tcR=setTimeout(()=>{if(!ov)return;if(dock&&!canDock())setDock(false,true);else{const b=$q(".tc-dock");if(b)b.hidden=!canDock();fitDock();}if(!play)render();},120);});
K.TAC_COURTS=C;
})();
