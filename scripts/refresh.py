"""새 주가 끝났으면 선물 질문의 답을 다시 받아 data/answers.json 을 고친다. 답변 원문은 저장하지 않는다.
사용: GENRANK_API_KEY=... python3 scripts/refresh.py"""
import datetime,json,os,sys,urllib.request,urllib.error,pathlib
from answers import trim
F=pathlib.Path(__file__).parent.parent/"data/answers.json"
S=F.with_name("status.json")
def note(ok,why=""):
    """화면에 알릴 확인 결과를 남긴다(저장소에는 안 올림). 실패하면 멈춘다."""
    day=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
    S.write_text(json.dumps({"checked":day,"ok":ok})+"\n")
    if not ok: sys.exit(why)
def get(path):
    r=urllib.request.Request("https://www.genrank.com/api/v2"+path,headers={"Authorization":"Bearer "+os.environ["GENRANK_API_KEY"],"User-Agent":"igeon-ppaego/1"})
    try:
        with urllib.request.urlopen(r,timeout=60) as x: return json.load(x)
    except urllib.error.HTTPError as e: note(False,f"HTTP {e.code} {path.split('?')[0]}")
    except (OSError,ValueError) as e: note(False,f"응답 없음 {path.split('?')[0]}: {type(e).__name__}")
if not os.environ.get("GENRANK_API_KEY"): note(False,"GENRANK_API_KEY 가 없어요")
old=json.loads(F.read_text()); have=max(v["week"] for v in old.values())
runs=[r for r in get("/runs?language=ko")["runs"] if r["scope"]=="national" and r["questions_total"]>1000]
new=max((r["week_start"] for r in runs if r["status"]=="completed"),default=have)
if new<=have and "--force" not in sys.argv: note(True); print("새 주 없음:",have); sys.exit()
d=get("/questions/results?language=ko&slugs="+",".join(old))
got=trim(d.get("results") or d.get("questions"))
if set(got)!=set(old) or {v["week"] for v in got.values()}!={new} or any(v["asked"]<4 for v in got.values()):
    note(False,"받은 답이 모자라서 고치지 않음: "+", ".join(sorted(set(old)-set(got)))[:200])
# 이 사이트가 후보로 쓰는 이름만 남긴다. 이번 주에 안 나온 이름은 빈 칸으로 둬서 다음에 다시 셀 수 있게 한다.
for k,v in got.items(): v["named"]={n:v["named"].get(n,[]) for n in old[k]["named"]}
F.write_text(json.dumps(got,ensure_ascii=False,indent=1)+"\n"); note(True); print("갱신:",have,"→",new)
