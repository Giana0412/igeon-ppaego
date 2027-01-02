import {$,data,el,gr,today,past,pic,alarm} from "./util.mjs";
import {readList,priceText,nextDay} from "./logic.mjs";
const {base,who,to,title,site,why4,days,wk,priceKo,tips,list}=data;
const {items,cut,answered,want}=readList(location.search,list);
if(items.length&&(answered||Object.keys(cut).length||want)){
  $("#none").hidden=true;$("#has").hidden=false;
  const keep=items.filter((x,n)=>!(n in cut)),gone=items.map((x,n)=>[x,cut[n]]).filter(a=>a[1]);
  $("#sum").textContent=!gone.length?"다 괜찮으시대요":keep.length?`${gone.length}개 지우고 ${keep.length}개 남았어요`:"다 지우셨어요";
  $("#sub").textContent=keep.length?"이 중에 사면 돼요.":"다른 선물로 목록을 다시 보내거나, 뭐가 필요하신지 전화해 보세요.";
  if(want){const a=el("a",null,"네이버에서 찾기");a.href="https://search.naver.com/search.naver?query="+encodeURIComponent(want);a.target="_blank";a.rel="noopener nofollow";
    $("#wanted").append(el("span",null,"보다가 떠오른, 필요하신 것"),el("b",null,want),a);$("#wanted").hidden=false;$("#sub").textContent=keep.length?"적어 주신 것부터 보고, 아래에서도 고를 수 있어요.":"적어 주신 것을 사면 돼요.";}
  if(!keep.length)$(".keep").hidden=true;
  $("#keep").append(...keep.map(x=>{
    const li=el("li","pick"),h=el("h3"),m=el("p","meta"),act=el("p","act");
    if(x.own)h.textContent=x.name;else{const a=el("a",null,x.name);a.href=`${base}gift/${x.id}/`;h.append(a);}
    if(x.own)m.textContent="직접 적은 선물";else if(x.extra)m.textContent="브랜드가 아니라 따로 넣음";
    else{const a=el("a",null,`AI ${x.asked}곳 중 ${x.by.length}곳 · ${wk}`);a.href=gr(x.q);m.append(a,` · ${priceText(x.price)}${x.price?` (${priceKo} AI 답)`:""}`);}
    li.append(pic(x),h,m);if(!x.own)li.append(el("p","why",x.why));
    if(tips[x.kind]){const d=el("details"),u=el("ul");u.append(...tips[x.kind].map(t=>el("li",null,t)));d.append(el("summary",null,x.id==="cash"?"드리기 전에 확인할 것":"사기 전에 확인할 것"),u);li.append(d);}
    if(x.id!=="cash"){const a=el("a",null,"네이버에서 찾기");a.href="https://search.naver.com/search.naver?query="+encodeURIComponent(x.name);a.target="_blank";a.rel="noopener nofollow";act.append(a);li.append(act);}
    return li;}));
  $("#cut").append(...gone.map(([x,k])=>{const li=el("li","out"),d=el("div"),n=el("span","nm");n.append(el("a",null,x.name));li.append(pic(x));d.append(n,el("span","reason",why4[k][1]));li.append(d);return li;}));
  if(!gone.length){$("#cut").append(el("li",null,"없어요"));$("#keepcut").disabled=true;}
  const ids=gone.map(a=>a[0].id).filter(i=>!i.startsWith("~"));
  const noted=()=>ids.length&&ids.every(i=>past(who).includes(i));
  const note=()=>{if(noted()){$("#keepcut").disabled=true;$("#memo").textContent=`적어 뒀어요. 다음 ${title} 목록에서 빠져요.`;}};note();
  $("#keepcut").addEventListener("click",()=>{if(!ids.length)$("#memo").textContent="적어 둘 후보가 없어요.";else if(past(who,[...new Set([...past(who),...ids])]))note();else $("#memo").textContent="이 브라우저에서는 적어 둘 수 없어요.";});
  const nd=nextDay(today());$("#day").min=today();if(nd&&["mom","dad","elders"].includes(who)){$("#day").value=nd[1];$("label[for=day]").textContent=`다음 선물 날 (${nd[0]})`;$("#day").addEventListener("change",()=>$("label[for=day]").textContent="다음 선물 날");}
  $("#cal").addEventListener("submit",e=>{
    e.preventDefault();const v=$("#day").value;if(!v){$("#calmsg").textContent="날짜를 골라 주세요.";return;}
    const t=alarm({who,title,site,v});
    $("#calmsg").textContent=`${+t.slice(5,7)}월 ${+t.slice(8)}일 알림 파일을 만들었어요. 열면 달력에 들어가요.`;
  });
}
