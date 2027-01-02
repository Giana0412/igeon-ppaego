import test from "node:test";import assert from "node:assert";
import {items,people,reasons,words} from "../data/items.mjs";import {hasWord,cutReason,pick,parse,query,priceText,sendList,readList,gParam,xParam,cleanOwn,nextDay} from "../src/logic.mjs";
import {all as every,ans} from "../data/load.mjs";import {priceWeek,counted} from "../data/items.mjs";
const all=every.filter(x=>!x.extra),none={budget:0,cuts:[],words:[],manual:[]};
test("아이디가 겹치지 않고 모두 두 곳 이상이 꼽았다",()=>{assert.equal(new Set(all.map(x=>x.id)).size,all.length);for(const x of all)assert.ok(x.by?.length>=2,x.id);});
test("가격을 적은 AI 는 그 선물을 꼽은 AI 안에 있다",()=>{for(const x of all)if(x.week===priceWeek)for(const k of x.price?.by||[])assert.ok(x.by.includes(k),`${x.id} ${k}`);});
test("지운 조건은 절대 남지 않는다",()=>{for(const w in people){const l=all.filter(x=>x.to.includes(w));for(const r in reasons)for(const b of [0,3,10])for(const x of pick(l,{budget:b,cuts:[r],manual:[]},reasons)){assert.ok(!x.tags.includes(r));if(b&&x.price)assert.ok(x.price.lo<=b);}}});
test("처음에는 종류가 다른 셋이 나온다",()=>{for(const w in people){const p=pick(all.filter(x=>x.to.includes(w)),none,reasons);assert.equal(p.length,3);}});
test("직접 뺀 것은 다음 것으로 바뀐다",()=>{const l=all.filter(x=>x.to.includes("mom")),a=pick(l,none,reasons),b=pick(l,{...none,manual:[a[0].id]},reasons);assert.ok(!b.includes(a[0]));assert.equal(b.length,3);});
test("주소로 조건을 되살리고 이상한 값은 버린다",()=>{const s={budget:10,cuts:["alcohol"],words:["가죽","a&b"],manual:["sulwhasoo"]};assert.deepEqual(parse(query(s),all,reasons),s);assert.deepEqual(parse("?b=7&no=zz&x=<script>",all,reasons),none);});
test("가격 글자",()=>{assert.equal(priceText({lo:4.2,hi:4.2}),"4.2만 원쯤");assert.equal(priceText({lo:.3,hi:.4}),"3천 원~4천 원");assert.equal(priceText({lo:97,hi:null}),"97만 원부터");assert.equal(cutReason(all.find(x=>x.id==="gucci-wallet"),{budget:10,cuts:[],manual:[]},reasons),"97만 원부터라 예산을 넘어요");});
test("기타에 적은 말로 지운다",()=>{const f=w=>all.filter(x=>hasWord(x,w)).map(x=>x.id);
 assert.ok(f("닥스").length===4&&f("닥스").every(i=>i.startsWith("daks")));assert.ok(f("가죽").includes("gucci-wallet"));assert.deepEqual(f("차").sort(),["osulloc","twg"]);assert.deepEqual(f("견과류"),[]);assert.deepEqual(f(" "),[]);
 const l=all.filter(x=>x.to.includes("mom"));for(const x of pick(l,{...none,words:["화장품"]},reasons))assert.ok(!hasWord(x,"화장품"));
 for(const k in words)assert.ok(items.some(x=>x.kind===k),k);});
