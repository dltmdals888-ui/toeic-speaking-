# 말문 — 작업 규칙 (딥시크 일꾼·모든 AI 공통)

## 무엇
여자친구 한 명이 쓰는 토익스피킹 연습 웹앱. 아이폰 사파리·홈 화면 웹앱(PWA)이 주 사용 환경.
GitHub Pages로 배포(빌드 없음). 정적 파일만: index.html(스타일 포함), app.js(모든 화면·로직), questions.js(문제·템플릿 데이터), sw.js, manifest.webmanifest, img/, icons/.
채점은 브라우저에서 Google Gemini REST API로 직접(키는 사용자 폰 localStorage). 서버 없음.

## 꼭 지킬 것
1. 바닐라 JS만. 프레임워크·빌드·npm 패키지 추가 금지. 외부 스크립트도 넣지 않는다.
2. 화면 문구는 한국어(부드러운 존댓말), 문제·답안은 영어.
3. 다른 앱(토스미 등)의 이름·로고·그림·문구·문제·템플릿 문장을 베끼지 않는다. 배치·흐름 아이디어만 참고하고 내용은 새로 쓴다.
4. 브랜드 색은 지금 index.html의 :root 변수(남색 --navy, 코랄 --accent)를 쓴다. 보라색 테마로 바꾸지 않는다.
5. 사용자·AI가 준 글은 innerHTML에 넣지 않는다 → app.js의 h(tag, attrs, ...children) 도우미나 textContent를 쓴다.
6. 기존 기능을 지우지 않는다. 함수 이름을 바꾸면 부르는 곳도 다 고친다.
7. 저장: localStorage는 store.get/set('키'), 녹음은 idb(put/get). 새 키는 mm_ 접두어가 자동으로 붙는다.
8. 소리: speak(text) (영어 읽기), snd.beep(), rec.start()/rec.stop()(녹음), toWav16k(blob).
9. AI 호출은 gemini(parts, {onStatus}) 만 쓴다(재시도·시간 제한이 들어 있음). JSON을 돌려받도록 프롬프트를 짠다.
10. .github 폴더와 이 파일(AGENTS.md)은 고치지 않는다.
11. 끝나면 node --check app.js && node --check questions.js 로 문법을 확인한다.
12. 아이폰 사파리에서 소리·녹음은 사용자 터치 안에서 시작해야 한다(첫 speak/녹음은 버튼 onclick 안에서).

## 시험 방법(클로드가 함)
tests/는 없음. 클로드가 Playwright로 화면을 돌려 보고 합친다. 그러니 화면마다 고유한 글자(버튼 이름)를 남겨 둔다.
