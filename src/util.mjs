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
