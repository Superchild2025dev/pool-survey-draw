# 슈퍼차일드 2026년 종무식 추첨

[응모 페이지](https://superchild2025dev.github.io/pool-survey-draw/)는 공개 응모 웹 앱으로 연결됩니다. 이름과 응모 시간은 운영자의 비공개 Google 스프레드시트에 저장됩니다. 같은 브라우저 ID로 다시 제출하면 한 건만 남습니다.

## 배포 설정

- Apps Script에 `Code.gs`와 이름이 `index`인 HTML 파일을 넣습니다. HTML 소스는 `index.html`입니다.
- 운영자만 접근할 수 있는 시트의 탭 이름을 `응모`로 지정하고, 1행에 `응모 시간`, `브라우저 ID`, `이름`을 넣습니다. 시트 ID는 스크립트 속성 `SPREADSHEET_ID`로 설정합니다.
- 웹 앱은 운영자 권한으로 실행하며 설문 참가자에게 응모 폼을 제공합니다. 기존 웹 앱을 교체하는 경우 `index.html`에 있는 GitHub Pages 연결 주소를 새 배포 주소로 바꿉니다.
