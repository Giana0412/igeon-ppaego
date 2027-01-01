// 후보와 이번 주 답을 합친다. 꼽은 AI 가 두 곳보다 적어진 후보는 저절로 빠진다.
import fs from "node:fs";import {items,extras,words,reasons} from "./items.mjs";
export const ans=JSON.parse(fs.readFileSync(new URL("./answers.json",import.meta.url)));
export const all=[...extras.map(x=>({...x,words:"",by:[],asked:0})),...items.flatMap(x=>{
  for(const t of x.tags)if(!reasons[t])throw Error("모르는 이유 "+t);
  const a=ans[x.q],by=a?.named[x.entity]||[];
  return by.length<2?[]:[{...x,words:words[x.kind]||"",by,asked:a.asked,question:a.text,week:a.week}];})];
