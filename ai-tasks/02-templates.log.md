# 딥시크 작업 기록: ai-tasks/02-templates.md

- 종료 코드: 0
- 시각: 2026-12-15T16:02:20Z

```
[claude-code:unrecognized_model] {"model":"deepseek-flash[1m]","query_source":"sdk"}
- **바꾼 파일**: `templates-data.js`, `templates.js` (app.js·index.html·practice.js는 건드리지 않았어요)
- **한 일**
  - `TEMPLATE_SETS`에 IM/IH/AL × Part 1~5 × 6세트, 총 90세트를 새로 작성했어요. 파트별 형식(지문 45~60단어, 사진 묘사 7~9문장 및 등급별 사진 p1~p18 배정, Q/A 6줄, 의견 7~10문장, 단어 4~8개)을 스크립트로 검증했고 오류 0건이었어요.
  - `templates.js`에 화면을 구현했어요: 목록(등급 탭·파트 칩·전체 보기·전체 연속 듣기·세트 카드·진도 ✓·AI 새 세트 생성), 리스닝(재생·문장 강조·진도 저장), 쉐도잉(문장 카드·접기·북마크·녹음 및 AI 채점·틀린 단어·다시/다음), 테스트(빈칸·3단계 힌트·녹음 채점·정답 공개·일치율·빠진 단어), 모아보기 화면.
  - 전역 함수 `getTemplateBookmarks`, `templateProgress`, `allTemplateSets`, `startTemplate`을 만들고 `registerRoute('templates', ...)`로 하위 주소를 처리했어요. 녹음 시작은 버튼 onclick 안에서 시작하고, 화면 이탈 시 재생·녹음을 정리해요.
  - `node --check`로 app.js·questions.js·templates-data.js·templates.js 문법 확인을 통과했어요.
- **못 한 일**
  - 환경에 Playwright가 설치되어 있지 않아 실제 브라우저 화면 클릭·마이크·Gemini 연동 시험은 못 했어요. (문법과 데이터 검증까지만 했습니다.)
```
