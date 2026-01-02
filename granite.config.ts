import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  // ⚠️ 중요: 앱인토스 콘솔(https://console.toss.im)에서 설정한 앱 이름과 반드시 일치해야 합니다.
  // 불일치 시 앱이 정상적으로 로드되지 않습니다.
  appName: '천현준-토스',

  brand: {
    // 화면에 노출될 서비스의 한글 이름입니다. (예: '슬립 노드')
    displayName: '슬립 노드',

    // ⚠️ 토스 디자인 시스템(TDS)에서 사용할 대표 색상입니다.
    // 반드시 '#' 기호를 포함한 6자리 hex 코드를 입력해야 합니다.
    // PRD 요구사항: #3182F6 (토스 브랜드 블루 색상)
    primaryColor: '#3182F6',

    // 앱 아이콘 이미지 주소입니다.
    // 비워둘 경우 기본값으로 테스트 가능하지만, 배포 시에는 반드시 설정해야 합니다.
    icon: '',
  },

  web: {
    // ⚠️ 로컬 개발 vs 실기기 테스트 설정:
    // - 로컬 개발: 'localhost' 사용
    // - 실기기 테스트: PC의 로컬 IP 주소로 변경 (예: '192.168.0.10')
    // 💡 실기기 테스트 시 commands.dev에도 '--host' 옵션 추가 필요
    host: 'localhost',
    port: 5173,

    commands: {
      // 개발 서버 실행 명령어
      // 💡 실기기 접근 필요 시: 'vite --host'로 변경하여 외부 접근 허용
      dev: 'vite',

      // 빌드 명령어 - 빌드 결과물은 'dist' 폴더에 생성되어야 합니다.
      build: 'vite build',
    },
  },

  // 미니앱에서 사용할 웹뷰 타입을 설정합니다.
  // - 'partner': 일반적인 콘텐츠 서비스 (대부분의 경우 이것을 사용)
  // - 다른 타입은 특수한 경우에만 사용
  webViewProps: {
    type: 'partner',
  },

  // 📝 TODO: 토스 로그인을 통해 수집할 권한 설정
  // PRD에서 요구하는 권한: 이름(USER_NAME), 이메일(USER_EMAIL)
  //
  // ⚠️ 주의: 기기 권한(clipboard, camera, geolocation 등)만 여기에 설정 가능
  // USER_NAME, USER_EMAIL 등의 사용자 정보는 appLogin() 함수의 동의 항목으로 처리됩니다.
  //
  // 사용 가능한 권한 예시:
  // permissions: [
  //   { name: 'clipboard', access: 'read' },   // 클립보드 읽기
  //   { name: 'clipboard', access: 'write' },  // 클립보드 쓰기
  //   { name: 'camera', access: 'access' },    // 카메라 접근
  //   { name: 'geolocation', access: 'access' }, // 위치 정보 접근
  //   { name: 'photos', access: 'read' },      // 앨범 사진 접근
  //   { name: 'contacts', access: 'read' },    // 연락처 가져오기
  // ],
  permissions: [],

  // 📝 TODO: 약관 링크 준비 필요 (PRD 3번 항목)
  // 토스 로그인 연동 시 필수:
  // - 서비스 이용약관 웹페이지 주소
  // - 개인정보 처리방침 웹페이지 주소
  // 참고: http://toss.im/docs/11027
});