// 정적 사이트를 dist/ 에 만든다. 외부 패키지 없음.  SITE=https://... node build.mjs
import fs from "node:fs";import path from "node:path";
import {people,reasons,ai,tips,priceWeek,counted,tried} from "./data/items.mjs";
import {all,ans} from "./data/load.mjs";
import {artId,sprite,art} from "./data/art.mjs";
import {sendList,priceText,why4,days} from "./src/logic.mjs";
const SITE=(process.env.SITE||"https://giana0412.github.io/igeon-ppaego").replace(/\/$/,""),base=(process.env.BASE??new URL(SITE+"/").pathname);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const real=all.filter(x=>!x.extra);
const weeks=new Set(real.map(x=>x.week));if(weeks.size!==1)throw Error("측정 주가 섞였어요: "+[...weeks]);
const week=[...weeks][0],[Y,M,D]=week.split("-").map(Number),weekKo=`${Y}년 ${M}월 ${D}일 주`,wk=`${M}/${D} 주`;const [PY,PM,PD]=priceWeek.split("-").map(Number),priceKo=`${PY}년 ${PM}월 ${PD}일 주`;
const gr=q=>`https://www.genrank.com/ko-kr/q/${q}`;
const out=(p,h)=>{const f=path.join("dist",p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,h);};
const urls=[];
function page(p,{title,desc,body,og="site",ld,script="",list=true}){
  const url=`${SITE}/${p}`;if(list&&!p.endsWith(".html"))urls.push(url);
  out(p.endsWith(".html")?p:p+"index.html",`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="이건 빼고"><meta property="og:locale" content="ko_KR"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og/${og}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#ffffff"><link rel="icon" href="${base}icon.svg" type="image/svg+xml"><link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><link rel="stylesheet" href="${base}style.css">${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,"\\u003c")}</script>`:""}</head><body><header><div class="wrap"><a class="logo" href="${base}"><i>이건</i> 빼고</a><nav><a href="${base}about/">어떻게 고르나요</a></nav></div></header><main class="wrap">${body}</main><footer><div class="wrap"><p>출처: <a href="https://www.genrank.com/ko-kr">GenRank.com</a> · ${weekKo} 측정</p><p>후보를 고르고 지우는 규칙은 이 사이트가 만들었어요. GenRank의 순위나 추천이 아니에요.</p></div></footer>${script}</body></html>`);
}
for(const x of all)if(!art[x.kind])throw Error("그림 없음: "+x.kind);
const pic=(x,c="art")=>`<svg class="${c}" aria-hidden="true"><use href="${base}art.svg#${artId(x.kind)}"/></svg>`;
const none={budget:0,cuts:[],words:[],manual:[]};
const json=o=>JSON.stringify(o).replace(/</g,"\\u003c");
const scripts=(data,f)=>`<script type="application/json" id="data">${json(data)}</script><script type="module" src="${base}${f}"></script>`;
const forWho=who=>all.filter(x=>x.to.includes(who)).sort((a,b)=>b.by.length-a.by.length||a.id.localeCompare(b.id));
const src=x=>x.extra?"브랜드가 아니라 따로 넣음":`<a href="${gr(x.q)}">AI ${x.asked}곳 중 ${x.by.length}곳 · ${wk}</a>`;
const row=x=>`<li data-id="${x.id}">${pic(x)}<div><a class="nm" href="${base}gift/${x.id}/">${esc(x.name)}</a><small>${src(x)}</small></div><button class="link" type="button" data-swap="${x.id}" aria-label="${esc(x.name)} 대신 다른 선물 넣기">바꾸기</button></li>`;
function sender(who,h1,lead){
  const p=people[who],list=forWho(who),has=new Set(list.flatMap(x=>x.tags));
  const btn=g=>Object.entries(reasons).filter(([k,r])=>r.g===g&&has.has(k)&&(!r.only||r.only.includes(who))).map(([k,r])=>`<button type="button" data-no="${k}" aria-pressed="false">${r.label}</button>`).join("");
  const group=(name,g)=>btn(g)?`<fieldset><legend>${name}</legend><div class="opts">${btn(g)}</div></fieldset>`:"";
  const first=sendList(list,none,reasons);
  const data={base,who,to:p.to,ask:p.ask,wk,week,title:p.title,site:SITE,reasons,days,list:list.map(({id,q,name,kind,words,tags,why,price,by,asked,extra,to})=>({art:artId(kind),id,q,name,kind,words,tags,why,price,by,asked,extra}))};
  return {list,body:`<div class="top"><div><h1>${h1}</h1><p class="lead">${esc(lead)}</p>
<nav aria-label="받는 분"><ul class="who">${Object.entries(people).map(([k,v])=>`<li><a href="${base}for/${k}/"${k===who?' aria-current="page"':""}>${v.name}</a></li>`).join("")}</ul></nav><div id="band" class="band" hidden></div></div>
<section class="sheet" aria-labelledby="ask"><p class="from">${p.to}에게 이렇게 보여요</p><h2 id="ask">${p.ask}</h2><ol class="nine" id="nine">${first.map(row).join("")}</ol><p class="hint" id="fresh" role="status"></p><p class="hint" id="msg" role="status"></p>
<div class="bar"><button class="main" type="button" id="send">${p.to}에게 보내기</button><a class="link" id="peek" href="${base}pick/${who}/?g=${first.map(x=>x.id).join(",")}">받는 화면 보기</a></div></section><div class="side">${who==="mom"?story:""}${proof}</div></div>
<section class="ask js-only"><h2>보내기 전에 바꾸고 싶다면</h2>
<fieldset><legend>예산</legend><div class="opts"><button type="button" data-b="0" aria-pressed="true">상관없음</button>${[3,5,10,20,50].map(b=>`<button type="button" data-b="${b}" aria-pressed="false">${b}만 원까지</button>`).join("")}</div></fieldset>
<form id="own"><fieldset><legend>생각해 둔 선물</legend><div><div class="opts"><label class="sr" for="ownname">목록에 넣을 선물</label><input id="ownname" maxlength="20" autocomplete="off" placeholder="예: 로봇청소기"><button type="submit">넣기</button></div><p class="hint" id="ownmsg" role="status"></p></div></fieldset></form>
<details><summary>이미 아는 것이 있으면 먼저 빼기</summary><div class="more">${group("못 쓰는 것","no")}${group("이미 있는 것","have")}${group("드리는 상황","how")}</div></details>
<p id="past" class="pastline" hidden></p><button class="plain" type="button" id="reset" hidden>처음 목록으로</button></section>
${why}`,script:scripts(data,"send.mjs")};
}
const [CF,CT]=[counted.from,counted.to].map(d=>d.split("-").map(Number)).map(([y,m,d])=>`${y}년 ${m}월 ${d}일`);
const strip=([name,w,q,h,c])=>`<li><a href="${gr(counted.q[q])}">${name} ${w}</a><svg viewBox="0 0 300 26" role="img" aria-label="홍삼은 ${h}% 자리, 현금은 ${c}% 자리"><path d="M4 14c60-2 120 2 180 0s80-1 112 0" fill="none" stroke="#b5b5b5" stroke-width="2"/><circle cx="${4+h*2.92}" cy="14" r="6.5" fill="#1b1b1b"/><circle cx="${4+c*2.92}" cy="14" r="6.5" fill="#fff" stroke="#d0281a" stroke-width="3.4"/></svg></li>`;
const ais=tried.rows.filter(r=>r[1]),gone=ais.filter(r=>r[2]),top=ais.filter(r=>r[1]===6);
if(!top.every(r=>r[2])||tried.rows.some(r=>!r[1]&&r[2]))throw Error("어머니 답장 글과 자료가 달라요");
const story=`<section class="proof story"><h2>어머니께 보내 봤어요</h2><p class="fact">AI가 꼽은 선물 ${ais.length}개 중 ${gone.length}개를 지우셨어요. <b>AI 6곳이 모두 꼽은 ${top.map(r=>r[0]).join(", ")}도요.</b> 따로 넣은 현금과 상품권은 남았어요.</p>
<ul class="reply">${tried.rows.map(([n,a,r])=>`<li${r?' class="x"':""}>${r?`<s>${n}</s>`:`<b>${n}</b>`}<span>${r?why4[r][1]:"남음"}</span></li>`).join("")}</ul>
<blockquote>“${esc(tried.said)}”</blockquote><p>싫은 것을 지우다가 필요한 것이 떠오르셨대요. 그래서 받는 화면에 그걸 적는 칸을 만들었어요.</p>
<p class="hint">${tried.day}에 온 답장이에요. <a href="${base}${esc(tried.url)}">받은 답장 그대로 보기</a></p></section>`;
const proof=`<section class="proof"><h2>AI도 알고 있었어요</h2><p class="fact">“부모님이 제일 받고 싶은 건 현금”이라고 쓴 답이 ${counted.cash.length}편 있어요. <b>${counted.cash.length}편 모두 홍삼을 먼저 적고, 현금은 뒤에 적었어요.</b></p>
<p class="key"><span><i class="dot"></i>홍삼이 처음 나온 곳</span><span><i class="dot c"></i>현금이 처음 나온 곳</span></p><ul class="strips">${counted.cash.map(strip).join("")}</ul><p class="ends"><span>답의 처음</span><span>끝</span></p>
<p>싫은 것을 물어보라고 한 답은 ${counted.answers}편 중 ${counted.dislike===0?"한 편도 없었어요":counted.dislike+"편이었어요"}. 그래서 직접 물어봐요.</p>
<p class="hint">${CF} 주부터 ${CT} 주까지 <a href="${gr(counted.q[0])}">부모님 선물</a>과 <a href="${gr(counted.q[1])}">부모님 건강 선물</a> 질문에 나온 답 ${counted.answers}편을 Claude로 읽어 가며 셌어요. 위 ${counted.cash.length}편 중 ${counted.cash.filter(x=>x[2]===0).length}편은 브랜드를 물은 질문의 답이라 브랜드부터 적었을 수 있어요.</p></section>`;
const why=`<section class="note"><h2>후보는 어디서</h2><div><p>GenRank가 매주 AI 여섯 곳에 물은 선물 질문에서 두 곳 이상이 꼽은 것만 가져왔어요. GenRank는 브랜드를 세기 때문에 현금과 상품권은 그 안에 없어요. 그래서 따로 넣었어요. <a href="https://www.wikitree.co.kr/articles/1135532">카카오페이 설문</a>에서 이용자 2만 7,095명 중 89%가 어버이날 선물로 현금을 골랐어요.</p></div></section>`;
function receiver(who){
  const p=people[who],list=forWho(who),first=sendList(list,none,reasons);
  const rw=x=>`<li><button class="tap" type="button" aria-pressed="false">${pic(x)}<span>${esc(x.name)}</span></button></li>`;
  page(`pick/${who}/`,{title:`${p.ask} | 이건 빼고`,desc:"마음에 안 드는 선물을 누르면 줄이 그어져요. 가입은 없어요.",og:"ask-"+who,list:false,
  body:`<div class="pickpage"><h1>${p.ask}</h1><p class="lead">누르면 줄이 그어져요. 다시 누르면 돌아와요.</p><ol id="rows">${first.map(rw).join("")}</ol><noscript><p>줄을 그으려면 자바스크립트를 켜야 해요.</p></noscript><div class="want"><label for="want">보다가 떠오른, 필요한 것이 있나요?</label><input id="want" maxlength="20" autocomplete="off" placeholder="예: 립스틱"></div><p class="hint end2">지운 것과 적은 것은 아래 단추로 보낼 때만 전해져요. 이 사이트에는 저장되지 않아요.</p><div class="bar"><p id="cnt" role="status">아직 안 지웠어요</p><button class="main" type="button" id="back">이대로 답장하기</button></div></div>`,
  script:scripts({base,who,tone:p.tone,why4,first:first.map(x=>x.id),list:list.map(({id,name,kind})=>({id,name,art:artId(kind)}))},"pick.mjs")});
}
function result(who){
  const p=people[who],list=forWho(who);
  page(`left/${who}/`,{title:`${p.title}, 이건 빼고 남은 것 | 이건 빼고`,desc:"지운 선물과 남은 선물을 보고 바로 고르세요.",og:"ask-"+who,list:false,
  body:`<div id="none"><h1>아직 온 답장이 없어요</h1><p class="lead">받는 분이 지우고 답장하면 그 링크에서 남은 선물이 보여요.</p><p class="end"><a href="${base}for/${who}/">${p.title} 목록 보내러 가기</a></p></div>
<div id="has" hidden><h1 id="sum"></h1><p class="lead" id="sub"></p><p class="wanted" id="wanted" hidden></p><div class="cols"><section class="keep"><h2>이 중에 고르세요</h2><ol id="keep"></ol></section><section class="all"><h2>지우신 것</h2><ul class="list" id="cut"></ul>
<div class="next"><h2>다음에도 쓰기</h2><p>지우신 것을 이 기기에 적어 두면 다음 목록에서 저절로 빠져요.</p><p><button class="plain" type="button" id="keepcut">지운 것 기억하기</button></p><p class="hint" id="memo" role="status"></p>
<form id="cal"><label for="day">다음 선물 날</label><div class="opts"><input type="date" id="day"><button type="submit">일주일 전 알림 받기</button></div><p class="hint" id="calmsg" role="status"></p></form></div></section></div></div>`,
  script:scripts({base,who,to:p.to,title:p.title,site:SITE,why4,days,ai,wk,priceKo:`${PM}/${PD} 주`,tips:Object.fromEntries([...new Set(list.map(x=>x.kind))].map(k=>[k,tips[k]])),list:list.map(({id,q,name,kind,why,price,by,asked,extra})=>({art:artId(kind),id,q,name,kind,why,price,by,asked,extra}))},"left.mjs")});
}
fs.rmSync("dist",{recursive:true,force:true});
{const t=sender("mom","“아무거나” 대신<br><span class=\"strike\">싫은 것</span>을 물어보세요","부모님께 드린 향수에 먼지가 쌓였어요. 향이 마음에 안 드신대요. 그래서 사기 전에 묻기로 했어요. 선물 아홉 개를 링크로 보내면 받는 분이 싫은 것에 줄을 그어요.");
 page("",{title:"이건 빼고 | 싫은 것만 지워 달라고 보내는 선물 목록",desc:"선물 아홉 개를 링크로 보내면 받는 분이 싫은 것에 줄을 긋고 돌려보내요. 남은 것 중에 사면 돼요. 가입은 없어요.",body:t.body,script:t.script,ld:{"@context":"https://schema.org","@type":"WebSite",name:"이건 빼고",url:SITE+"/",inLanguage:"ko"}});}
for(const [k,p] of Object.entries(people)){
 const t=sender(k,`${p.title},<br><span class="strike">싫은 것</span>부터 물어보기`,p.lead);
 page(`for/${k}/`,{title:`${p.title}, 싫은 것부터 물어보기 | 이건 빼고`,desc:`${p.title} 후보 ${t.list.length}개 중 아홉 개까지 골라 보내고, 받는 분이 싫은 것을 지우게 하세요. ${t.list.filter(x=>!x.extra).slice(0,3).map(x=>x.name).join(", ")} 등.`,og:k,body:t.body,script:t.script,
 ld:{"@context":"https://schema.org","@type":"ItemList",name:`${p.title} 후보`,itemListElement:t.list.map((x,n)=>({"@type":"ListItem",position:n+1,name:x.name,url:`${SITE}/gift/${x.id}/`}))}});
 receiver(k);result(k);}
for(const x of all.filter(x=>x.extra)) page(`gift/${x.id}/`,{title:`${x.name} 선물, 이럴 땐 빼세요 | 이건 빼고`,desc:`${x.name}: ${x.why}`,og:x.to[0],body:`<article class="gift"><p class="crumb">${x.to.map(t=>`<a href="${base}for/${t}/">${people[t].title}</a>`).join(" · ")}</p>${pic(x,"art big-art")}<h1>${x.name}</h1><p class="big">${x.why}</p><h2>왜 넣었나</h2><p>GenRank는 브랜드를 세기 때문에 그 안에 없어요. 그래서 따로 넣었어요. <a href="https://www.wikitree.co.kr/articles/1135532">2026년 어버이날 카카오페이 설문 기사</a>에서 현금이 89%, 물건이 5%였어요. 송금 앱 이용자에게 물은 것이라 현금 쪽으로 기울었을 수 있어요.</p><h2>드리기 전에 확인할 것</h2><ul>${tips[x.kind].map(t=>`<li>${t}</li>`).join("")}</ul><p class="end"><a href="${base}for/${x.to[0]}/">다른 후보와 함께 보내기</a></p></article>`});
for(const x of real){
 const skip=x.tags.map(t=>reasons[t]),no=skip.filter(r=>r.g==="no").map(r=>r.label),how=skip.filter(r=>r.g==="how").map(r=>r.label),have=skip.filter(r=>r.g==="have").map(r=>`${r.label}, 이미 있을 때`);
 const alt=real.filter(y=>y.id!==x.id&&y.kind!==x.kind&&y.to.includes(x.to[0])&&!y.tags.some(t=>x.tags.includes(t))).sort((a,b)=>a.tags.includes("luxury")-b.tags.includes("luxury")||b.by.length-a.by.length).filter((y,n)=>n===0||y.by.length>4).slice(0,4);
 page(`gift/${x.id}/`,{title:`${x.name} 선물, 이럴 땐 빼세요 | 이건 빼고`,desc:`${x.name}: AI ${x.asked}곳 중 ${x.by.length}곳이 꼽았어요. ${priceText(x.price)}. 빼야 할 때와 대신 드릴 선물.`,og:x.to[0],
 body:`<article class="gift"><p class="crumb">${x.to.map(t=>`<a href="${base}for/${t}/">${people[t].title}</a>`).join(" · ")}</p>${pic(x,"art big-art")}<h1>${esc(x.name)}</h1><p class="big">${esc(x.why)}</p>
<h2>이럴 땐 빼세요</h2>${skip.length?`<ul>${[...have,...no,...how].map(r=>`<li>${r}</li>`).join("")}</ul>`:`<p>크게 걸리는 조건은 찾지 못했어요. 이미 있는지만 확인하세요.</p>`}
${alt.length?`<h2>뺐다면 대신</h2><ul>${alt.map(y=>`<li><a href="${base}gift/${y.id}/">${esc(y.name)}</a> (${priceText(y.price)})</li>`).join("")}</ul>`:""}
<h2>사기 전에 확인할 것</h2><ul>${tips[x.kind].map(t=>`<li>${t}</li>`).join("")}</ul>
<h2>AI가 뭐라고 했나</h2><table><tr><th scope="row">물어본 말</th><td>${esc(x.question)}</td></tr><tr><th scope="row">꼽은 곳 (${x.asked}곳 중 ${x.by.length}곳)</th><td>${Object.keys(ai).filter(k=>x.by.includes(k)).map(k=>ai[k]).join(", ")}</td></tr><tr><th scope="row">답에 나온 가격 (${priceKo})</th><td>${x.price?`${priceText(x.price)}<br>${esc(x.price.of)}, ${x.price.by.map(k=>ai[k]).join("·")} 답`:"없어요"}</td></tr><tr><th scope="row">측정한 주</th><td>${weekKo}</td></tr></table>
<p><a href="${gr(x.q)}">GenRank에서 이 질문의 답 보기</a></p><p class="end"><a href="https://search.naver.com/search.naver?query=${encodeURIComponent(x.name)}" rel="noopener nofollow">네이버에서 찾기</a></p></article>`});}
page("about/",{title:"어떻게 고르나요 | 이건 빼고",desc:"이건 빼고가 선물 후보를 모으고 지우는 방법, 가격의 출처와 한계.",body:`<article class="gift end"><h1>어떻게 고르나요</h1>
<h2>왜 만들었나</h2><p>부모님께 향수를 선물한 적이 있어요. 향이 마음에 안 든다고 안 쓰시는데, 딸이 준 거라고 보관은 해 두셨어요. 지금은 먼지가 쌓여 있어요. 그래서 사기 전에 싫은 것부터 묻는 목록을 만들었어요.</p><p>다 만들고 어머니께 보내 봤어요. 아홉 개 중 여섯 개를 지우셨고, 현금과 상품권, 목도리가 남았어요. 그런데 목록을 보다가 립스틱이 필요하다는 걸 깨달으셨대요. 그래서 필요한 것을 적는 칸도 만들었어요. <a href="${base}${esc(tried.url)}">받은 답장 보기</a></p>
<h2>오가는 순서</h2><ol><li>받는 분을 고르면 선물 아홉 개까지 골라 둔 목록이 나와요. 마음에 안 들면 바꾸고, 생각해 둔 선물을 넣어도 돼요.</li><li>링크를 보내면 받는 분이 싫은 것을 눌러 줄을 그어요.</li><li>답장으로 온 링크를 열면 남은 것과 지운 까닭이 보여요.</li></ol>
<h2>후보 모으기</h2><p>GenRank가 ${weekKo}에 기록한 선물 질문 ${new Set(real.map(x=>x.q)).size}개의 답에서 AI 여섯 곳 중 두 곳 이상이 꼽은 선물 ${real.length}개를 가져왔어요. 현금과 상품권은 브랜드가 아니라 GenRank 집계에 없어서 따로 넣었어요.</p>
<h2>아홉 개 고르기</h2><p>꼽은 AI가 많은 순서로, 종류가 겹치지 않게 골라요. 명품은 부담이 커서 뒤로 미뤄요. 예산을 고르면 가격을 아는 것을 먼저 보여 줘요. GenRank 점수나 순위와는 달라요.</p>
<h2>믿지 말아야 할 것</h2><ul><li>가격은 ${priceKo}에 AI가 답에 적은 값이라 틀리거나 지났을 수 있어요.</li><li>많이 꼽혔다고 더 좋은 물건이라는 뜻은 아니에요.</li><li>건강이나 약에 관한 판단에는 쓰지 마세요.</li></ul>
<h2>확인할 것 목록</h2><p>선물마다 나오는 ‘확인할 것’은 AI 답에서 온 말이 아니에요. 종류별로 따로 적었어요.</p>
<h2>그림</h2><p>종류만 알아보게 그린 그림이라 실제 상품과 모양이 달라요. Claude로 만들었어요.</p>
<h2>남는 기록</h2><p>목록과 지운 것, 적은 것은 링크 주소에 담겨 오가요. 링크를 가진 사람은 누구나 볼 수 있어요. 서버에는 저장하지 않고, ‘지운 것 기억하기’를 누르면 그 기기에만 남아요.</p>
<h2>물어본 질문</h2><ul>${[...new Set(real.map(x=>x.q))].map(k=>`<li><a href="${gr(k)}">${esc(ans[k].text)}</a></li>`).join("")}</ul></article>`});
page("404.html",{title:"없는 페이지예요 | 이건 빼고",desc:"찾는 페이지가 없어요.",body:`<h1>이 페이지는 빠졌어요</h1><p class="lead end"><a href="${base}">선물 고르러 가기</a></p>`});
for(const f of ["style.css","send.mjs","pick.mjs","left.mjs","util.mjs","logic.mjs"])out(f,fs.readFileSync("src/"+f));
out("art.svg",sprite());
// 날마다 도는 작업이 data/status.json 을 남기면 화면에 알린다. 없으면 이번 빌드의 주만 적는다.
{let s={};try{s=JSON.parse(fs.readFileSync("data/status.json","utf8"));}catch{}out("status.json",JSON.stringify({week,checked:s.checked||null,ok:s.ok!==false}));}
out("icon.svg",`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#1b1b1b"/><path d="M8 10h16M8 22h16" stroke="#fff" stroke-width="3"/><path d="M4 16h24" stroke="#ff5a47" stroke-width="4"/></svg>`);
out("robots.txt",`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
out("sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u=>`<url><loc>${u}</loc></url>`).join("")}</urlset>`);out(".nojekyll","");
if(fs.existsSync("og"))fs.cpSync("og","dist/og",{recursive:true});
console.log(`페이지 ${urls.length}개, 후보 ${all.length}개`);for(const [k,p] of Object.entries(people))console.log(p.name,"→",sendList(forWho(k),none,reasons).map(x=>x.name).join(" / "));
