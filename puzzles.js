// Quebra-cabecas taticos
const PZ=[["3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1",450],["k7/8/1K6/8/8/8/8/7R w - - 0 1",500],["7k/5Q2/6K1/8/8/8/8/8 w - - 0 1",550],["6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",600],["r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",700],["6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",850],
["Q7/n6p/4k3/1p2p2P/4P2B/p2P4/7K/b4q2 w - -",710,1],
["5Q2/8/8/k1P2P2/2K1P2P/6P1/5q2/6NR w - -",720,1],
["r3n1qr/1pp1kpbp/p2p2p1/3Kp3/PNP4P/N3P2R/1P1P1PP1/2BQ1B2 b - -",720,1],
["1rk5/pr1b1N2/1p2pQp1/2pp3p/5P1K/4q3/6PR/8 w - -",750,1],
["1Q2n1R1/3k4/3p4/1Pp1p3/P1K5/7b/3q4/8 b - -",750,1],
["1nr5/1p6/p1p2R2/3kp1p1/PP6/N1PP3p/1B5P/1RKB3q w - -",750,1],
["8/8/8/P4p2/1Pk5/4Q1P1/1KP4N/8 w - -",750,1],
["4k3/p7/b7/1ppppp2/8/PPPP1PPK/8/QNq5 b - -",760,1],
["3rqbr1/p1pkpppp/1p1p3n/6K1/3R1P1P/2B1P3/P1PP2PR/1N3B2 b - -",770,1],
["5bkr/p3p1pp/2p2n2/3p1Q1P/3P1P2/N2KP3/PPP5/R1B3q1 w - -",780,1],
["2rk4/p6Q/1p2p2P/3p1p1R/5P2/5PP1/1q6/6K1 b - -",780,1],
["3r2nr/5k2/4ppbp/p1p5/p1P2PPP/P7/1P2NRB1/5K2 b - -",780,1],
["4k1n1/4r3/4p3/2ppPP2/p5p1/1p2K1P1/8/q4b2 b - -",780,1],
["7k/7p/4pp2/1N2p3/1Q2P1PP/1P1P3R/2PK1P1N/8 w - -",790,1],
["B1b3nN/2kn4/3p3p/p1p1p1p1/PpPq2Pb/1P1P1P1R/4K3/2BQ4 b - -",800,1],
["7k/1p6/4pppp/8/2r5/8/3q4/7K b - -",800,1],
["5rk1/5p2/2R1pPp1/p5qp/1p6/1P5P/1B5K/5r2 b - -",800,1],
["5b2/3kp3/3p3p/PPp3p1/K3Q3/2r5/8/5q2 b - -",800,1],
["1Qb4r/8/8/3q1ppp/1P1P4/2R1P1PP/2P4K/5k2 b - -",800,1],
["rn1qkbn1/2ppp3/6p1/pp3p1Q/5P1P/2PrP1PB/PP1P4/RNB1K2b w Qq -",810,1],
["1nbq3r/3pb1p1/4pp1p/p4k1P/2Pp1P1R/1P4PN/P1PKP3/R2Q3B w - a6",810,1],
["4b3/2r1n1b1/1pp1pppp/p1k5/2P2PP1/1P1P3B/2R1PN1P/B1Q2K1R w - -",810,1],
["rn2k3/qp1bp2p/2p5/p3Pp1P/P6R/N1P2P2/1P4r1/2R1K1N1 b - -",810,1],
["rq3bnr/p3p1p1/n1p2p1p/Bp1p3k/3P4/P6P/NP2PPQ1/4KBNR w - -",820,1],
["rnk1nQ2/ppp2p1p/4p3/1B1p4/P2P1P2/1qP1P1P1/1P5P/2B2K1R w - -",820,1],
["rn2bk2/4np1r/7p/3p2p1/p1pP2P1/P1P1P3/NP3P2/RKBq4 b - -",820,1],
["rn3r2/1b1pq1pn/ppp1pp2/5k1p/1PQ4P/2PPPP2/P2K2P1/R1B1NB1R w - -",830,1],
["rqb1kbn1/p3pp1r/1ppp2p1/6Bp/P1BP1K2/2P1PP2/1P2Q1PP/RN4NR b q -",830,1],
["7r/1Q1p1p2/4pnp1/6kp/2P1P3/2bB1K1P/P2q1PP1/6NR b - -",830,1],
["rnb4r/1pppqpbp/4pkp1/p7/6QP/1P1BP3/P1PPNP2/RNB2K1R w - -",830,1],
["q1r3nr/p4pb1/n2p1k1p/1pp1p1p1/4P3/2PQ1PPP/BP1PK1NR/2BN4 w - -",830,1],
["2b1k1nr/B2ppp1p/2p3p1/p7/2P1P1P1/1P1P1P1P/nq2B1Q1/bN1K2NR b k -",830,1],
["8/1Q6/4k1p1/7p/2PPPP1P/B5P1/4K3/3B1R2 w - -",830,1],
["Q1b1kb1r/p3p3/3p2pp/p1p5/2B3n1/N5P1/PP1P1P1P/1RB1K2R w Kk -",840,1],
["Bn4rb/R1Q5/1p3k2/1q2p1pp/1P6/2PPP1PP/1RK5/8 w - -",840,1],
["1n2nk2/4b3/p1bP4/4ppp1/PPP4p/K7/1B6/3q4 b - -",840,1],
["4kbn1/r2n1pp1/pp1pp3/2p4Q/1qP2PP1/1P1P4/P3r3/3K2R1 b - -",840,1],
["N1b1k2r/1pQp1p2/4p1pp/p5q1/2P5/2nP3P/4PPPR/4KB2 b - -",840,1],
["rnbqkbr1/pp3pp1/4p2p/1NppN3/P4nP1/2P4P/1P1PP3/R1BQKB1R b KQq g3",850,1],
["rnbk3r/2p2p1p/1p2p1n1/p2p2P1/8/PP1KP3/N1PPNP1P/b1B2B1R b - -",850,1],
["rqb2r1n/kp4np/3ppp1b/p1p3p1/P1P1P3/1P1P1PPP/3QBBKR/RN4N1 w - -",850,1],
["7r/p1r1n2k/1p1p4/2p1p1Q1/qnP1P2p/2B5/P2PNPPP/R1K3R1 b - -",850,1],
["2q3r1/2n2p2/1p1p1k1b/p1p1p1pp/2K1P3/PPP2PPP/N3N2Q/R1BBR3 b - -",850,1],
["1n3bnr/rp1bp3/1qppk1p1/5p2/2P2P1p/N1QP3N/PP2P1PP/R1BK1B1R w - -",850,1],
["2bq1k2/3p2br/1p4Qp/4Pp2/pPB4P/N1PKP1PR/P2P4/6R1 w - -",860,1],
["4rb1r/p1ppkpp1/4p3/1p5p/1P3P2/7N/PBPP2qn/RNRK4 b - f3",860,1],
["N1bkq1n1/1p4Q1/3p3p/5ppP/PnP1p3/1P4RN/3PPPP1/R1B1KB2 w - -",870,1],
["r1b1qnnr/2pk4/1p3p1p/p3p1p1/P1Qp2P1/B2P1P1P/4P1N1/R2NKBb1 w - -",870,1],
["2b1r2r/2pp1k2/p4p1p/Q1b1p1p1/P3P2q/3P1P2/NPP4P/R1B2KNR b - -",870,1],
["1q1n1b1k/rbp4p/1p1p4/p4Q1p/2P5/1P2P1P1/P2P1P1P/RN2K1R1 w - -",870,1],
["rn2kb2/pbp1pp2/8/4r1p1/q5P1/3P4/1K2n3/5B2 b - -",880,1],
["rn1qk2r/p4ppp/1p1p3n/b1p1p3/2b3P1/4PP2/PB1P2BP/RN1QK1NR b kq -",880,1],
["rn3b2/1p1b1p2/p1pp2p1/2kNp3/2P1P2B/1PQP2PP/P3BP2/1R2K1NR w K -",880,1],
["1n1q1bnr/2r1k1pp/b1ppp3/pp3p2/3P1N2/1QP1P1PP/PP1K1P2/RNB2B1R w - -",880,1],
["4k3/2Q3pp/8/4p3/8/4P3/r1PPBPPP/1RB1K1NR w K -",880,1],
["k7/2Q5/1p6/5p1B/p2p4/N1P1B1PK/PP3P1P/1R5R w - -",890,1],
["1rbqk2r/pp1p1p2/3bp3/2p3pp/PnPnP3/R1N1K2P/1P3PP1/1BBQ2NR b - -",890,1],
["rnb2k1r/pp3pp1/1bpppn1p/8/P3PPP1/1PPP3Q/q6P/3BK1NR b K f3",900,1],
["r1b1k2r/pppp1ppp/2n2q1n/2b5/P3P2P/2P4R/1PQP1P2/RNB2K2 b kq -",910,1],
["1r5r/p2pb1pp/bpp1k1q1/5p2/P3nP2/1PP1P1PP/8/3QK1NR b - -",920,1],
["1Q2n1R1/3k4/3p4/1Pp1p3/P7/1K5b/3q4/8 w - -",1240,2],
["rr6/pbpp2Qp/2nk3n/5p2/3P4/qP6/8/1K1B4 w - -",1260,2],
["8/2Q5/1p2p3/2pp1k2/p4P2/3PPRPN/2q1B1K1/8 w - -",1280,2],
["8/8/Q7/6pk/8/5RPP/6K1/3q4 w - -",1300,2],
["rn1qkbn1/2ppp1p1/8/pp3p1p/5P1P/2PrP1PB/PP1P4/RNBQK2b w Qq -",1300,2],
["3k1b2/Q3p3/3p3p/PPp3p1/2P1r3/8/1K6/4q3 b - -",1300,2],
["1n6/p1k5/bp1p2Q1/2p2p1p/5P2/P1qPP1P1/4K3/8 b - -",1320,2],
["4r1k1/5p2/2RppPp1/p4rqp/1p6/1P5P/1B5K/8 b - -",1320,2],
["1Q4nr/p2p1p2/4pkp1/6bp/1PP1P3/3B3P/P2NKPP1/2q3NR b - -",1320,2],
["1n3bQ1/rp1bp3/2pp1kp1/5p2/1qP2P1p/N2P3N/PP2P1PP/R1BK1B1R w - -",1320,2],
["1r1n1r2/1k1b1p2/7P/ppppp3/8/PPPKPP2/2RPR3/1NB3NB b - -",1320,2],
["4k1n1/4r3/4p3/2ppPP2/p5p1/1p4P1/3K4/1q3b2 b - -",1320,2],
["k2q1br1/8/P3Q1p1/2P4p/1pK1PP1P/6P1/2P5/2N3NR w - -",1330,2],
["rq2kbn1/p2bpp1r/1ppp2p1/7p/P1BP1K1B/2P1PP2/1P2Q1PP/RN4NR b q -",1340,2],
["1n6/8/k2pBp2/2p3pK/4q3/p3p3/8/5b2 b - -",1340,2],
["8/n2r1bb1/1pQ1pppp/p7/2P2PP1/3P3B/2k1PN1P/B3KR2 w - -",1340,2],
["1rbqkbnr/1p1np1p1/5p1p/p1pp4/5P2/NP2P2N/P1PPB1PP/R1BQ1RK1 w k -",1350,2],
["k7/8/BppQ1p1p/p7/P2KP2q/NP6/8/R7 w - -",1350,2],
["rnk2r2/ppp2pQp/3np3/1B1p4/P2P1P2/1qP1P1P1/1P5P/2B2K1R w - -",1350,2],
["rn5b/p1Q5/1p4r1/1q2pkpp/1P6/R1PPP1PP/8/1K3B1R w - -",1360,2],
["rn2k3/3bnp1r/7p/3p2p1/p1pP4/P1P1P3/NPKB1P2/R5q1 b - -",1360,2],
["1rbqkr2/pp1p1p2/n2bp3/2p3pp/P1PnP3/2N1K2P/1P3PP1/RBB2QNR b - -",1360,2],
["2rq1b1r/p1p1p2k/2b4p/np1p3Q/3P4/BPPKP1PB/P4PRP/RN6 w - -",1370,2],
["2b2bn1/1p1pkr2/r1q2p1p/p3p2p/P1P1Pn2/1PN1KP1P/R2P2P1/2BB1RN1 b - -",1370,2],
["rnbqkb1r/pp3pp1/4p2p/1NppN3/P4n2/2P4P/1P1PP1P1/R1BQKB1R b KQkq -",1380,2],
["5r2/q7/6b1/3P2R1/1P6/2P1k1PP/8/7K b - -",1380,2],
["rn3b2/5p2/pp1pb1p1/2kpp3/2P1P2B/1PQP2PP/P3BPK1/2R3NR w - -",1390,2],
["n5k1/6p1/qp6/p1p3PP/P1P2B2/NP1P4/4Q3/1K3R2 w - -",1390,2],
["r3kb2/pbp1pp2/n7/4r1p1/q5P1/3P4/1K2B3/8 b - -",1400,2],
["N1b3q1/3k4/5Q1p/2P2pp1/P3p3/1P4R1/3PPPP1/R1B1KBN1 w - -",1400,2],
["r5n1/np3p2/p1p2k2/4p3/2b4p/4qPPP/4P2K/5B1R b - -",1400,2],
["1r1r4/p5pp/bp2k3/3p1p2/P4P2/bPK1P2P/2Q4q/8 b - -",1400,2],
["2bqk3/3p2br/1p1Q2pp/4Pp2/pPB4P/N1PKP1PR/P2P4/6R1 w - -",1400,2],
["rnbk3r/p4p1p/1p2p3/3p2p1/6q1/PP1B4/RBPP3b/1N3K2 b - -",1410,2],
["4r3/1p2kp2/p1np3b/2p1p3/2P1P1q1/PP1P2P1/4N3/R6K b - -",1410,2],
["rn2kb2/ppp1p1pr/4bn1p/1P3p2/3p1P2/3P2qN/P1PKP3/R1BQ1B2 b q -",1420,2],
["r1b1k2r/1ppp1ppp/2n2q1n/p1b5/P3P2P/2P4R/1PQPKP2/RNB5 b kq -",1460,2],
["8/8/7Q/k7/3P1P2/1PP5/PB1KP1P1/R4B2 w - -",1590,2],
["rn1qk3/1pp2ppB/p6n/3pp2p/8/P1PPPP1P/1P5P/RNB1b1KR b q -",1610,2],
["k7/2n5/1p1Q4/2p2p1B/p2P4/N1P1B1PK/PP3P1P/1R5R w - -",1690,2]];let pz=null;
const mated=s=>!legal(s).length&&inCheck(s),pzK=()=>"pzr_"+(me?me.id:""),pzR=()=>{try{return+localStorage.getItem(pzK())||800}catch(e){return 800}};
function fenS(f){const[p,t,c,e]=f.split(" "),b=[];for(const ch of p){if(ch=="/")continue;if(ch>"0"&&ch<"9")for(let i=0;i<+ch;i++)b.push("");else b.push(ch)}return{b,t,c:c=="-"?"":c,ep:e&&e!="-"?sqi(e):-1,h:0}}
function pzElo(win,pr){const r=pzR(),e=1/(1+Math.pow(10,(pr-r)/400)),n=Math.max(100,Math.round(r+32*((win?1:0)-e)));try{localStorage.setItem(pzK(),n)}catch(x){}return n-r}
const pzSt=()=>{try{return Object.assign({done:[],streak:0},JSON.parse(localStorage.getItem(pzK()+"_st")||"{}"))}catch(e){return{done:[],streak:0}}};
function pzSave(f){const x=pzSt();f(x);try{localStorage.setItem(pzK()+"_st",JSON.stringify(x))}catch(e){}}
function pzNext(){const r=pzR(),done=new Set(pzSt().done),prev=pz?pz.i:-1;let c=PZ.map((p,i)=>i).filter(i=>!done.has(PZ[i][0])&&i!=prev);if(!c.length)c=PZ.map((p,i)=>i).filter(i=>i!=prev);
 c=c.map(i=>[Math.abs(PZ[i][1]-r)+Math.random()*120,i]).sort((a,b)=>a[0]-b[0]);const i=c[0][1],s=fenS(PZ[i][0]);pz={i,s,c:s.t,n:PZ[i][2]||1,sel:null,fail:0,done:0,busy:0,lm:null,msg:""};pzDraw()}
