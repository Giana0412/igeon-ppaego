import {freshText} from "./logic.mjs";
export const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
export const data=JSON.parse($("#data").textContent);
export const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
export const gr=q=>"https://www.genrank.com/ko-kr/q/"+q;
export const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
// 기기에 적어 둔 것. 저장이 막힌 브라우저에서는 빈 값으로 지나간다.
export function past(who,save){
  let all={};try{all=JSON.parse(localStorage.getItem("igeon"))||{};}catch{}
  if(save===undefined)return Array.isArray(all[who])?all[who]:[];
  if(save)all[who]=save;else delete all[who];
  try{localStorage.setItem("igeon",JSON.stringify(all));return true;}catch{return false;}
}
export async function copy(t){try{await navigator.clipboard.writeText(t);return true;}catch{return false;}}
// 휴대폰은 공유 창, 없으면 복사. 돌려주는 값: shared, copied, closed, failed
export async function share(text,url){
  if(navigator.share&&matchMedia("(pointer:coarse)").matches){try{await navigator.share({text,url});return "shared";}catch(e){if(e.name==="AbortError")return "closed";}}
  return await copy(text+"\n"+url)?"copied":"failed";
}
document.documentElement.classList.add("js");
export function pic(x){
  const n="http://www.w3.org/2000/svg",s=document.createElementNS(n,"svg"),u=document.createElementNS(n,"use");
  s.setAttribute("class","art");s.setAttribute("aria-hidden","true");u.setAttribute("href",`${data.base}art.svg#${x.art||"gift"}`);s.append(u);return s;
}
// 마지막으로 보낸 목록 하나만 기기에 적는다.
export function sent(who,save){
  let all={};try{all=JSON.parse(localStorage.getItem("igeon-sent"))||{};}catch{}
  if(!save)return all[who]||null;
  all[who]=save;try{localStorage.setItem("igeon-sent",JSON.stringify(all));}catch{}
}
// 선물 날 v 의 일주일 전 알림(.ics)을 내려받게 하고 그 날짜를 돌려준다.
export function alarm({who,title,site,v}){
  const d=new Date(v+"T00:00:00Z");d.setUTCDate(d.getUTCDate()-7);
  let t=d.toISOString().slice(0,10);if(t<today())t=today();
  const n=new Date(t+"T00:00:00Z");n.setUTCDate(n.getUTCDate()+1);
  const url=`${site}/for/${who}/`,ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//igeon-ppaego//KO","BEGIN:VEVENT",`UID:${who}-${v}@igeon-ppaego`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,"")}`,`DTSTART;VALUE=DATE:${t.replaceAll("-","")}`,`DTEND;VALUE=DATE:${n.toISOString().slice(0,10).replaceAll("-","")}`,`SUMMARY:${title} 고르기`,`DESCRIPTION:싫은 것부터 물어보기 ${url}`,`URL:${url}`,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:선물 고르기","TRIGGER:PT10H","END:VALARM","END:VEVENT","END:VCALENDAR",""].join("\r\n");
  const a=el("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="gift.ics";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);
  return t;
}
// 목록이 얼마나 새것인지 알려 준다. 날마다 도는 작업이 GenRank 응답 결과를 status.json 에 적는다.
export async function fresh(p,base,week,wk){
  const say=(t,bad)=>{p.textContent=t;p.classList.toggle("bad",!!bad);},slow=setTimeout(()=>say("새 답이 나왔는지 확인하는 중이에요. 목록은 먼저 쓰셔도 돼요."),1200);
  try{
    const r=await fetch(base+"status.json",{cache:"no-store",signal:AbortSignal.timeout(8000)});if(!r.ok)throw 0;
    const m=freshText(await r.json(),week,wk,today());say(m.text,m.bad);
  }catch{say(`새 답이 나왔는지 확인하지 못했어요. 지금 목록은 ${wk} 답이에요.`,true);}
  clearTimeout(slow);
}
