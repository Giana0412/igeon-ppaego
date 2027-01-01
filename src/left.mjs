import {$,data,el,gr,today,past,copy,pic} from "./util.mjs";
import {readList,priceText,nextDay} from "./logic.mjs";
const {base,who,to,title,site,why4,days,cards,wk,priceKo,tips,list}=data;
const {items,cut,answered}=readList(location.search,list);
if(items.length&&(answered||Object.keys(cut).length)){
  $("#none").hidden=true;$("#has").hidden=false;
  const keep=items.filter((x,n)=>!(n in cut)),gone=items.map((x,n)=>[x,cut[n]]).filter(a=>a[1]);
  $("#sum").textContent=!gone.length?"다 괜찮으시대요":keep.length?`${gone.length}개 지우고 ${keep.length}개 남았어요`:"다 지우셨어요";
  $("#sub").textContent=keep.length?"남은 것은 싫지 않다는 뜻이에요. 여기서 고르면 돼요.":"물건 말고 밥 한 끼나 함께 보내는 하루는 어떤지 여쭤보세요.";
  if(!keep.length)$(".keep").hidden=true;
  $("#keep").append(...keep.map(x=>{
    const li=el("li","pick"),h=el("h3"),m=el("p","meta"),act=el("p","act");
    if(x.own)h.textContent=x.name;else{const a=el("a",null,x.name);a.href=`${base}gift/${x.id}/`;h.append(a);}
    if(x.own)m.textContent="직접 적은 선물";else if(x.extra)m.textContent="이 사이트가 넣은 후보";
    else{const a=el("a",null,`AI ${x.asked}곳 중 ${x.by.length}곳 · ${wk}`);a.href=gr(x.q);m.append(a,` · ${priceText(x.price)}${x.price?` (${priceKo} AI 답)`:""}`);}
    li.append(pic(x),h,m);if(!x.own)li.append(el("p","why",x.why));
    if(tips[x.kind]){const d=el("details"),u=el("ul");u.append(...tips[x.kind].map(t=>el("li",null,t)));d.append(el("summary",null,x.id==="cash"?"드리기 전에 확인할 것":"사기 전에 확인할 것"),u);li.append(d);}
    if(x.id!=="cash"){const a=el("a",null,"파는 곳 찾기");a.href="https://search.shopping.naver.com/search/all?query="+encodeURIComponent(x.name);a.target="_blank";a.rel="noopener nofollow";act.append(a);li.append(act);}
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
    const d=new Date(v+"T00:00:00Z");d.setUTCDate(d.getUTCDate()-7);
    let t=d.toISOString().slice(0,10);if(t<today())t=today();
    const day=t.replaceAll("-",""),n=new Date(t+"T00:00:00Z");n.setUTCDate(n.getUTCDate()+1);
    const url=`${site}/for/${who}/`,ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//igeon-ppaego//KO","BEGIN:VEVENT",`UID:${who}-${v}@igeon-ppaego`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,"")}`,`DTSTART;VALUE=DATE:${day}`,`DTEND;VALUE=DATE:${n.toISOString().slice(0,10).replaceAll("-","")}`,`SUMMARY:${title} 고르기`,`DESCRIPTION:싫은 것부터 물어보기 ${url}`,`URL:${url}`,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:선물 고르기","TRIGGER:PT10H","END:VALARM","END:VEVENT","END:VCALENDAR",""].join("\r\n");
    const a=el("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="gift.ics";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);
    $("#calmsg").textContent=`${+t.slice(5,7)}월 ${+t.slice(8)}일 알림 파일을 만들었어요. 열면 달력에 들어가요.`;
  });
  let c=0;$("#nextcard").addEventListener("click",()=>{c=(c+1)%cards.length;$("#card").textContent=cards[c];});
  $("#copycard").addEventListener("click",async e=>{const ok=await copy($("#card").textContent);e.target.textContent=ok?"복사했어요":"글을 길게 눌러 복사해 주세요";setTimeout(()=>e.target.textContent="문구 복사",2000);});
}
