# 일감 02 — 템플릿 탭 (templates-data.js, templates.js 만 만든다)

app.js · index.html · practice.js 는 건드리지 않는다(다른 일꾼이 동시에 고치는 중). 두 파일은 이미 index.html에 들어 있다(app.js 다음에 읽힘).
app.js에 있는 전역 함수를 그대로 쓴다: h, mount, topbar, toast, go, store, speak, stopSpeak, sleep, snd, rec, toWav16k, blobToB64, gemini, shadowCheck(text, blob) → {pronunciation, intonation, fluency, words, feedback_ko}, addMyLine(text, from), registerRoute(name, fn), S(설정, S.target = 목표 등급).
화면은 registerRoute('templates', (b, c) => ...) 로 #templates 를 덮어쓴다. 하위 화면 주소: #templates/listen/<id>, #templates/shadow/<id>, #templates/test/<id>, #templates/all/<level>-<part>.
mount()를 쓰면 하단 탭은 app.js가 알아서 붙인다(다른 일꾼이 만드는 중 — 없어도 깨지지 않게).

## 1. 데이터 — templates-data.js
const TEMPLATE_SETS = [ ... ] 에 세트를 새로 직접 쓴다(다른 앱·책 문장 베끼기 금지). 등급 IM / IH / AL × 파트 1~5 × 등급·파트마다 6세트 = 90세트.
세트 형식:
{ id: 'IM-P2-01', level: 'IM', part: 2, no: 1, title_ko: '야외 시장에서 꽃을 고르는 사람들',
  img: 'img/p2.jpg',            // 파트 2만
  question: '...',              // 파트 3·4·5: 질문(파트3은 설문 상황 + 질문, 파트4는 표 상황 한 줄)
  lines: [ { en: '...', ko: '...', role: 'A' } ],   // 파트3·4는 질문 줄 role:'Q'
  vocab: [ { en: 'fragile', ko: '깨지기 쉬운' } ] }  // 4~8개
- 파트 1(지문 읽기): 45~60단어 안내방송·광고·뉴스 지문 1개를 문장 단위 4~6줄로. vocab = 발음 어려운 단어 5~6개.
- 파트 2(사진 묘사): 아래 사진 설명에 맞는 묘사 7~9줄(장소 → 가장 눈에 띄는 사람 → 왼쪽·가운데·오른쪽 → 뒤쪽 → 느낌). 등급마다 서로 다른 사진 6장.
- 파트 3(질문 답하기): 설문 주제 1개, Q5·Q6·Q7 질문(role 'Q')과 각 답(role 'A', 15초·15초·30초 분량).
- 파트 4(정보 보고 답하기): 표 상황 한 줄(question)과 질문 3개(Q)·답(A) — 시간·장소 읽기, 틀린 정보 바로잡기("Actually, ..."), 두 항목 묶어 설명.
- 파트 5(의견 말하기): question에 의견 질문, 답 7~10줄(입장 → 이유1+예시 → 이유2 → 결론).
- 등급 차이: IM = 짧고 쉬운 문장, IH = 접속사로 이은 문장·자연스러운 연결어, AL = 더 풍부한 어휘와 구체적인 예시.
- 한글 번역은 자연스럽게. 주제는 겹치지 않게 다양하게(일·여가·쇼핑·교통·건강·교육·기술·환경·음식·여행).
사진 설명(img 경로: 설명):
p1 동료 넷이 노트북 둘러보며 웃음(사무실) / p2 야외 시장 꽃가게, 손님들 / p3 공유 테이블에서 노트북 작업하는 사람들 / p4 노점에서 음식 조리하는 여성 / p5 카페 창가 테이블에서 대화하는 노년 셋 / p6 기찻길 옆 시장, 장보는 사람들 / p7 사무실 회의 공간, 책상과 모니터 / p8 야외 공예 장터 천막, 구경하는 여성 둘 / p9 카페에서 커피 마시며 웃는 여성 셋 / p10 카페 계산대 앞 손님들, 매달린 조명 / p11 붐비는 현대식 카페·식당 / p12 공원 잔디밭 피크닉 인파 / p13 숲속 잔디에서 공놀이하는 아이들 / p14 공원 산책로를 걷는 사람들 / p15 잔디에 둥글게 앉은 사람들 / p16 공항 통로, 짐 끄는 여행객 / p17 공항 체크인 구역 인파 / p18 공항 창밖 비행기, 걸어가는 남녀 / p19 채소 고르는 손과 장바구니 / p20 마트 계산대 줄 / p21 장바구니 든 여성이 상품 고름 / p22 카트 끌며 과일 보는 여성 / p23 오래된 도서관 열람실 / p24 큰 도서관 홀에서 공부하는 사람들 / p25 붐비는 식당에서 식사하는 사람들 / p26 밝은 개방형 사무실 / p27 마트 냉장 진열대 앞 남성 / p28 공항 유리창 앞 실루엣 사람들 / p29 위에서 본 도서관 책상들 / p30 강가 나무 그늘 피크닉
(등급별 배정: IM = p1~p6, IH = p7~p12, AL = p13~p18 중 6장씩)

