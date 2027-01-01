# 이건 빼고

**https://giana0412.github.io/igeon-ppaego/**

![휴대폰 화면 셋: 보내기, 싫은 것에 줄 긋기, 남은 것 보기](docs/phone.png)

"뭐 갖고 싶어?" 하면 "아무거나"라고 하는 분께, 싫은 것만 지워 달라고 보내는 선물 목록.

부모님께 향수를 드렸는데 향이 마음에 안 든다고 안 쓰셨습니다. 딸이 준 거라 보관은 해 두셨고, 지금은 먼지가 쌓여 있습니다. 그래서 사기 전에 싫은 것부터 묻는 목록을 만들었습니다.

명절이나 생신을 앞두고 선물을 못 정한 사람이 씁니다.

1. 받는 분을 고르면 선물 아홉 개까지 담긴 목록이 나옵니다. 바꾸거나 생각해 둔 선물을 넣을 수 있습니다. (`/for/mom/`)
2. 링크를 보내면 받는 분이 가입 없이 싫은 것을 눌러 줄을 긋고 까닭을 고릅니다. (`/pick/mom/`)
3. 답장으로 온 링크에서 남은 것과 지운 까닭을 보고 삽니다. 지운 것은 기기에 적어 두면 다음 목록에서 빠집니다. (`/left/mom/`)

목록과 지운 것은 링크 주소에 담겨 오갑니다. 서버와 데이터베이스가 없습니다.

## 데이터에서 찾은 것

부모님 선물을 물은 AI 답 144편(2026-10-25 주부터 10주) 중 부모님께 먼저 물어보라고 한 답은 7편, **싫은 것을 물어보라고 한 답은 0편**입니다. 세는 방법은 [scripts/count.md](scripts/count.md)에 있습니다.

## 데이터

출처: [GenRank.com](https://www.genrank.com/ko-kr) (API v2)

| 경로 | 쓰는 곳 |
|---|---|
| `GET /runs` | 새 주가 끝났는지 확인 |
| `GET /questions/results` | 이번 주에 AI가 꼽은 선물 |
| `GET /questions/{slug}/results?week=` | 지난 10주 답 세기 |

- 선물을 묻는 질문의 답에서 AI 여섯 곳 중 두 곳 이상이 꼽은 것만 후보로 썼습니다.
- 꼽은 AI 수는 `data/answers.json`에서 셉니다. GenRank 점수나 순위를 다시 계산하지 않습니다.
- 설명, 가격, 지우는 조건은 Claude로 답을 읽고 옮겨 적은 뒤 원문과 대조했습니다(`data/items.mjs`). 가격은 AI가 답에 적은 값이라 실제와 다를 수 있습니다.
- 현금과 상품권은 AI 답이 아니라 따로 넣은 후보입니다. 근거는 카카오페이 설문(2만 7,095명 중 89%가 현금)입니다.
- 날마다 `.github/workflows/site.yml`이 새 주를 확인하고, 있으면 꼽은 AI 수를 고쳐 다시 배포합니다. 키는 저장소 비밀값 `GENRANK_API_KEY`에만 둡니다. 가격과 설명은 2026-12-27 주 답에서 옮긴 것이라 저절로 바뀌지 않습니다.
- 답변 원문과 API 키는 저장소에 없습니다. 사이트는 미리 만든 정적 페이지라 방문자가 API를 부르지 않습니다.

## 실행

Node 20 이상. 설치할 패키지는 없습니다.

```sh
node --test test/*.test.mjs
BASE=/ node build.mjs
python3 -m http.server 4173 -d dist
```

배포할 때는 `SITE=https://주소 node build.mjs`. 공유 그림을 다시 그리려면 `python3 scripts/og.py` (Pillow, Pretendard 필요).

## 구조

| 파일 | 하는 일 |
|---|---|
| `data/items.mjs` | 후보, 받는 분, 지우는 이유 |
| `data/art.mjs` | 선물 종류마다 직접 그린 그림 (Claude로 만든 SVG 코드, 남의 사진 없음) |
| `src/logic.mjs` | 목록을 고르고 주소에 담는 규칙 (빌드와 브라우저가 함께 씀) |
| `src/send.mjs` `pick.mjs` `left.mjs` | 보내는 화면, 지우는 화면, 남은 것 화면 |
| `build.mjs` | 정적 페이지, 사이트맵 |
| `scripts/refresh.py` | 새 주 답으로 갱신 |
| `scripts/answers.py` | 저장한 API 응답에서 누가 무엇을 꼽았는지 추리기 |
