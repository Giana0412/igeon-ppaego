import {cleanWord,hasWord,cutReason,pick,keepReason,parse,query,priceText} from "./logic.mjs";
const {list,reasons,base,cards,tips,ai}=JSON.parse(document.getElementById("data").textContent);
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
let s=parse(location.search,list,reasons);
const opened=new Set();let cardNo=0;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
function card(x){
  const li=el("li","pick");li.dataset.id=x.id;
  const h=el("h3"),a=el("a",null,x.name);a.href=`${base}gift/${x.id}/`;h.append(a);
  const meta=el("p","meta",`AI ${x.asked}곳 중 ${x.by.length}곳이 꼽음 · ${priceText(x.price)}`);
  const act=el("p","act"),shop=el("a",null,"상품 찾기");shop.href="https://search.shopping.naver.com/search/all?query="+encodeURIComponent(x.name);shop.rel="noopener nofollow";shop.target="_blank";
  const b=el("button","cut","이건 빼고");b.type="button";b.dataset.cut=x.id;b.setAttribute("aria-label",x.name+" 빼고 다음 선물 보기");
  const d=el("details"),ul=el("ul");d.open=opened.has(x.id);d.addEventListener("toggle",()=>d.open?opened.add(x.id):opened.delete(x.id));
  (tips[x.kind]||[]).forEach(t=>ul.append(el("li",null,t)));
  d.append(el("summary",null,"사기 전에 확인할 것"),ul,el("p","hint","꼽은 곳: "+x.by.map(k=>ai[k]).join(", ")));
  act.append(shop,b);li.append(h,meta,el("p","why",x.why),el("p","because",keepReason(x,s)),d,act);return li;
}
function draw(focus){
  let cut=0;
  for(const x of list){
    const row=document.getElementById("r-"+x.id),why=cutReason(x,s,reasons);
    row.classList.toggle("out",!!why);if(why)cut++;
    $(".reason",row).textContent=why||"";
    const b=$("button",row);b.textContent=s.manual.includes(x.id)?"다시 넣기":"빼기";b.hidden=!!why&&!s.manual.includes(x.id);
    b.setAttribute("aria-label",`${x.name} ${b.textContent}`);
  }
  const p=pick(list,s,reasons),ul=$("#picks");ul.replaceChildren(...p.map(card));
  $("#count").textContent=cut?`${list.length}개 중 ${cut}개를 지웠어요`:`후보 ${list.length}개, 아직 안 지웠어요`;
  $("#left").textContent=p.length===3?"남은 셋":p.length?`남은 ${["","하나","둘"][p.length]}`:"다 지워졌어요";
  $("#empty").hidden=p.length>0;
  $$("[data-no]").forEach(b=>b.setAttribute("aria-pressed",s.cuts.includes(b.dataset.no)));
  $$("[data-b]").forEach(b=>b.setAttribute("aria-pressed",s.budget===Number(b.dataset.b)));
  $("#words").replaceChildren(...s.words.map(w=>{const b=el("button",null,w);b.type="button";b.dataset.word=w;b.setAttribute("aria-pressed","true");b.setAttribute("aria-label",w+" 조건 없애기");return b;}));
  $("#reset").hidden=!query(s);
  history.replaceState(null,"",location.pathname+query(s));
  if(focus) ($("#picks button")||$("#reset")).focus();
}
const say=t=>$("#wordmsg").textContent=t;
$("#etc").addEventListener("submit",e=>{
  e.preventDefault();const i=$("#word"),w=cleanWord(i.value);if(!w)return;
  if(s.words.includes(w))return say(`이미 넣은 말이에요: ${w}`);
  if(s.words.length>=5)return say("다섯 개까지 넣을 수 있어요. 하나를 눌러서 없애 주세요.");
  const n=list.filter(x=>hasWord(x,w)).length;
  if(!n)return say(`‘${w}’에 맞는 후보를 못 찾았어요. 아래 목록에서 직접 빼 주세요.`);
  s.words.push(w);i.value="";say(`‘${w}’ 후보 ${n}개를 지웠어요.`);draw();
});
const flip=(a,v)=>a.includes(v)?a.filter(x=>x!==v):[...a,v];
document.addEventListener("click",async e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.no){s.cuts=flip(s.cuts,b.dataset.no);draw();}
  else if(b.dataset.word){s.words=s.words.filter(w=>w!==b.dataset.word);say("");draw();$("#word").focus();}
  else if(b.dataset.b!==undefined){s.budget=Number(b.dataset.b);draw();}
  else if(b.dataset.cut){s.manual=flip(s.manual,b.dataset.cut);draw(!!b.closest("#picks"));}
  else if(b.id==="reset"||b.dataset.reset!==undefined){s={budget:0,cuts:[],words:[],manual:[]};say("");draw();}
  else if(b.id==="nextcard"){cardNo=(cardNo+1)%cards.length;$("#card").textContent=cards[cardNo];}
  else if(b.dataset.copy){
    const t=b.dataset.copy==="link"?location.href:$("#card").textContent,old=b.textContent;
    try{await navigator.clipboard.writeText(t);b.textContent="복사했어요";}catch{b.textContent="복사가 안 됐어요. 직접 선택해 주세요";}
    setTimeout(()=>b.textContent=old,2000);
  }
});
document.documentElement.classList.add("js");draw();
