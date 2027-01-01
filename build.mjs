// 정적 사이트를 dist/ 에 만든다. 외부 패키지 없음.  SITE=https://... node build.mjs
import fs from "node:fs";import path from "node:path";
import {items,people,reasons,ai,words,tips} from "./data/items.mjs";
import {pick,keepReason,priceText} from "./src/logic.mjs";
const SITE=(process.env.SITE||"https://giana0412.github.io/igeon-ppaego").replace(/\/$/,""),base=(process.env.BASE??new URL(SITE+"/").pathname);
const ans=JSON.parse(fs.readFileSync("data/answers.json"));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const all=items.map(x=>{const a=ans[x.q],by=a?.named[x.entity];if(!by)throw Error(`데이터에 없는 후보: ${x.id} (${x.q} / ${x.entity})`);
  for(const t of x.tags)if(!reasons[t])throw Error("모르는 이유 "+t);return {...x,words:words[x.kind]||"",by,asked:a.asked,question:a.text,week:a.week};});
const weeks=new Set(all.map(x=>x.week));if(weeks.size!==1)throw Error("측정 주가 섞였어요: "+[...weeks]);
const week=[...weeks][0],[Y,M,D]=week.split("-").map(Number),weekKo=`${Y}년 ${M}월 ${D}일 주`;
const gr=q=>`https://www.genrank.com/ko-kr/q/${q}`;
const out=(p,h)=>{const f=path.join("dist",p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,h);};
const urls=[];
function page(p,{title,desc,body,og="site",ld,script=""}){
  const url=`${SITE}/${p}`;if(!p.endsWith(".html"))urls.push(url);
  out(p.endsWith(".html")?p:p+"index.html",`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="이건 빼고"><meta property="og:locale" content="ko_KR"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og/${og}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#e6ebe4"><link rel="icon" href="${base}icon.svg" type="image/svg+xml"><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><link rel="stylesheet" href="${base}style.css">${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>`:""}</head><body><header><div class="wrap"><a class="logo" href="${base}"><i>이건</i> 빼고</a><nav><a href="${base}about/">어떻게 고르나요</a></nav></div></header><main class="wrap">${body}</main><footer><div class="wrap"><p>출처: <a href="https://www.genrank.com/ko-kr">GenRank.com</a> · ${weekKo} 측정</p><p>후보를 고르고 지우는 규칙은 이 사이트가 만들었어요. GenRank의 순위나 추천이 아니에요.</p></div></footer>${script}</body></html>`);
}
const none={budget:0,cuts:[],manual:[]};
const card=x=>`<li class="pick"><h3><a href="${base}gift/${x.id}/">${esc(x.name)}</a></h3><p class="meta">AI ${x.asked}곳 중 ${x.by.length}곳이 꼽음 · ${priceText(x.price)}</p><p class="why">${esc(x.why)}</p><p class="because">${keepReason(x,none)}</p><details><summary>사기 전에 확인할 것</summary><ul>${tips[x.kind].map(t=>`<li>${t}</li>`).join("")}</ul></details></li>`;
function tool(who,h1,lead){
  const p=people[who],list=all.filter(x=>x.to.includes(who)).sort((a,b)=>b.by.length-a.by.length||a.id.localeCompare(b.id));
  const has=new Set(list.flatMap(x=>x.tags)),btn=g=>Object.entries(reasons).filter(([k,r])=>r.g===g&&has.has(k)&&(!r.only||r.only.includes(who))).map(([k,r])=>`<button type="button" data-no="${k}" aria-pressed="false">${r.label}</button>`).join("");
  const have=btn("have"),data=JSON.stringify({base,reasons,ai,cards:p.cards,tips:Object.fromEntries([...new Set(list.map(x=>x.kind))].map(k=>[k,tips[k]])),list:list.map(({id,name,kind,words,tags,why,price,by,asked})=>({id,name,kind,words,tags,why,price,by,asked}))}).replace(/</g,"\\u003c");
  return {list,body:`<h1>${h1}</h1><p class="lead">${esc(lead)}</p>
<nav aria-label="받는 분"><ul class="who">${Object.entries(people).map(([k,v])=>`<li><a href="${base}for/${k}/"${k===who?' aria-current="page"':""}>${v.name}</a></li>`).join("")}</ul></nav>
<section class="ask" aria-label="지울 조건">
<fieldset><legend>못 쓰는 것</legend><div class="opts">${btn("no")}</div></fieldset>
${have?`<fieldset><legend>이미 있는 것</legend><div class="opts">${have}</div></fieldset>`:""}
${btn("how")?`<fieldset><legend>드리는 상황</legend><div class="opts">${btn("how")}</div></fieldset>`:""}
<form id="etc"><fieldset><legend>기타</legend><div><div class="opts"><label class="sr" for="word">빼고 싶은 것 직접 적기</label><input id="word" maxlength="12" autocomplete="off" placeholder="예: 가죽, 닥스, 빵"><button type="submit">빼기</button><span id="words" class="opts"></span></div><p class="hint" id="wordmsg" role="status"></p><p class="hint">이름과 종류만 보고 지워요. 알레르기 재료는 포장에서 꼭 확인하세요.</p></div></fieldset></form>
<fieldset><legend>예산</legend><div class="opts"><button type="button" data-b="0" aria-pressed="true">상관없음</button>${[3,5,10,20,50].map(b=>`<button type="button" data-b="${b}" aria-pressed="false">${b}만 원까지</button>`).join("")}</div></fieldset>
</section>
<div class="cols"><section class="keep"><h2 id="left">남은 셋</h2><p class="status" id="count" role="status">후보 ${list.length}개</p><ol id="picks">${pick(list,none,reasons).map(card).join("")}</ol><p id="empty" hidden>남은 선물이 없어요. 조건을 하나 풀어 보세요. <button class="plain" type="button" data-reset>처음부터</button></p>
<div class="send"><p class="t">같이 보낼 말</p><p id="card">${esc(p.cards[0])}</p><button class="plain" type="button" data-copy="card">문구 복사</button><button class="plain js-only" type="button" id="nextcard">다른 문구</button><button class="plain" type="button" data-copy="link">이 목록 링크 복사</button><button class="plain" type="button" id="reset" hidden>처음부터</button></div></section>
<section class="all"><h2>${p.title} 후보</h2><p class="status">꼽은 AI가 많은 순서예요. 질문이 다르면 숫자를 바로 견주기는 어려워요.</p><ul class="list">${list.map(x=>`<li id="r-${x.id}"><div><span class="nm"><a href="${base}gift/${x.id}/">${esc(x.name)}</a></span><small>${x.by.length}/${x.asked}곳 · ${priceText(x.price)}</small><span class="reason"></span></div><button type="button" data-cut="${x.id}">빼기</button></li>`).join("")}</ul></section></div>`,
  script:`<script type="application/json" id="data">${data}</script><script type="module" src="${base}app.mjs"></script>`};
}
fs.rmSync("dist",{recursive:true,force:true});
const how=`<section class="note"><h2>후보는 어디서</h2><div><p>GenRank는 매주 AI 여섯 곳에 같은 질문을 하고 답을 기록해요. 그중 선물을 묻는 질문의 답에서 두 곳 이상이 꼽은 것만 가져왔어요.</p><p>가격은 AI가 답에 적은 값이에요. 지금 파는 값과 다를 수 있으니 사기 전에 확인하세요.</p></div></section>`;
{const t=tool("mom",`<span class="strike">못 드릴 선물</span>부터<br>지워 드려요`,"추천은 많은데 이미 있거나 못 쓰는 게 섞여 있죠. 그것부터 지우고 셋만 남겨요.");
 page("",{title:"이건 빼고 | 못 드릴 선물부터 지우는 선물 고르기",desc:"받는 분이 이미 갖고 있거나 못 쓰는 선물을 지우고 셋만 남겨요. AI 여섯 곳이 꼽은 선물 후보에서 시작합니다.",body:t.body+how,script:t.script,ld:{"@context":"https://schema.org","@type":"WebSite",name:"이건 빼고",url:SITE+"/",inLanguage:"ko"}});}
for(const [k,p] of Object.entries(people)){
 const t=tool(k,`${p.title},<br>이건 빼고`,p.lead);
 page(`for/${k}/`,{title:`${p.title}, 뺄 것부터 지우고 셋만 남기기 | 이건 빼고`,desc:`${p.title} 후보 ${t.list.length}개에서 이미 있는 것, 못 쓰는 것, 예산을 넘는 것을 지워요. ${t.list.slice(0,3).map(x=>x.name).join(", ")} 등.`,og:k,body:t.body+how,script:t.script,
 ld:{"@context":"https://schema.org","@type":"ItemList",name:`${p.title} 후보`,itemListElement:t.list.map((x,n)=>({"@type":"ListItem",position:n+1,name:x.name,url:`${SITE}/gift/${x.id}/`}))}});}
for(const x of all){
 const skip=x.tags.map(t=>reasons[t]),no=skip.filter(r=>r.g==="no").map(r=>r.label),how=skip.filter(r=>r.g==="how").map(r=>r.label),have=skip.filter(r=>r.g==="have").map(r=>`${r.label}, 이미 있을 때`);
 const alt=all.filter(y=>y.id!==x.id&&y.kind!==x.kind&&y.to.includes(x.to[0])&&!y.tags.some(t=>x.tags.includes(t))).sort((a,b)=>a.tags.includes("luxury")-b.tags.includes("luxury")||b.by.length-a.by.length).slice(0,3);
 page(`gift/${x.id}/`,{title:`${x.name} 선물, 이럴 땐 빼세요 | 이건 빼고`,desc:`${x.name}: AI ${x.asked}곳 중 ${x.by.length}곳이 꼽았어요. ${priceText(x.price)}. 빼야 할 때와 대신 드릴 선물.`,og:x.to[0],
 body:`<article class="gift"><p class="crumb">${x.to.map(t=>`<a href="${base}for/${t}/">${people[t].title}</a>`).join(" · ")}</p><h1>${esc(x.name)}</h1><p class="big">${esc(x.why)}</p>
<h2>이럴 땐 빼세요</h2>${skip.length?`<ul>${[...have,...no,...how].map(r=>`<li>${r}</li>`).join("")}</ul>`:`<p>크게 걸리는 조건은 찾지 못했어요. 이미 있는지만 확인하세요.</p>`}
${alt.length?`<h2>뺐다면 대신</h2><ul>${alt.map(y=>`<li><a href="${base}gift/${y.id}/">${esc(y.name)}</a> (${priceText(y.price)})</li>`).join("")}</ul>`:""}
<h2>사기 전에 확인할 것</h2><ul>${tips[x.kind].map(t=>`<li>${t}</li>`).join("")}</ul>
<h2>AI가 뭐라고 했나</h2><table><tr><th scope="row">물어본 말</th><td>${esc(x.question)}</td></tr><tr><th scope="row">꼽은 곳 (${x.asked}곳 중 ${x.by.length}곳)</th><td>${Object.keys(ai).filter(k=>x.by.includes(k)).map(k=>ai[k]).join(", ")}</td></tr><tr><th scope="row">답에 나온 가격</th><td>${x.price?`${priceText(x.price)}<br>${esc(x.price.of)}, ${x.price.by.map(k=>ai[k]).join("·")} 답`:"없어요"}</td></tr><tr><th scope="row">측정한 주</th><td>${weekKo}</td></tr></table>
<p><a href="${gr(x.q)}">GenRank에서 이 질문의 답 보기</a></p><p class="end"><a href="https://search.shopping.naver.com/search/all?query=${encodeURIComponent(x.name)}" rel="noopener nofollow">네이버 쇼핑에서 찾기</a></p></article>`});}
page("about/",{title:"어떻게 고르나요 | 이건 빼고",desc:"이건 빼고가 선물 후보를 모으고 지우는 방법, 가격의 출처와 한계.",body:`<article class="gift end"><h1>어떻게 고르나요</h1>
<h2>후보 모으기</h2><p>GenRank가 ${weekKo}에 기록한 선물 질문 ${new Set(all.map(x=>x.q)).size}개의 답을 읽고, AI 여섯 곳 중 두 곳 이상이 꼽은 선물 ${all.length}개를 골랐어요. 한 곳만 꼽은 것은 넣지 않았어요.</p>
<h2>지우기</h2><p>선물마다 술, 단맛, 향, 사이즈 같은 표시를 사람이 확인하며 달았어요. 고른 조건과 표시가 겹치면 지우고 이유를 보여 줘요. 기타 칸에 적은 말은 선물의 이름과 종류에서만 찾아요. 재료까지는 알지 못해요.</p>
<h2>셋 남기기</h2><p>남은 것 중 꼽은 AI가 많은 순서로, 종류가 겹치지 않게 셋을 골라요. 명품은 부담이 커서 뒤로 미뤄요. 예산을 고르면 가격을 아는 것을 먼저 보여 줘요. 이 순서는 이 사이트의 규칙이고 GenRank 점수가 아니에요.</p>
<h2>믿지 말아야 할 것</h2><ul><li>가격은 AI가 답에 적은 값이라 틀리거나 지났을 수 있어요.</li><li>많이 꼽혔다고 더 좋은 물건이라는 뜻은 아니에요.</li><li>건강이나 약에 관한 판단에는 쓰지 마세요.</li></ul>
<h2>확인할 것 목록</h2><p>선물마다 나오는 ‘사기 전에 확인할 것’은 AI 답이 아니라 이 사이트가 종류별로 쓴 안내예요.</p>
<h2>남는 기록</h2><p>고른 조건은 주소에만 담겨요. 서버에 저장하지 않아요.</p>
<h2>물어본 질문</h2><ul>${[...new Set(all.map(x=>x.q))].map(k=>`<li><a href="${gr(k)}">${esc(ans[k].text)}</a></li>`).join("")}</ul></article>`});
page("404.html",{title:"없는 페이지예요 | 이건 빼고",desc:"찾는 페이지가 없어요.",body:`<h1>이 페이지는 빠졌어요</h1><p class="lead end"><a href="${base}">선물 고르러 가기</a></p>`});
for(const f of ["style.css","app.mjs","logic.mjs"])out(f,fs.readFileSync("src/"+f));
out("icon.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#15201a"/><path d="M8 10h16M8 22h16" stroke="#fff" stroke-width="3"/><path d="M4 16h24" stroke="#ff5a47" stroke-width="4"/></svg>`);
out("robots.txt",`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
out("sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc></url>`).join("")}</urlset>`);out(".nojekyll","");
if(fs.existsSync("og"))fs.cpSync("og","dist/og",{recursive:true});
console.log(`페이지 ${urls.length}개, 후보 ${all.length}개`);for(const [k,p] of Object.entries(people)){const l=all.filter(x=>x.to.includes(k));console.log(p.name,l.length,"→",pick(l,none,reasons).map(x=>x.name).join(" / "));}
