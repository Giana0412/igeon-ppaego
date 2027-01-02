// 지우고 남기는 규칙. 빌드(Node)와 브라우저가 같은 파일을 쓴다.
export const won=m=>m>=1?`${String(Math.round(m*10)/10)}만 원`:`${Math.round(m*10)}천 원`;
export function priceText(p){
  if(!p) return "AI 답에 가격이 없어요";
  if(p.hi===null) return `${won(p.lo)}부터`;
  return p.lo===p.hi?`${won(p.lo)}쯤`:`${won(p.lo)}~${won(p.hi)}`;
}
const flat=t=>t.toLowerCase().replace(/\s+/g,"");
export const cleanWord=t=>t.replace(/[,\s]+/g," ").trim().slice(0,12);
// 적은 말이 이름·종류·관련 낱말에 있는지. 한 글자는 엉뚱하게 걸리지 않게 낱말이 똑같을 때만.
export function hasWord(item,w){
  const k=flat(w),parts=[...item.name.split(" "),...item.kind.split(/[· ]/),item.kind,...(item.words||"").split(" ")].map(flat);
  return !!k&&(k.length===1?parts.includes(k):flat(item.name).includes(k)||parts.some(p=>p.includes(k)));
}
// 왜 지웠는지 돌려준다. 남는 것이면 null.
export function cutReason(item,s,reasons){
  if(s.manual.includes(item.id)) return "직접 뺐어요";
  if(s.past?.includes(item.id)) return "지난번에 지우셔서 뺐어요";
  for(const r of s.cuts) if(item.tags.includes(r)) return reasons[r].why;
  for(const w of s.words||[]) if(hasWord(item,w)) return `‘${w}’ 빼기로 해서 지웠어요`;
  if(s.budget&&item.price&&item.price.lo>s.budget) return `${won(item.price.lo)}부터라 예산을 넘어요`;
  return null;
}
const lux=x=>+x.tags.includes("luxury");
// 남은 것 중 n개. 명품은 뒤로. 예산을 골랐으면 가격을 아는 것 먼저, 그다음 꼽은 AI 가 많은 순. 종류가 겹치지 않게 고른다.
export function pick(list,s,reasons,n=3){
  const left=list.filter(x=>!cutReason(x,s,reasons)).sort((a,b)=>(s.budget?(!!b.price-!!a.price):0)||lux(a)-lux(b)||b.by.length-a.by.length||a.id.localeCompare(b.id));
  const out=[],kinds=new Set();
  for(const x of left) if(out.length<n&&!kinds.has(x.kind)){out.push(x);kinds.add(x.kind);}
  for(const x of left) if(out.length<n&&!out.includes(x)) out.push(x);
  return out;
}
export function parse(search,list,reasons){
  const p=new URLSearchParams(search),b=Number(p.get("b"));
  const split=k=>(p.get(k)||"").split(",").filter(Boolean);
  return {budget:[3,5,10,20,50].includes(b)?b:0,cuts:split("no").filter(k=>reasons[k]),words:[...new Set(split("w").map(cleanWord).filter(Boolean))].slice(0,5),manual:split("x").filter(id=>list.some(i=>i.id===id))};
}
export function query(s){
  const a=[]; if(s.budget)a.push("b="+s.budget); if(s.cuts.length)a.push("no="+s.cuts.join(",")); if(s.words.length)a.push("w="+s.words.map(encodeURIComponent).join(",")); if(s.manual.length)a.push("x="+s.manual.join(","));
  return a.length?"?"+a.join("&"):"";
}

// 보낼 목록. 현금·상품권은 앞에, 직접 적은 것은 그다음, 나머지는 종류가 겹치지 않게 아홉까지.
export const SIZE=9;
export function sendList(list,s,reasons){
  const head=list.filter(x=>x.extra&&!cutReason(x,s,reasons)),own=(s.own||[]).map(own1);
  return [...head,...own,...pick(list.filter(x=>!x.extra),s,reasons,SIZE-head.length-own.length)];
}
export const own1=name=>({id:"~"+name,name,kind:"직접 적음",own:true,tags:[],by:[],asked:0,price:null,why:"직접 적어 넣은 선물이에요."});
export const cleanOwn=t=>String(t).replace(/[,~\s]+/g," ").trim().slice(0,20);
// 받는 분이 지울 때 고르는 까닭. 주소에는 한 글자로 담는다.
export const why4={h:["집에 있어","집에 있어요"],n:["안 써","안 써요"],p:["부담돼","부담돼요"],z:["그냥 싫어","그냥 별로예요"]};
export const gParam=ids=>"g="+ids.map(encodeURIComponent).join(",");
export const xParam=x=>"x="+Object.entries(x).map(([n,r])=>n+r).join(",");
export const wParam=w=>cleanOwn(w)?"&w="+encodeURIComponent(cleanOwn(w)):"";
// 주소에서 목록과 지운 것을 읽는다. 모르는 값은 버린다.
export function readList(search,list){
  const p=new URLSearchParams(search),seen=new Set(),out=[];
  for(const id of (p.get("g")||"").split(",")){
    const own=id.startsWith("~")?cleanOwn(id):"",x=own?own1(own):list.find(i=>i.id===id);
    if(x&&!seen.has(x.id)&&out.length<SIZE){seen.add(x.id);out.push(x);}
  }
  const cut={};
  for(const t of (p.get("x")||"").split(",")){const m=/^(\d)([hnpz])$/.exec(t);if(m&&+m[1]<out.length)cut[m[1]]=m[2];}
  return {items:out,cut,answered:p.has("x"),want:cleanOwn(p.get("w")||"")};
}
// 명절과 어버이날. 지난 날짜는 건너뛴다.
export const days=[["설","2027-02-07"],["어버이날","2027-05-08"],["추석","2027-09-15"],["설","2028-01-27"],["어버이날","2028-05-08"]];
export const nextDay=today=>days.find(d=>d[1]>=today);
export const nights=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
// status.json 을 사람이 읽을 말로. checked 는 GenRank 에 물어본 날, ok 는 답을 받았는지.
export function freshText(s,week,wk,today){
  const d=x=>`${+x.slice(5,7)}월 ${+x.slice(8,10)}일`;
  if(s?.week>week)return {text:"더 새로운 답이 나왔어요. 새로고침하면 바뀌어요.",bad:true};
  if(!s?.checked)return {text:`${wk} 답으로 만든 목록이에요.`,bad:false};
  if(!s.ok)return {text:`${d(s.checked)}에 GenRank에서 새 답을 받지 못했어요. 지금 목록은 ${wk} 답이에요.`,bad:true};
  if(nights(s.checked,today)>3)return {text:`${d(s.checked)} 뒤로 새 답을 확인하지 못했어요. 지금 목록은 ${wk} 답이에요.`,bad:true};
  return {text:`${d(s.checked)}에 확인했어요. 가장 새로운 ${wk} 답이에요.`,bad:false};
}
