# 슈퍼차일드 2026년 종무식 추첨

[응모 페이지](https://superchild2025dev.github.io/pool-survey-draw/)는 이름과 응모 시간을 운영자의 비공개 Google 스프레드시트에 저장합니다. 참가자는 GitHub Pages에서 이름을 제출할 수 있습니다. 같은 브라우저 ID로 다시 제출하면 한 건만 남습니다.

## 배포 설정

- Google Apps Script에 Code.gs와 이름이 index인 HTML 파일을 넣습니다. HTML 소스는 index.html입니다.
- 비공개 스프레드시트의 탭 이름을 응모로 지정하고 1행에 응모 시간, 브라우저 ID, 이름을 넣습니다. 시트 ID는 스크립트 속성 SPREADSHEET_ID에 설정합니다.
- 웹 앱을 운영자 권한으로 실행하고 참가자가 로그인 없이 접근할 수 있게 배포합니다. 새 배포 URL로 교체할 때는 index.html의 endpoint도 갱신합니다.

