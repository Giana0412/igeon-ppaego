import {$,$$,data,el,gr,past,share,pic,sent,today,alarm,fresh} from "./util.mjs";
import {sendList,parse,query,gParam,cleanOwn,nextDay,nights} from "./logic.mjs";
const {base,who,to,ask,wk,week,title,site,reasons,list}=data;
let s={...parse(location.search,list,reasons),own:[],past:past(who)},now=[];
const msg=t=>$("#msg").textContent=t;
const link=()=>new URL(`${base}pick/${who}/?${gParam(now.map(x=>x.id))}`,location.href).href;
function row(x){
  const li=el("li"),d=el("div"),sm=el("small"),b=el("button","link",x.own?"빼기":"바꾸기");li.dataset.id=x.id;
  if(x.own)d.append(el("span","nm",x.name));else{const a=el("a","nm",x.name);a.href=`${base}gift/${x.id}/`;d.append(a);}
  if(x.own)sm.textContent="직접 적음";else if(x.extra)sm.textContent="브랜드가 아니라 따로 넣음";
  else{const a=el("a",null,`AI ${x.asked}곳 중 ${x.by.length}곳 · ${wk}`);a.href=gr(x.q);sm.append(a);}
  b.type="button";b.dataset.swap=x.id;b.setAttribute("aria-label",x.own?x.name+" 빼기":x.name+" 대신 다른 선물 넣기");d.append(sm);li.append(pic(x),d,b);return li;
}
function draw(){
  now=sendList(list,s,reasons);
  $("#nine").replaceChildren(...now.map(row));
  $("#send").disabled=now.length<2;if(now.length<2)msg("보낼 선물이 모자라요. 뺀 조건을 하나 풀어 보세요.");
  $("#peek").href=link();
  $$("[data-no]").forEach(b=>b.setAttribute("aria-pressed",s.cuts.includes(b.dataset.no)));
  $$("[data-b]").forEach(b=>b.setAttribute("aria-pressed",s.budget===+b.dataset.b));
  const gone=list.filter(x=>s.past.includes(x.id)).map(x=>x.name),p=$("#past");p.hidden=!gone.length;
  if(gone.length){const b=el("button","link","기억 지우기");b.type="button";b.id="forget";p.replaceChildren(`지난번에 지우신 것은 뺐어요: ${gone.join(", ")}. `,b);}
  $("#reset").hidden=!query(s)&&!s.own.length;
  history.replaceState(null,"",location.pathname+query(s));
}
const flip=(a,v)=>a.includes(v)?a.filter(x=>x!==v):[...a,v];
$("#own").addEventListener("submit",e=>{
  e.preventDefault();const i=$("#ownname"),n=cleanOwn(i.value),m=$("#ownmsg");if(!n)return;
  if(now.some(x=>x.name===n)){m.textContent="이미 목록에 있어요.";return;}
  if(s.own.length>=3){m.textContent="세 개까지 넣을 수 있어요.";return;}
  s.own.push(n);i.value="";m.textContent=`${n}, 목록에 넣었어요.`;draw();
});
document.addEventListener("click",async e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.swap){
    const id=b.dataset.swap,at=now.findIndex(x=>x.id===id),had=new Set(now.map(x=>x.id)),n=now[at].name;
    if(id.startsWith("~"))s.own=s.own.filter(x=>"~"+x!==id);else s.manual.push(id);
    draw();const add=now.find(x=>!had.has(x.id));msg(add?`${n} 대신 ${add.name}, 넣었어요.`:`${n}, 뺐어요.`);
    ($("#nine").children[Math.min(at,now.length-1)]?.querySelector("button")||$("#send")).focus();
  }
  else if(b.dataset.no){s.cuts=flip(s.cuts,b.dataset.no);msg("");draw();}
  else if(b.dataset.b!==undefined){s.budget=+b.dataset.b;msg("");draw();}
  else if(b.id==="forget"){past(who,null);s.past=[];draw();}
  else if(b.id==="reset"){s={budget:0,cuts:[],words:[],manual:[],own:[],past:s.past};msg("");draw();}
  else if(b.id==="send"){
    const u=link(),r=await share(ask,u);if(r==="copied"||r==="shared"){sent(who,{d:today(),u:new URL(u).search});band();}
    msg(r==="copied"?`문구와 링크를 복사했어요. ${to}와의 대화방에 붙여 넣으세요.`:r==="shared"?"보냈어요. 답장으로 오는 링크를 열면 남은 선물이 보여요.":r==="failed"?"복사가 안 됐어요. ‘받는 화면 보기’를 눌러 그 주소를 보내 주세요.":"");
  }
});
draw();
// 다음 선물 날과 지난번에 보낸 목록. 다시 왔을 때 이어서 쓰는 자리.
const md=d=>`${+d.slice(5,7)}월 ${+d.slice(8,10)}일`;
function band(){
  const b=$("#band"),nd=["mom","dad","elders"].includes(who)?nextDay(today()):null,last=sent(who),rows=[];
  if(nd){const n=nights(today(),nd[1]),p=el("p"),a=el("button","link","일주일 전 알림 받기");a.type="button";a.addEventListener("click",()=>{const d=alarm({who,title,site,v:nd[1]});p.replaceChildren(el("b",null,`${md(d)} 알림 파일`),"을 만들었어요. 열면 달력에 들어가요.");});
    p.append(el("b",null,n?`${nd[0]}까지 ${n}일`:`오늘이 ${nd[0]}이에요`),` ${md(nd[1])} `);if(n>0)p.append(a);rows.push(p);}
  if(last?.u&&/^\d{4}-\d\d-\d\d$/.test(last.d)){const p=el("p"),a=el("a","link","그 목록 열기");a.href=`${base}pick/${who}/${last.u}`;p.append(el("b",null,`${md(last.d)}에 보낸 목록`),"이 있어요. ",a);rows.push(p);}
  b.replaceChildren(...rows);b.hidden=!rows.length;
}
band();fresh($("#fresh"),base,week,wk);
