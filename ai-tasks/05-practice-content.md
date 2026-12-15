# 05 — 실전문제 전용 새 문제 (모의고사와 겹치지 않게)

승민: "문제도 다 똑같은 것 같다" → 지금 실전문제(practiceSets)는 모의고사 15회(questions.js RAW_TESTS)의 문항을 그대로 다시 쓴다. 실전문제만의 새 문제를 만든다.
AGENTS.md 규칙을 지킨다(바닐라 JS, 다른 앱·책 문장 베끼지 않기 — 모두 새로 쓰기, .github·AGENTS.md 수정 금지, node --check).

## 만들 파일: practice-data.js (새 파일)
`const PRACTICE_DATA = { read: [...], respond: [...], info: [...], opinion: [...] };` 모두 영어, 실제 토익스피킹 수준·형식.
- read: 30개. 안내방송·광고·뉴스·라디오·자동응답·소개 등 다양하게. 한 개 45~65단어, 고유명사 2~3개, 나열(A, B, and C) 1번 이상 포함. 모의고사 지문과 주제·문장이 겹치지 않게(questions.js의 read를 먼저 읽고 피할 것).
- respond: 20세트. { scenario: "Imagine that ... telephone interview about ...", qs: [Q5, Q6, Q7] } — Q5·Q6는 15초 답(빈도·장소·시간·누구와 등), Q7은 30초 답(선택·의견·장단점). 주제 다양(운동·쇼핑·음악·교통·도서관·이사·휴가·스마트폰 앱·요리·동네 공원 등), 모의고사 주제와 겹치지 않게.
- info: 15세트. questions.js RAW_TESTS의 info와 똑같은 모양 { title, notes:[...], head:[...], rows:[[...]], intro: "전화 건 사람의 첫 말(1~2문장)", qs:[Q8, Q9, Q10] } — 일정표·면접 일정·학회·여행 일정·수업 시간표 등. Q9는 표의 틀린 정보를 확인하는 질문(답이 "Actually, ..."로 시작하게), Q10은 두 개 이상 항목을 묶어 말하게. rows 안에 취소(CANCELED)나 변경(moved to ...) 1개 이상.
- opinion: 30개. Do you agree or disagree / Which do you prefer / What are the advantages of ... 형식 섞기. 직장·교육·기술·생활 주제.

## questions.js 수정
- practiceSets(part)가 PRACTICE_DATA를 쓰게 바꾼다(PRACTICE_DATA가 없으면 지금처럼 TESTS 사용).
  - 문항 객체는 buildTest와 같은 필드: { n, type, prep, ans, text | img | scenario+question+group | info+question+repeat+group | question, part, testId: 'P', key }
  - key는 겹치지 않게: 'P1-07'(read 7번), 'P3-04-Q6', 'P4-11-Q9', 'P5-21' 식. group은 'P3-04', 'P4-11'.
  - 파트 1: read마다 한 세트(문항 1개, n=1). 파트 3: respond 한 세트 = 문항 3개(n=5,6,7, ans 15·15·30, prep 3). 파트 4: info 한 세트 = 문항 3개(n=8,9,10, ans 15·15·30, prep 3, readTime 45, 10번 repeat true). 파트 5: opinion마다 한 세트(n=11, prep 45, ans 60).
  - 파트 2(사진)는 새 사진이 없으니 지금처럼 모의고사 사진을 쓰되, 세트 순서를 p30부터 거꾸로 해서 SET 01이 모의고사 1회 사진과 다르게.
  - 세트 label은 지금 표시 방식과 맞게(예: '실전문제 · 파트1 SET 07' 처럼 실전문제 화면에서 쓰는 이름 규칙을 practice.js에서 확인해 맞춘다).
- index.html: practice-data.js를 questions.js 바로 앞에 <script src="practice-data.js?v=10"></script>로 넣는다.
- sw.js CORE 목록에 './practice-data.js?v=10' 추가.

## 확인 기준
- node --check practice-data.js questions.js 통과. PRACTICE_DATA.read.length===30, respond 20, info 15, opinion 30.
- 실전문제 탭 파트 1 SET 01 첫 문장이 모의고사 1회 1번("Attention, shoppers. Thank you for visiting Greenway Market")과 다름.
- 실전문제 파트 3·4 세트를 시작하면 시험 화면으로 넘어가고 결과까지 감(문항 key가 겹치지 않음).
