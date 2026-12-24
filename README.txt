PRO 4065 현장 건축 계산기 - 설치 패키지 (PWA)
================================================

이 폴더 파일들을 그대로 올리면 됩니다.
(index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon-512-maskable.png)

[1] 1분 만에 HTTPS 주소 만들기
  - Netlify Drop: https://app.netlify.com/drop 에 접속해
    이 폴더(pro4065-pwa)를 마우스로 끌어다 놓으면 끝.
    곧 https://....netlify.app 주소가 생깁니다.
  - 또는 GitHub Pages에 이 파일들을 올려도 같은 주소가 생깁니다.

[2] 안드로이드 폰에 독립 앱으로 설치
  - Chrome에서 위 주소를 엽니다.
  - 오른쪽 위 점 3개 메뉴(⋮) -> "앱 설치" (또는 "홈 화면에 추가")를 누릅니다.
  - 홈 화면에 PRO 4065 아이콘이 생기고, 인터넷 없이도 계산기가 열리며
    입력한 값과 Tape 기록은 폰에 저장됩니다.

[3] .apk 파일이 필요할 때
  - 위 HTTPS 주소를 https://www.pwabuilder.com 에 넣은 뒤
    Android 패키지를 내려받으면 .apk 파일을 만들어 줍니다.
  - 서명 키는 PWABuilder가 안내하는 대로 만들고 잘 보관하세요.

* 이 README는 안내서일 뿐 계산기 프로그램이 아닙니다. 그대로 올려도 됩니다.