## 2. 화면 — templates.js
### 목록 (#templates)
- 제목 "템플릿". 등급 밑줄 탭 IM / IH / AL(처음엔 S.target에 가까운 것: AL·AM·AH→AL, IH→IH, 그 밖→IM, 고른 건 store 'tpl_level').
- 파트 칩 가로 스크롤: "Part 1. 지문읽기", "Part 2. 사진묘사", "Part 3. 질문에 답하기", "Part 4. 정보 보고 답하기", "Part 5. 의견 말하기" (고른 건 store 'tpl_part').
- 위 두 카드(가로 2칸): [📂 템플릿 전체 보기 — 단어·문장 모아보기] → #templates/all/<level>-<part> / [🎧 템플릿 전체 듣기 — 연속 재생] → 그 자리에서 모든 세트 문장을 순서대로 speak, 문장 사이 1.5초, 지금 문장 표시, ■ 정지.
- 세트 카드: "SET 01" 배지 + title_ko + 버튼 3개 [🎧 리스닝] [👁 쉐도잉] [✏️ 테스트]. 끝낸 모드는 버튼에 ✓.
- 맨 아래 [🤖 AI로 새 세트 만들기]: gemini에 같은 형식 JSON 1세트를 요청(등급·파트 지정, 파트2는 사진 대신 상황 설명만, img 없이) → 검사 후 store 'custom_tpl' 배열에 저장, 목록 끝에 "AI SET n"으로 추가.

### 리스닝 (#templates/listen/<id>)
- 위에 사진(파트2) 또는 질문 카드. 문장 목록(영어 + 한글 작게, role Q는 굵게). [▶ 전체 재생](현재 문장 강조) / 문장마다 🔊. 끝까지 들으면 진도 listen = true.

### 쉐도잉 (#templates/shadow/<id>)
- 제목 "[IM] Part 2 쉐도잉". 위에 사진/질문 카드(접기 가능).
- 문장 카드 하나씩: 왼쪽 ⏸/▶(그 문장 다시 듣기), "1/14", 오른쪽 "발음 ?/3.0" "억양 ?/3.0" 배지, 🔖 북마크. 가운데 영어 문장 크게, 아래 한글 작게.
- 카드가 바뀌면 문장을 한 번 읽어 준다. 아래 큰 빨간 동그라미 녹음 버튼: 누르면 rec.start(), 다시 누르면 rec.stop() → shadowCheck(text, blob) → 배지에 점수, 피드백·틀린 단어 표시, [다시] [다음 문장 ▶]. 마지막 문장까지 하면 진도 shadow = true.
- 녹음 시작은 반드시 버튼 onclick 안에서(아이폰).

### 테스트 (#templates/test/<id>)
- 쉐도잉과 같은 틀. 영어 대신 단어 수만큼 밑줄 빈칸(단어 길이에 비례한 밑줄)과 한글 뜻이 보인다.
- [💡 힌트 보기 (3/3)]: 누를 때마다 남은 횟수가 줄고, 1번째 = 각 단어 첫 글자, 2번째 = 단어 앞 절반, 3번째 = 전체 문장.
- 녹음 → gemini로 채점: 목표 문장과 녹음을 주고 JSON {"transcript","match":0-100,"pronunciation":0-3,"intonation":0-3,"missing_words":[],"feedback_ko":"…"} → 정답 문장 공개, 일치율, 배지, 빠진 단어 빨간 칩. 마지막까지 하면 진도 test = true.
- 녹음 변환은 toWav16k(blob) → blobToB64 → inline_data audio/wav (실패하면 원래 blob 형식으로) — app.js shadowCheck 방식과 같게.

### 모아보기 (#templates/all/<level>-<part>)
- 제목 "[AL] Part 1 템플릿 모아보기". 세트별로 묶어 vocab(영어 굵게 + 한글 작게)과 문장 목록. 항목마다 🔊.

## 3. 다른 화면에서 쓸 전역 함수 (꼭 만든다)
- getTemplateBookmarks() → [{id, index, en, ko, title}] (store 'tpl_bookmarks')
- templateProgress() → {setId: {listen, shadow, test}} (store 'tpl_progress')
- allTemplateSets() → 기본 + custom_tpl 합친 배열
- startTemplate(id, mode) → go('#templates/' + mode + '/' + id)

## 확인 기준(클로드가 시험할 글자)
"템플릿 전체 보기", "템플릿 전체 듣기", "리스닝", "쉐도잉", "테스트", "힌트 보기", "AI로 새 세트 만들기", 파트 칩 "Part 2. 사진묘사".
TEMPLATE_SETS.length >= 90, 각 세트 lines 4개 이상.
