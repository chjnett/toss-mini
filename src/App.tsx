/**
 * 메인 App 컴포넌트
 *
 * 📝 TODO:
 * - React Router 설정
 * - 전역 상태 관리 (Context API 또는 상태 관리 라이브러리)
 * - 로그인 상태에 따른 라우팅 처리
 */

import React, { useState, useEffect } from 'react';
import { LoginPage } from './pages/Login';
import { ThemeSelectionPage } from './pages/ThemeSelection';
import { StorePage } from './pages/Store';
import { HologramPage } from './pages/Hologram';

interface HologramState {
  themeId: string;
  themeName: string;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<'login' | 'theme' | 'hologram' | 'store'>('login');
  const [hologramState, setHologramState] = useState<HologramState>({
    themeId: 'basic-1',
    themeName: '기본 테마',
  });

  // 로그인 상태 확인
  useEffect(() => {
    const userKey = localStorage.getItem('userKey');
    const accessToken = localStorage.getItem('accessToken');

    if (userKey && accessToken) {
      setIsLoggedIn(true);
      setCurrentPage('theme');
    }
  }, []);

  // 전역 이벤트 리스너 (테마 선택 시)
  useEffect(() => {
    const handleThemeSelect = (event: CustomEvent<HologramState>) => {
      setHologramState(event.detail);
      setCurrentPage('hologram');
    };

    const handleNavigateToTheme = () => {
      setCurrentPage('theme');
    };

    window.addEventListener('theme-selected' as any, handleThemeSelect);
    window.addEventListener('navigate-to-theme', handleNavigateToTheme);

    return () => {
      window.removeEventListener('theme-selected' as any, handleThemeSelect);
      window.removeEventListener('navigate-to-theme', handleNavigateToTheme);
    };
  }, []);

  // 📝 TODO: React Router로 교체
  // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
  //
  // <BrowserRouter>
  //   <Routes>
  //     <Route path="/" element={isLoggedIn ? <Navigate to="/theme" /> : <LoginPage />} />
  //     <Route path="/theme" element={isLoggedIn ? <ThemeSelectionPage /> : <Navigate to="/" />} />
  //     <Route path="/hologram" element={isLoggedIn ? <HologramPage /> : <Navigate to="/" />} />
  //     <Route path="/store" element={isLoggedIn ? <StorePage /> : <Navigate to="/" />} />
  //     <Route path="/report" element={isLoggedIn ? <ReportPage /> : <Navigate to="/" />} />
  //   </Routes>
  // </BrowserRouter>

  return (
    <div className="app">
      {/* 임시 네비게이션 (개발용) - 홀로그램 페이지에서는 숨김 */}
      {isLoggedIn && currentPage !== 'hologram' && (
        <nav style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: 'white',
          borderTop: '1px solid #e0e0e0',
          padding: '12px',
          display: 'flex',
          justifyContent: 'space-around',
          zIndex: 1000,
        }}>
          <button onClick={() => setCurrentPage('theme')}>테마</button>
          <button onClick={() => setCurrentPage('store')}>상점</button>
          <button onClick={() => {
            localStorage.clear();
            setIsLoggedIn(false);
            setCurrentPage('login');
          }}>로그아웃</button>
        </nav>
      )}

      {/* 페이지 렌더링 */}
      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'theme' && <ThemeSelectionPage />}
      {currentPage === 'hologram' && (
        <HologramPage
          themeId={hologramState.themeId}
          themeName={hologramState.themeName}
        />
      )}
      {currentPage === 'store' && <StorePage />}
    </div>
  );
}

export default App;

/**
 * 📝 TODO: 추가 구현 필요
 *
 * 1. 라우팅
 *    - React Router 설치 및 설정
 *    - 페이지 전환 애니메이션
 *
 * 2. 상태 관리
 *    - 사용자 정보 전역 관리
 *    - 구매 내역 관리
 *    - 테마 선택 상태 관리
 *
 * 3. 에러 처리
 *    - 에러 바운더리 구현
 *    - 네트워크 오류 처리
 *    - 토큰 만료 처리
 *
 * 4. 로딩 상태
 *    - 전역 로딩 인디케이터
 *    - 페이지별 로딩 상태
 *
 * 5. 오프라인 지원
 *    - Service Worker 등록
 *    - 오프라인 캐싱
 */
