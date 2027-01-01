"""저장해 둔 GenRank 응답에서 질문마다 어느 AI 가 무엇을 꼽았는지만 추린다. 답변 원문은 저장소에 넣지 않는다.
사용: python3 scripts/answers.py <questions/results 응답을 모은 json>"""
import json,sys
M={"claude":"claude","google/gemini":"gemini","openai":"gpt","google-ai-overview":"google","naver-ai-mode":"navertab","naver-ai-overview":"naverbrief"}
def key(m):
    for k in ["naver-ai-mode","naver-ai-overview","google-ai-overview","claude","gemini","openai"]:
        if k in m: return {"gemini":"gemini",**M}[k]
    raise SystemExit("모르는 모델: "+m)
def trim(R):
  out={}
  for r in R:
      names={e["id"]:e["name"] for e in r["entities"]}; d={}; ok=0
      for x in r["responses"]:
          if x["status"]!="ok": continue
          ok+=1
          for e in x["entities"]: d.setdefault(names.get(e["id"],e["name"]),set()).add(key(x["model_id"]))
      out[r["question"]["slug"]]={"text":r["question"]["text"],"week":r["week_start"],"version":r["methodology_version"],"asked":ok,"named":{k:sorted(v) for k,v in d.items()}}
  return out
if __name__=="__main__": json.dump(trim(json.load(open(sys.argv[1]))),sys.stdout,ensure_ascii=False,indent=1)
