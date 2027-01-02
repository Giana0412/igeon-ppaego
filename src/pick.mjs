import {$,data,el,share,pic} from "./util.mjs";
import {readList,gParam,xParam,wParam,cleanOwn} from "./logic.mjs";
const {base,who,tone,why4,first,list}=data,pol=tone==="polite"?1:0;
let {items,cut,want}=readList(location.search,list);if(!items.length)items=first.map(id=>list.find(x=>x.id===id));
const link=p=>new URL(`${base}${p}/${who}/?${gParam(items.map(x=>x.id))}&${xParam(cut)}${wParam(want)}`,location.href).href;
function count(){
  const n=Object.keys(cut).length,left=items.length-n;
  $("#cnt").textContent=!n?"아직 안 지웠어요":left?`${n}개 지웠어요. ${left}개 남아요`:"다 지웠어요";
  $("#back").textContent=n?"지운 것 답장하기":want?"답장하기":"다 괜찮다고 답장하기";
  history.replaceState(null,"",link("pick"));
}
$("#rows").replaceChildren(...items.map((x,n)=>{
  const li=el("li"),b=el("button","tap"),w=el("div","whys");b.type="button";b.append(pic(x),el("span",null,x.name));
  for(const [k,v] of Object.entries(why4)){const c=el("button",null,v[pol]);c.type="button";c.dataset.k=k;w.append(c);
    c.addEventListener("click",()=>{cut[n]=cut[n]===k?"z":k;show();});}
  const show=()=>{const on=n in cut;li.classList.toggle("gone",on);b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",x.name+(on?", 지움":""));w.hidden=!on;
    for(const c of w.children)c.setAttribute("aria-pressed",cut[n]===c.dataset.k);count();};
  b.addEventListener("click",()=>{if(n in cut)delete cut[n];else cut[n]="z";show();});
  li.append(b,w);show();return li;
}));
$("#want").value=want;$("#want").addEventListener("input",e=>{want=cleanOwn(e.target.value);count();});
$("#back").addEventListener("click",async()=>{
  const gone=Object.entries(cut).map(([n,k])=>items[n].name+(k==="z"?"":`(${why4[k][pol]})`));
  const need=want?`필요한 것: ${want}`:"",no=gone.length?(pol?`이건 빼 주세요: ${gone.join(", ")}`:`이건 빼 줘: ${gone.join(", ")}`):need?"":pol?"다 괜찮아요. 아무거나 좋아요":"다 괜찮아. 아무거나 좋아",say=[no,need].filter(Boolean).join("\n");
  const r=await share(say,link("left"));
  $("#cnt").textContent={copied:"복사했어요. 받은 대화방에 붙여 넣으세요",shared:"보냈어요. 고마워요",failed:"복사가 안 됐어요. 이 화면의 주소를 보내 주세요",closed:"아직 안 보냈어요"}[r];
});