function pzDraw(){const s=pz.s,fl=pz.c=="b",ms=pz.sel!=null?legal(s).filter(m=>m.from==pz.sel):[],cells=[];
 for(let k=0;k<64;k++){const i=fl?63-k:k,p=s.b[i];let cl="sq "+(((i>>3)+(i&7))%2?"d":"l");if(i==pz.sel)cl+=" sel";if(pz.lm&&pz.lm.includes(i))cl+=" lm";if(ms.some(m=>m.to==i))cl+=p?" cap":" mv";if(p&&p.toUpperCase()=="K"&&colOf(p)==s.t&&inCheck(s))cl+=" chk";
  cells.push({i,p,cls:cl,html:`${(k&7)==0?`<b class="rk">${8-(i>>3)}</b>`:""}${k>>3==7?`<b class="fl">${F[i&7]}</b>`:""}${p?pcs(p):""}`})}
 paint($("pzb"),cells,{flip:fl,anim:$("pzb")._id===pz});$("pzb")._id=pz;
 const st=pzSt();$("pzr").textContent=pzR();$("pzk").textContent=st.streak;$("pzc").textContent=st.done.length;
 $("pzt").textContent="Puzzle "+PZ[pz.i][1]+" · "+(pz.c=="w"?"Brancas":"Pretas")+" jogam: mate em "+(PZ[pz.i][2]||1);$("pzm").textContent=pz.msg;$("pzm").className="pzm "+(pz.done||pz.good?"ok":pz.fail?"bad":"")}
