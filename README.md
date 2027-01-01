# 이건 빼고

못 드릴 선물부터 지우고 셋만 남기는 선물 고르기.

선물 추천은 많지만 받는 분이 이미 갖고 있거나 못 쓰는 것이 섞여 있습니다. 이 사이트는 추천을 더하지 않고 뺍니다. 술을 안 드시는지, 단것을 줄이는지, 홍삼이 이미 있는지 고르면 후보에 줄이 그어지고 이유가 나옵니다.

## 데이터

출처: [GenRank.com](https://www.genrank.com/ko-kr) (API v2, `GET /questions/results`, 2026-12-27 주)

- 선물을 묻는 질문의 답에서 AI 여섯 곳 중 두 곳 이상이 꼽은 것만 후보로 썼습니다.
- 꼽은 AI 수는 `data/answers.json`에서 셉니다. GenRank 점수나 순위를 다시 계산하지 않습니다.
- 설명, 가격, 지우는 조건은 답을 읽고 사람이 확인하며 `data/items.mjs`에 적었습니다. 가격은 AI가 답에 적은 값이라 실제와 다를 수 있습니다.
- 답변 원문과 API 키는 저장소에 없습니다. 사이트는 미리 만든 정적 페이지라 방문자가 API를 부르지 않습니다.

## 실행

Node 20 이상. 설치할 패키지는 없습니다.

```sh
node --test test/
BASE=/ node build.mjs
python3 -m http.server 4173 -d dist
```

배포할 때는 `SITE=https://주소 node build.mjs`. 공유 그림을 다시 그리려면 `python3 scripts/og.py` (Pillow, Pretendard 필요).

## 구조

| 파일 | 하는 일 |
|---|---|
| `data/items.mjs` | 후보, 받는 분, 지우는 이유 |
| `src/logic.mjs` | 지우고 셋을 남기는 규칙 (빌드와 브라우저가 함께 씀) |
| `src/app.mjs` | 버튼, 주소에 조건 담기, 복사 |
| `build.mjs` | 정적 페이지 79개, 사이트맵 |
| `scripts/answers.py` | 저장한 API 응답에서 누가 무엇을 꼽았는지 추리기 |
