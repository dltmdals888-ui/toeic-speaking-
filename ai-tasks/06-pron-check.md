# 06 — 템플릿 발음·억양 채점을 '성우와 비교'하는 방식으로 강화 + 세트 늘리기

승민: "발음·억양 체크해 주는 게 너무 중요해. 성우가 읽어 주고 내가 녹음해서 읽으면 점수 매겨 주는 것." 지금도 쉐도잉·테스트 모드에 발음 ?/3.0·억양 ?/3.0이 있지만(templates.js tplTestCheck, viewTemplatePractice), AI가 내 녹음만 듣고 매긴다. 성우 음성과 비교해서 더 정확하고 자세하게 만든다.
AGENTS.md 규칙을 지킨다(바닐라 JS, 남색·코랄, 사용자·AI 글은 h()/textContent, 다른 앱 문구 베끼지 않기, .github·AGENTS.md 수정 금지, node --check).

## 1. 채점에 성우 음성을 같이 보낸다 (templates.js)
- 성우 녹음 주소: app.js에 있는 voice.has(text) / voice.url(text) (= 'audio/' + vkey(text) + '.mp3'). 있으면 fetch → base64 → gemini parts에 { inline_data: { mime_type: 'audio/mp3', data } } 로 먼저 넣고, 그다음 학습자 녹음(toWav16k 결과, audio/wav)을 넣는다. 없으면 지금처럼 학습자 녹음만.
- 프롬프트(영어로): 첫 번째 오디오 = 원어민 기준 음성, 두 번째 = 한국인 학습자. 같은 문장. 비교해서 JSON만:
  { "pronunciation": 0~3 (0.5 단위), "intonation": 0~3, "fluency": 0~3, "match": 0~100 (빠뜨리거나 틀린 단어 비율 반영),
    "words": [ { "w": "문장 속 단어 그대로", "ok": true|false, "tip_ko": "틀렸으면 짧은 한국어 요령(예: th는 혀를 이 사이에)" } ]  ← 문장의 모든 단어 순서대로,
    "stress_ko": "강세·억양 차이 한 줄(예: 'available'은 두 번째 음절 -vai-에 힘)", "pause_ko": "끊어 읽기 차이 한 줄", "feedback_ko": "칭찬 1 + 고칠 점 1, 두 문장" }
  채점 기준(프롬프트에 넣기): 3 = 원어민과 거의 같음, 2 = 알아듣기 쉬우나 몇 군데 다름, 1 = 여러 단어가 다르게 들림, 0 = 거의 못 알아들음. 억양은 문장 끝 올림/내림, 나열(A, B, and C)의 올림-올림-내림, 핵심어 강세를 기준으로.
- 결과 화면: 문장을 단어별로 다시 그려서 ok=false 단어는 빨간 밑줄+빨간 글자, 누르면 tip_ko 토스트와 그 단어만 speak(w). 그 아래 stress_ko·pause_ko·feedback_ko. 발음·억양 알약에 점수(예: 2.5/3.0)와 색(2.5↑ 초록, 1.5~2.5 주황, 미만 빨강).
- 버튼: "🔊 성우 다시 듣기", "▶ 내 녹음 듣기"(녹음 blob을 URL.createObjectURL 후 player.get()으로 재생), "↺ 다시 해 보기". 문장별 최고 점수를 store에 저장해서 다음에 들어와도 알약에 보이게(키 예: 'tpl_score').
- 세트를 다 하면 세트 평균 발음·억양과 빨간 단어 모음(📌 마이노트 저장 버튼)을 보여 준다.

## 2. 세트 수 늘리기 (templates-data.js)
- 지금 레벨(IM/IH/AL)×파트마다 6세트. 파트 1·3·4·5를 레벨마다 15세트까지 늘린다(파트마다 9세트씩 × 3레벨 × 4파트 = 108세트 추가). 파트 2(사진)는 사진에 맞는 문장이어야 해서 늘리지 않는다.
- 형식·필드는 기존 세트와 똑같이(id 규칙 'IM-P1-07' 등, no 7~15, title_ko, question, lines[{en,ko}], vocab[{en,ko}]). 모두 새로 쓰기, 기존 세트·모의고사·practice-data.js 문장과 겹치지 않게. 레벨 차이: IM 짧고 쉬운 문장, IH 연결어·이유, AL 고급 어휘·구조.
- 목록 화면 세트 이름은 지금처럼(예: '지문읽기 07').

## 확인 기준
- node --check templates.js templates-data.js app.js 통과. TEMPLATE_SETS.length === 90 + 108 = 198, 모든 세트 lines 4개 이상.
- 쉐도잉에서 녹음 후 채점 요청 parts에 audio/mp3(성우)가 먼저, audio/wav(내 녹음)가 다음으로 들어감(성우 파일 있을 때).
- 결과에 빨간 단어 표시, "🔊 성우 다시 듣기", "▶ 내 녹음 듣기", "↺ 다시 해 보기" 버튼이 보임.