const mateIn1=s=>legal(s).find(m=>mated(apply(s,m,"q")));
const keeps=n=>{const r=legal(n);return r.length>0&&r.every(x=>mateIn1(apply(n,x,"q")))};
$("pzb").onclick=e=>{const q=e.target.closest(".sq");if(!q||pz.done||pz.busy)return;const i=+q.dataset.i,s=pz.s,m=pz.sel!=null&&legal(s).find(x=>x.from==pz.sel&&x.to==i);
 if(m){const n=apply(s,m,"q"),cur_=pz;pz.sel=null;pz.good=0;
  if(mated(n)){pz.s=n;pz.done=1;pz.lm=[m.from,m.to];const d=pz.fail?0:pzElo(1,PZ[pz.i][1]);pzSave(x=>{const f=PZ[pz.i][0];if(!x.done.includes(f))x.done.push(f);if(!pz.fail)x.streak++});pz.msg=pz.fail?"Resolvido, mas sem pontos (você errou antes).":"Correto! +"+d+" de rating";snd("mate")}
  else if(pz.n==2&&keeps(n)){pz.s=n;pz.lm=[m.from,m.to];pz.n=1;pz.busy=1;pz.good=1;pz.msg="Boa! Agora finalize.";snd("move");
   setTimeout(()=>{if(pz!==cur_)return;const rs=legal(n),r=rs[Math.random()*rs.length|0];pz.s=apply(n,r,"q");pz.lm=[r.from,r.to];pz.busy=0;snd("move");pzDraw()},550)}
  else{if(!pz.fail){pz.fail=1;pzSave(x=>x.streak=0);pz.msg="Esse não é o lance ("+pzElo(0,PZ[pz.i][1])+" de rating). Tente de novo!"}else pz.msg="Ainda não. Procure o xeque-mate.";snd("illegal")}
  return pzDraw()}
 const p=s.b[i];pz.sel=p&&colOf(p)==pz.c&&pz.sel!=i?i:null;pzDraw()};
$("pzn").onclick=pzNext;