import {tips} from "../data/items.mjs";
import {freshText} from "../src/logic.mjs";
test("새 답 확인 결과를 말로 알린다",()=>{
  const f=(s,t="2027-01-03")=>freshText(s,"2026-12-27","12/27 주",t);
  assert.match(f({week:"2026-12-27",checked:"2027-01-03",ok:true}).text,/1월 3일에 확인했어요/);
  assert.match(f({week:"2026-12-27",checked:"2027-01-03",ok:false}).text,/받지 못했어요/);
  assert.ok(f({week:"2026-12-27",checked:"2027-01-03",ok:true},"2027-01-09").bad);
  assert.match(f({week:"2027-01-03",checked:"2027-01-04",ok:true}).text,/새로고침/);
  assert.equal(f({week:"2026-12-27",checked:null,ok:true}).bad,false);
});
test("현금을 1위로 적은 답은 모두 홍삼이 먼저다",()=>{for(const [n,,,h,c] of counted.cash)assert.ok(h<c,n);});
test("모든 종류에 확인할 것이 있다",()=>{for(const x of all)assert.ok(tips[x.kind]?.length>0,x.kind);});
test("조건 하나로 후보가 전부 사라지지 않는다",()=>{for(const w in people){const l=all.filter(x=>x.to.includes(w));for(const r in reasons)if(!["size","bag","toy"].includes(r))assert.ok(pick(l,{...none,cuts:[r]},reasons).length>=3,w+" "+r);}});

test("보낼 목록은 아홉까지이고 현금과 직접 적은 것이 들어간다",()=>{for(const w in people){const l=every.filter(x=>x.to.includes(w)),a=sendList(l,{...none,own:["로봇청소기"]},reasons);assert.ok(a.length>=8&&a.length<=9,w+a.length);assert.ok(a.some(x=>x.id==="~로봇청소기"));assert.ok(a.some(x=>x.extra));assert.equal(new Set(a.map(x=>x.id)).size,a.length);}});
test("지난번에 지운 것은 다음 목록에 안 나온다",()=>{const l=every.filter(x=>x.to.includes("mom")),a=sendList(l,none,reasons),past=a.slice(0,4).map(x=>x.id);for(const x of sendList(l,{...none,past},reasons))assert.ok(!past.includes(x.id));});
test("받은 주소를 그대로 되살린다",()=>{const l=every.filter(x=>x.to.includes("mom")),ids=["cash","sulwhasoo","~로봇 청소기 & <b>"],r=readList("?"+gParam(ids)+"&"+xParam({0:"p",2:"h"}),l);assert.deepEqual(r.items.map(x=>x.id),ids);assert.deepEqual(r.cut,{0:"p",2:"h"});assert.ok(r.answered);});
test("이상한 주소는 버린다",()=>{const l=every.filter(x=>x.to.includes("mom")),r=readList("?g=cash,nope,cash,~,balvenie&x=5h,0q,zz,0h",l);assert.deepEqual(r.items.map(x=>x.id),["cash"]);assert.deepEqual(r.cut,{0:"h"});assert.equal(readList("",l).items.length,0);assert.equal(readList("",l).answered,false);assert.equal(cleanOwn(" ~가,나 ".repeat(20)).length<=20,true);assert.ok(readList("?"+gParam(Array.from({length:30},(_,i)=>"~"+i)),l).items.length===9);});
test("다음 명절",()=>{assert.deepEqual(nextDay("2027-01-02"),["설","2027-02-07"]);assert.equal(nextDay("2027-02-08")[0],"어버이날");});
test("설명에 바뀔 수 있는 AI 수를 적지 않는다",()=>{for(const x of items)assert.ok(!/여섯 곳|가장 많이/.test(x.why),x.id);assert.ok(counted.ask+counted.dislike<counted.answers);});
test("어머니 답장 표는 답장 링크와 같다",async()=>{
  const {tried}=await import("../data/items.mjs"),q=new URLSearchParams(tried.url.split("?")[1]),x=Object.fromEntries(q.get("x").split(",").map(v=>[v[0],v[1]]));
  assert.equal(q.get("g").split(",").length,tried.rows.length);tried.rows.forEach((r,i)=>assert.equal(r[2],x[i]));
});
test("떠오른 것을 주소에 담고 되살린다",async()=>{
  const {wParam}=await import("../src/logic.mjs"),l=every.filter(x=>x.to.includes("mom")),r=readList("?g=cash&x="+wParam("립스틱 & <b>"),l);
  assert.equal(r.want,"립스틱 & <b>");assert.equal(readList("?g=cash&x=0h",l).want,"");assert.equal(wParam("  "),"");assert.ok(readList("?w="+"가".repeat(90),l).want.length<=20);
});
