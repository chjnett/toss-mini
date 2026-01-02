/**
 * 홀로그램 페이지
 *
 * PRD 요구사항:
 * - Three.js 캔버스 전체 화면 렌더링
 * - TDS Slider로 밝기 조절
 * - 뒤로가기 버튼
 */

import React, { useState } from 'react';
import { HologramRenderer } from '../components/HologramRenderer';

interface HologramPageProps {
  themeId?: string;
  themeName?: string;
}

export function HologramPage({ themeId = 'basic-1', themeName = '기본 테마' }: HologramPageProps) {
  const [brightness, setBrightness] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleBack = () => {
    // 테마 선택 페이지로 돌아가기
    const event = new CustomEvent('navigate-to-theme');
    window.dispatchEvent(event);
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      backgroundColor: '#000',
      overflow: 'hidden',
    }}>
      {/* 홀로그램 렌더러 */}
      <HologramRenderer
        themeId={themeId}
        brightness={brightness}
        onLoad={() => console.log('홀로그램 로드 완료')}
        onError={(error) => console.error('홀로그램 오류:', error)}
      />

      {/* 상단 컨트롤 바 */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          padding: '20px',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {/* 뒤로가기 버튼 */}
        <button
          onClick={handleBack}
          style={{
            background: 'rgba(255,255,255,0.2)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ←
        </button>

        {/* 테마 이름 */}
        <div style={{ color: 'white', fontSize: '16px', fontWeight: 'bold' }}>
          {themeName}
        </div>

        {/* 재생/정지 버튼 (선택사항) */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            background: 'rgba(255,255,255,0.2)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
      </div>

      {/* 하단 컨트롤 바 */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '20px',
          background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
          zIndex: 10,
        }}
      >
        {/* 밝기 조절 슬라이더 */}
        <div style={{ marginBottom: '12px' }}>
          <label
            style={{
              color: 'white',
              fontSize: '14px',
              display: 'block',
              marginBottom: '8px',
            }}
          >
            밝기: {Math.round(brightness * 100)}%
          </label>

          {/* 📝 TODO: TDS Slider로 교체 */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={brightness}
            onChange={(e) => setBrightness(parseFloat(e.target.value))}
            style={{
              width: '100%',
              height: '4px',
              borderRadius: '2px',
              outline: 'none',
              opacity: 0.9,
              transition: 'opacity 0.2s',
              cursor: 'pointer',
            }}
          />
        </div>

        {/* 안내 텍스트 */}
        <div
          style={{
            color: 'rgba(255,255,255,0.7)',
            fontSize: '12px',
            textAlign: 'center',
            marginTop: '12px',
          }}
        >
          💡 밝기를 조절하여 편안한 수면 환경을 만들어보세요
        </div>
      </div>
    </div>
  );
}

/**
 * 📝 TODO: 추가 기능 구현
 *
 * 1. ASMR 사운드 재생
 *    - 오디오 플레이어 추가
 *    - 볼륨 조절
 *    - 사운드 선택
 *
 * 2. 타이머 기능
 *    - 수면 타이머 설정
 *    - 자동 종료
 *
 * 3. 수면 기록
 *    - 수면 시작/종료 시간 기록
 *    - 서버에 저장
 *
 * 4. TDS 컴포넌트 적용
 *    - Slider
 *    - IconButton
 *    - BottomSheet (설정 메뉴)
 */
