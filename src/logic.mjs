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
  for(const r of s.cuts) if(item.tags.includes(r)) return reasons[r].why;
  for(const w of s.words||[]) if(hasWord(item,w)) return `‘${w}’ 빼기로 해서 지웠어요`;
  if(s.budget&&item.price&&item.price.lo>s.budget) return `${won(item.price.lo)}부터라 예산을 넘어요`;
  return null;
}
const lux=x=>+x.tags.includes("luxury");
// 남은 것 중 셋. 명품은 뒤로. 예산을 골랐으면 가격을 아는 것 먼저, 그다음 꼽은 AI 가 많은 순. 종류가 겹치지 않게 고른다.
export function pick(list,s,reasons,n=3){
  const left=list.filter(x=>!cutReason(x,s,reasons)).sort((a,b)=>(s.budget?(!!b.price-!!a.price):0)||lux(a)-lux(b)||b.by.length-a.by.length||a.id.localeCompare(b.id));
  const out=[],kinds=new Set();
  for(const x of left) if(out.length<n&&!kinds.has(x.kind)){out.push(x);kinds.add(x.kind);}
  for(const x of left) if(out.length<n&&!out.includes(x)) out.push(x);
  return out;
}
// 왜 이 셋에 들었는지 한 줄로.
export function keepReason(x,s){
  const a=[];
  if(s.budget&&x.price) a.push(x.price.hi&&x.price.hi<=s.budget?"예산 안이에요":"예산 안에서 살 수 있는 것부터 있어요");
  else if(s.budget) a.push("가격을 몰라서 예산은 직접 확인해야 해요");
  a.push(x.by.length===x.asked?"AI가 모두 꼽았어요":x.by.length*2>x.asked?"AI 절반 넘게 꼽았어요":"종류가 겹치지 않게 골랐어요");
  return a.join(". ")+".";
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
