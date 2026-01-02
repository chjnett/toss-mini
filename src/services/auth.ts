/**
 * 토스 로그인 인증 서비스
 *
 * PRD 요구사항:
 * - 사용자별 수면 기록 저장 및 개인화된 테마 추천을 위한 로그인 기능
 * - 동의 항목: 이름(USER_NAME), 이메일(USER_EMAIL) 등
 *
 * 📚 참고 문서: https://developers-apps-in-toss.toss.im/login/develop.html
 */

import { appLogin } from '@apps-in-toss/web-framework';

/**
 * 📝 TODO: 서버 API 엔드포인트 설정
 * 토스 미니앱 서버 API 엔드포인트들:
 * - POST /api-partner/v1/apps-in-toss/user/oauth2/generate-token : AccessToken 발급
 * - POST /api-partner/v1/apps-in-toss/user/oauth2/login-me : 사용자 정보 조회
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://your-server.com';

interface LoginResponse {
  authorizationCode: string;
  referrer: 'sandbox' | 'DEFAULT'; // sandbox: 테스트앱, DEFAULT: 실제 토스앱
}

interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: 'Bearer';
  scope: string;
}

interface UserInfo {
  userKey: string; // 사용자 고유 식별자 (암호화되지 않음)
  // ⚠️ 모든 개인정보는 암호화된 형태로 제공됨
  name?: string; // AES-256-GCM으로 암호화됨
  email?: string; // AES-256-GCM으로 암호화됨
}

/**
 * 브라우저 환경 체크
 */
function isBrowserEnvironment(): boolean {
  return typeof window !== 'undefined' && !window.ReactNativeWebView;
}

/**
 * 토스 로그인 실행
 *
 * ⚠️ 중요 사항:
 * 1. appLogin() 호출 시 토스 로그인 창이 열리고 약관 동의 화면 표시
 * 2. 재방문 사용자는 로그인 화면을 건너뛰고 바로 인가 코드 제공
 * 3. 인가 코드(authorizationCode)는 10분간 유효
 *
 * 💡 개발 환경:
 * - 브라우저에서는 Mock 로그인 사용
 * - 실제 토스 앱에서만 appLogin() 호출
 *
 * 📝 TODO:
 * - granite.config.ts에 약관 링크 설정 필요
 * - 앱인토스 콘솔에서 서비스 이용약관 및 개인정보 처리방침 등록 필요
 */
export async function loginWithToss(): Promise<LoginResponse> {
  // 브라우저 환경에서는 Mock 로그인 (개발용)
  if (isBrowserEnvironment()) {
    console.log('🔧 개발 모드: Mock 로그인 사용');
    return {
      authorizationCode: 'mock-auth-code-' + Date.now(),
      referrer: 'sandbox',
    };
  }

  // 실제 토스 앱 환경에서는 appLogin() 호출
  try {
    const result = await appLogin();
    return result;
  } catch (error) {
    console.error('토스 로그인 실패:', error);
    throw error;
  }
}

/**
 * AccessToken 발급
 *
 * ⚠️ 중요:
 * - 인가 코드는 10분간만 유효
 * - AccessToken은 1시간 유효
 * - RefreshToken은 14일 유효
 *
 * 📝 TODO: 서버 엔드포인트 구현 필요
 */
export async function getAccessToken(
  authorizationCode: string,
  referrer: string
): Promise<TokenResponse> {
  // 브라우저 환경에서는 Mock 토큰 반환 (개발용)
  if (isBrowserEnvironment()) {
    console.log('🔧 개발 모드: Mock AccessToken 발급');
    return {
      accessToken: 'mock-access-token-' + Date.now(),
      refreshToken: 'mock-refresh-token-' + Date.now(),
      tokenType: 'Bearer',
      scope: 'USER_NAME USER_EMAIL',
    };
  }

  // 📝 TODO: 실제 서버 API 호출 구현
  const response = await fetch(`${API_BASE_URL}/api-partner/v1/apps-in-toss/user/oauth2/generate-token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      authorizationCode,
      referrer,
    }),
  });

  if (!response.ok) {
    throw new Error('AccessToken 발급 실패');
  }

  return response.json();
}

/**
 * 사용자 정보 조회
 *
 * ⚠️ 중요: 모든 개인정보는 AES-256-GCM 암호화 형태로 제공됨
 *
 * 복호화 방법:
 * 1. 앱인토스 콘솔에서 제공받은 복호화 키를 Base64 디코딩
 * 2. IV(초기화 벡터)는 암호화된 데이터의 첫 12바이트
 * 3. AAD(Additional Authenticated Data)는 이메일로 제공됨
 *
 * 📝 TODO: 서버에서 개인정보 복호화 로직 구현
 * - Kotlin, PHP, Java 샘플 코드 참고: https://developers-apps-in-toss.toss.im/login/develop.html
 */
export async function getUserInfo(accessToken: string): Promise<UserInfo> {
  // 브라우저 환경에서는 Mock 사용자 정보 반환 (개발용)
  if (isBrowserEnvironment()) {
    console.log('🔧 개발 모드: Mock 사용자 정보 반환');
    return {
      userKey: 'mock-user-' + Date.now(),
      name: '테스트 사용자',
      email: 'test@example.com',
    };
  }

  // 📝 TODO: 실제 서버 API 호출 구현
  const response = await fetch(`${API_BASE_URL}/api-partner/v1/apps-in-toss/user/oauth2/login-me`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('사용자 정보 조회 실패');
  }

  const data = await response.json();

  // ⚠️ 주의: 서버에서 복호화된 데이터를 받아야 함
  // 클라이언트에서 직접 복호화하지 말 것 (보안상 위험)
  return data;
}

/**
 * 📝 TODO: UNLINK 콜백 서버 구축 (PRD 3-1번 항목)
 *
 * 사용자가 토스앱에서 서비스 연결을 해제할 경우:
 * - 서버에서 UNLINK 콜백을 받음
 * - 해당 유저의 세션 정리 및 로그아웃 처리
 * - 관련 데이터 삭제 또는 비활성화
 *
 * 참고: 앱인토스 콘솔에서 콜백 URL 등록 필요
 */
