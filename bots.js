// Jogar contra o computador (5 niveis)
const BOTS=[["Iniciante",400,"🐣"],["Aprendiz",800,"🐢"],["Intermediário",1200,"🦊"],["Avançado",1600,"🦅"],["Mestre",2000,"🐉"]];
(function(){const b=$("bl");BOTS.forEach((x,i)=>{const r=E("button","bot");r.style.setProperty("--h",[95,160,28,215,350][i]);const lv=E("span","lv");for(let k=0;k<5;k++)lv.append(E("i",k<=i?"f":""));
 r.append(E("span","face",x[2]),E("b","",x[0]),E("small","","Rating "+x[1]),lv);r.onclick=()=>startBot(i+1);b.append(r)})})();
function startBot(L){const v=$("bcol").value,c=v=="r"?(Math.random()<.5?"w":"b"):v;names.bot="🤖 "+BOTS[L-1][0];rates.bot=BOTS[L-1][1];
 bg={local:1,id:"bot",bot:L,white:c=="w"?me.id:"bot",black:c=="w"?"bot":me.id,status:"active",moves:[],result:null,why:null,draw_by:null,last_move_at:new Date().toISOString()};
 if(h()=="g-bot")route();else location.hash="g-bot"}
function localSave(u){
 if(u.draw_by){$("info").append(E("div","","O bot recusou o empate."));return}
 const g={...game};if(u.moves)g.moves=u.moves;
 if(u.result){g.result=u.result;g.why=u.why||"Desistência";g.status="done"}
 game=bg=g;render();botTurn()}
function botTurn(){if(!game||!game.local||game.status!="active"||cur.end||cur.s.t==myc)return;const n=game.moves.length;
 const g0=bg,same=()=>game&&game.local&&bg===g0&&game.moves.length==n&&!game.result,t1=Date.now();
 setTimeout(async()=>{if(!same())return;const m=await botAsk(cur.s,game.bot);await new Promise(r=>setTimeout(r,Math.max(0,500-(Date.now()-t1))));if(!m||!same())return;
  const ms=game.moves.concat(sqn(m.from)+sqn(m.to)+(m.pr?"q":"")),r=replay(ms),u={moves:ms};
  if(r.end){u.result=r.end.r;u.why=r.end.why}localSave(u)},220)}
const PV={P:100,N:320,B:330,R:500,Q:900,K:0};
function ev(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const k=p.toUpperCase(),w=white(p),r=i>>3,d=Math.abs(2*r-7)+Math.abs(2*(i&7)-7);
 let x=PV[k]+(k=="K"?0:(14-d)*(k=="N"||k=="B"?3:1));if(k=="P")x+=(w?6-r:r-1)*8;v+=w?x:-x}return s.t=="w"?v:-v}
const ord=(s,ms)=>ms.map(m=>{const t=s.b[m.to];return[(t?PV[t.toUpperCase()]*10-PV[s.b[m.from].toUpperCase()]:0)+(m.pr?800:0)+(m.ep?1000:0),m]}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
function nega(s,d,a,b,pl,T){if(Date.now()>T.t){T.out=1;return 0}if(d==0)return ev(s);
 const ms=legal(s);if(!ms.length)return inCheck(s)?-99999+pl:0;
 for(const m of ord(s,ms)){const v=-nega(apply(s,m,"q"),d-1,-b,-a,pl+1,T);if(T.out)return 0;if(v>a){a=v;if(a>=b)break}}return a}
function botMove(s,L){const ms=legal(s);if(!ms.length)return null;if(L==1)return ms[Math.random()*ms.length|0];
 const T={t:Date.now()+(L==5?1800:L==4?900:5e3),out:0},D=[0,1,1,2,3,6][L],N=[0,0,90,35,8,0][L],o=ord(s,ms);let best=o[0];
 for(let d=1;d<=D;d++){let bs=-1e9,bm=null,ok=1;
  for(const m of o){const v=-nega(apply(s,m,"q"),d-1,-1e9,L>3?-bs:1e9,1,T)+Math.random()*N;if(T.out){ok=0;break}if(v>bs){bs=v;bm=m}}
  if(!ok)break;best=bm;if(bs>90000)break}
 return best}
