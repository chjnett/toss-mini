/**
 * 랜딩/로그인 페이지
 *
 * PRD 요구사항:
 * - 서비스 가치 설명
 * - TDS 버튼을 활용한 로그인 유도
 * - appLogin 호출
 *
 * 📚 TDS 문서: https://tossmini-docs.toss.im/tds-mobile/
 */

import React, { useState } from 'react';
// 📝 TODO: TDS 컴포넌트 import
// import { Button, Typography, Spacing } from '@toss/tds-mobile';
import { loginWithToss, getAccessToken, getUserInfo } from '../services/auth';

/**
 * 로그인 페이지 컴포넌트
 *
 * 💡 구현 힌트:
 * 1. TDS Typography로 서비스 소개 텍스트 작성
 * 2. TDS Button으로 토스 로그인 버튼 구현
 * 3. 로그인 성공 시 userKey를 localStorage 또는 상태 관리에 저장
 * 4. 메인 페이지로 리다이렉션
 */
export function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // 1단계: 토스 로그인 (인가 코드 받기)
      console.log('1단계: 토스 로그인 시작...');
      const { authorizationCode, referrer } = await loginWithToss();

      // 2단계: AccessToken 발급
      console.log('2단계: AccessToken 발급 중...');
      const { accessToken } = await getAccessToken(authorizationCode, referrer);

      // 3단계: 사용자 정보 조회
      console.log('3단계: 사용자 정보 조회 중...');
      const userInfo = await getUserInfo(accessToken);

      // 사용자 정보 저장
      console.log('✅ 로그인 성공:', userInfo);
      localStorage.setItem('userKey', userInfo.userKey);
      localStorage.setItem('accessToken', accessToken);
      if (userInfo.name) localStorage.setItem('userName', userInfo.name);
      if (userInfo.email) localStorage.setItem('userEmail', userInfo.email);

      // 페이지 새로고침하여 App.tsx에서 로그인 상태 감지하도록
      window.location.reload();
    } catch (error) {
      console.error('❌ 로그인 실패:', error);
      setError('로그인에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '20px',
        backgroundColor: '#f8f9fa',
      }}
    >
      {/* 📝 TODO: TDS Typography로 교체 */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '16px' }}>
          슬립 노드
        </h1>
        <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6' }}>
          홀로그램과 함께하는<br />
          편안한 수면의 세계
        </p>
      </div>

      {/* 서비스 가치 설명 */}
      <div style={{ marginBottom: '40px', maxWidth: '400px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
            🌙 몰입감 있는 홀로그램
          </h3>
          <p style={{ fontSize: '14px', color: '#666' }}>
            Three.js 기반의 아름다운 홀로그램이 당신의 수면을 도와줍니다
          </p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
            📊 수면 분석 리포트
          </h3>
          <p style={{ fontSize: '14px', color: '#666' }}>
            주간 수면 통계를 시각화하여 제공합니다
          </p>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
            🎨 개인화된 테마
          </h3>
          <p style={{ fontSize: '14px', color: '#666' }}>
            나만을 위한 맞춤형 홀로그램 테마를 추천받으세요
          </p>
        </div>
      </div>

      {/* 📝 TODO: TDS Button으로 교체 */}
      {/*
      <Button
        variant="primary"
        size="large"
        onClick={handleLogin}
        disabled={isLoading}
        fullWidth
      >
        {isLoading ? '로그인 중...' : '토스로 시작하기'}
      </Button>
      */}
      <button
        onClick={handleLogin}
        disabled={isLoading}
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '16px',
          fontSize: '16px',
          fontWeight: 'bold',
          color: 'white',
          backgroundColor: '#3182F6',
          border: 'none',
          borderRadius: '8px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          opacity: isLoading ? 0.6 : 1,
        }}
      >
        {isLoading ? '로그인 중...' : '토스로 시작하기'}
      </button>

      {error && (
        <p style={{ marginTop: '16px', color: '#ff4d4f', fontSize: '14px' }}>
          {error}
        </p>
      )}

      {/* 약관 안내 */}
      <div style={{ marginTop: '24px', fontSize: '12px', color: '#999', textAlign: 'center' }}>
        {/* 📝 TODO: 실제 약관 링크로 교체 (PRD 3-4번 항목) */}
        계속 진행하면{' '}
        <a href="/terms" style={{ color: '#3182F6', textDecoration: 'underline' }}>
          서비스 이용약관
        </a>
        {' '}및{' '}
        <a href="/privacy" style={{ color: '#3182F6', textDecoration: 'underline' }}>
          개인정보 처리방침
        </a>
        에 동의하는 것으로 간주됩니다.
      </div>
    </div>
  );
}

/**
 * 📝 TODO: TDS 컴포넌트 적용
 *
 * TDS Mobile 사용 예시:
 *
 * import { Button, Typography, Spacing, Container } from '@toss/tds-mobile';
 *
 * <Container>
 *   <Typography variant="title1">슬립 노드</Typography>
 *   <Spacing size={16} />
 *   <Typography variant="body1" color="gray600">
 *     홀로그램과 함께하는 편안한 수면의 세계
 *   </Typography>
 *   <Spacing size={40} />
 *   <Button variant="primary" size="large" onClick={handleLogin}>
 *     토스로 시작하기
 *   </Button>
 * </Container>
 *
 * 📚 TDS 문서: https://tossmini-docs.toss.im/tds-mobile/
 */

/**
 * ⚠️ 개발 전 준비사항 체크리스트
 *
 * □ 앱인토스 콘솔에서 서비스 이용약관 등록
 * □ 앱인토스 콘솔에서 개인정보 처리방침 등록
 * □ granite.config.ts의 appName이 콘솔 설정과 일치하는지 확인
 * □ 서버에서 토스 로그인 API 엔드포인트 구현
 *   - /api-partner/v1/apps-in-toss/user/oauth2/generate-token
 *   - /api-partner/v1/apps-in-toss/user/oauth2/login-me
 * □ 서버에서 개인정보 복호화 로직 구현 (AES-256-GCM)
 * □ UNLINK 콜백 서버 구현
 */
