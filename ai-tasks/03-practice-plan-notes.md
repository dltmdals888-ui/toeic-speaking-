# 일감 03 — 실전문제 탭 · 나만의 커리큘럼 · 마이노트 확장 (practice.js 만 만든다)

app.js · index.html · templates.js · templates-data.js 는 건드리지 않는다(다른 일꾼이 동시에 고치는 중). practice.js 는 이미 index.html에 들어 있다(app.js, templates.js 다음에 읽힘).
app.js 전역을 그대로 쓴다: h, mount, topbar, toast, go, store, speak, sleep, history(), itemByKey, runItems, maxOf, scaledScore, levelOf, LEVELS, LEVEL_ORDER, PART_INFO, TESTS, practiceSets(part), startRun(mode, title, items), registerRoute(name, fn), S(설정), dday(), fmtDate, viewNotes(기존 마이노트 화면 함수).
다른 일꾼이 만드는 함수는 있을 때만 쓴다: typeof templateProgress === 'function', typeof allTemplateSets === 'function', typeof getTemplateBookmarks === 'function', typeof startTemplate === 'function'.
mount()를 쓰면 하단 탭은 app.js가 붙인다.

## 1. 실전문제 탭 — registerRoute('practice', (b) => ...)
- 제목 "실전문제". 파트 칩 가로 스크롤 "Part 1. 지문읽기" … "Part 5. 의견 말하기"(고른 건 store 'pr_part', 주소 #practice/<part> 도 받기).
- 세트 목록: practiceSets(part)를 쓰고 번호를 "SET 01"부터 붙인다. 카드 제목: 파트1 = 지문 첫 6단어…, 파트2 = "사진 묘사 n", 파트3 = 설문 주제(시나리오의 'about ___' 부분), 파트4 = 표 제목, 파트5 = 질문 앞 8단어….
- 카드 버튼: 기록이 없으면 [▶ 시작하기], 있으면 [🔁 다시풀기] [🔍 성적확인]. 기록 찾기 = history()에서 mode === 'practice' 이고 keys가 그 세트 문항 key와 같은 결과 중 가장 최근. 성적확인 → go('#result/' + 그 id). 카드에 최근 평균 점수 배지(문항 score 평균 "2.3/3.0").
- 시작: startRun('practice', 'Part ' + part + ' SET ' + 번호, items).

## 2. 나만의 커리큘럼 — registerRoute('plan', (b) => ...)
### 만들기 마법사(store 'curriculum' 이 없거나 #plan/new)
- ① 목표: 110~200점 10점 단위 선택(옆에 levelOf 등급 표시) ② 기간: 시험일 입력 또는 1주·2주·3주·4주 버튼 ③ 하루 공부 시간 15·30·45·60분.
- [나만의 커리큘럼 만들기] → 1.5초 로딩 화면(돌아가는 원 + "커리큘럼 기간은 마이노트에서 언제든지 바꿀 수 있어요") → 결과.
### 계획 만들기 규칙
- 기간 N일을 3단계로 나눈다: 기초 다지기 ≈ 30%, 실력 향상 ≈ 40%, 실전 집중 ≈ 30% (예: 14일 → Day 1–4 / 5–10 / 11–14).
- 하루 분량 = 공부 시간에 맞춰 항목을 채운다: 모의고사 ≈ 20분, 미니테스트 ≈ 6분, 실전문제 세트 ≈ 4분, 템플릿 세트(한 모드) ≈ 6분.
- 기초: 템플릿 리스닝·쉐도잉(목표에 맞는 등급) + 파트 1·2 실전문제. 실력: 약한 파트 실전문제(기록의 파트별 평균이 낮은 순, 기록 없으면 3→4→5) + 템플릿 테스트 + 미니테스트. 실전: 모의고사(안 푼 회차부터) + 약한 파트 실전문제.
- 저장: store.set('curriculum', {target, start:'YYYY-MM-DD', end, minutes, days:[{date, phase:1|2|3, items:[{type:'mock'|'mini'|'practice'|'template', ref, mode, label, minutes}]}]}).
  ref: mock = TESTS 인덱스, practice = {part, idx}, template = 세트 id(allTemplateSets가 없으면 템플릿 항목 대신 실전문제로).
### 메인 화면
- 제목 "내 학습 계획에 맞춘 n주 커리큘럼". 3단계 진행선(동그라미 1·2·3 + 선, 지금 단계 진하게) 아래 "기초 다지기 / Day 1–4" 등.
- 요약 표: 목표 점수 · 학습 기간(12/16 ~ 12/29) · 모의고사 n회 · 실전문제 n세트 · 템플릿 n세트. 오른쪽 위 [전체 보기](모든 날 목록, 완료 표시).
- "오늘의 학습 · 약 n분": 오늘 항목 카드(배지 "Part 2" + "SET 10" 같은 라벨), 항목마다 [시작] 과 완료 ✓. 완료는 자동 판정: mock/mini/practice = 오늘 날짜에 그 문항들 기록이 있으면, template = templateProgress()[id][mode]. 손으로 체크도 가능(store 'plan_manual').
- 큰 버튼 [Day n 학습 시작하기] = 오늘 첫 미완료 항목 시작(mock → startRun('mock', TESTS[i].title, TESTS[i].items), mini → 미니테스트, practice → startRun('practice', …), template → startTemplate(id, mode)). 다 했으면 "오늘 학습 완료! 🎉".
- [계획 다시 만들기] → #plan/new.

## 3. 마이노트 — registerRoute('notes', () => ...)
- 먼저 기존 viewNotes()를 불러 화면을 그린 뒤(기존 AI 1:1 리포트·항목별 평균·다시 풀 문항·표현 노트 유지), 그 위·아래에 카드를 덧붙인다(mount를 다시 부르지 말고 #app 안에 삽입, 하단 탭은 유지).
- 위에 "내 실력 추이" 카드: 모의고사·미니테스트 total 기록을 날짜순 꺾은선 SVG(0~200, 점마다 등급 글자), 응시 횟수, 최고 등급.
- "📅 학습 기간 바꾸기" 버튼 → #plan/new. 커리큘럼이 있으면 기간·진행률(완료 항목/전체) 표시.
- "🔖 북마크한 템플릿 문장": getTemplateBookmarks()가 있으면 목록(🔊, 세트로 가기).

## 확인 기준(클로드가 시험할 글자)
실전문제: "실전문제", "SET 01", "시작하기", "다시풀기", "성적확인"
커리큘럼: "나만의 커리큘럼 만들기", "기초 다지기", "실력 향상", "실전 집중", "오늘의 학습", "학습 시작하기", "전체 보기"
마이노트: "내 실력 추이", "학습 기간 바꾸기"
