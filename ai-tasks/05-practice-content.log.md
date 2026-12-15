# 딥시크 작업 기록: ai-tasks/05-practice-content.md

- 종료 코드: 0
- 시각: 2026-12-15T17:31:21Z

```
[claude-code:unrecognized_model] {"model":"deepseek-flash[1m]","query_source":"sdk"}
**바꾼 파일**
- `practice-data.js` (새 파일) — 실전문제 전용 문제 데이터
- `questions.js` — `practiceSets(part)`가 `PRACTICE_DATA`를 쓰도록 변경, 없으면 기존 모의고사 fallback. 파트2는 모의고사 사진을 p30부터 역순으로 배치. key/group 조회 도우미(`practiceItemByKey`, `groupItemsOf`) 추가
- `app.js` — `itemByKey`가 실전문제 문항도 찾도록 수정, 결과·다시 풀기·오답 다시 풀기의 그룹 문항 조회를 `groupItemsOf`로 변경
- `index.html` — `questions.js` 앞에 `practice-data.js?v=10` 스크립트 추가
- `sw.js` — CORE 캐시 목록에 `./practice-data.js?v=10` 추가

**한 일**
- read 30개(45~65단어, 고유명사·A/B/and C 나열 포함, 모의고사 지문과 중복 없음), respond 20세트(3문항), info 15세트(세트마다 CANCELED/이동 1개 이상, 9번 확인 질문 포함), opinion 30개 작성
- 파트1 30세트, 파트2 30세트(사진 p30→p1), 파트3 20세트, 파트4 15세트, 파트5 30세트 생성. key는 `P1-01`~`P5-30`/`-Qn` 형식으로 총 195개 모두 고유하며 모의고사 key와 겹치지 않음
- 실전문제 파트1 SET 01은 모의고사 1회 1번("Greenway Market")과 다른 "Grandview Hotel" 지문
- `node --check`로 practice-data.js, questions.js, app.js, practice.js, sw.js 문법 확인 통과. 데이터 개수(30/20/15/30), 단어 수, 나열 표현, info 변경 표시도 스크립트로 검증

**못 한 일**
- Playwright가 설치되어 있지 않아 실제 브라우저에서 파트3·4 시작→결과 화면까지 직접 클릭 테스트는 못 했습니다(문항 조회 경로는 코드로 확인).
```
