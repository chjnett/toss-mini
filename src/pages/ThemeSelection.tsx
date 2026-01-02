/**
 * 테마 선택 페이지
 *
 * PRD 요구사항:
 * - TDS Card와 Typography를 사용한 테마 리스트 제공
 * - userKey 기반 기존 테마 연동
 * - 프리미엄 테마 잠금/잠금해제 표시
 *
 * 📚 TDS 문서: https://tossmini-docs.toss.im/tds-mobile/
 */

import React, { useState, useEffect } from 'react';
import { showRewardedAd } from '../services/ads';

// 📝 TODO: TDS 컴포넌트 import
// import { Card, Typography, Button, Grid } from '@toss/tds-mobile';

interface Theme {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
  isPremium: boolean;
  isLocked: boolean;
}

/**
 * 테마 목록 (예시)
 *
 * 📝 TODO: 실제 테마 데이터로 교체
 * - 서버에서 사용자별 추천 테마 가져오기
 * - userKey 기반으로 이전에 선택한 테마 복원
 */
const SAMPLE_THEMES: Theme[] = [
  {
    id: 'basic-1',
    name: '차분한 파도',
    description: '부드러운 파도 소리와 함께',
    thumbnailUrl: '/themes/wave.jpg',
    isPremium: false,
    isLocked: false,
  },
  {
    id: 'basic-2',
    name: '밤하늘',
    description: '별이 빛나는 밤하늘',
    thumbnailUrl: '/themes/night-sky.jpg',
    isPremium: false,
    isLocked: false,
  },
  {
    id: 'premium-1',
    name: '은하수 🌌',
    description: '프리미엄 테마 - 광고 시청으로 체험',
    thumbnailUrl: '/themes/galaxy.jpg',
    isPremium: true,
    isLocked: true,
  },
  {
    id: 'premium-2',
    name: '오로라 ✨',
    description: '프리미엄 테마 - 광고 시청으로 체험',
    thumbnailUrl: '/themes/aurora.jpg',
    isPremium: true,
    isLocked: true,
  },
];

export function ThemeSelectionPage() {
  const [themes, setThemes] = useState<Theme[]>(SAMPLE_THEMES);
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  useEffect(() => {
    // 📝 TODO: 사용자의 기존 테마 불러오기
    const userKey = localStorage.getItem('userKey');
    if (userKey) {
      // 서버에서 사용자가 선택한 테마 조회
      // const savedTheme = await fetchUserTheme(userKey);
      // setSelectedTheme(savedTheme?.id || null);
    }
  }, []);

  /**
   * 프리미엄 테마 잠금 해제
   *
   * PRD 요구사항: 리워드 광고를 시청하면 프리미엄 테마 1회 무료 체험
   */
  const handleUnlockPremiumTheme = async (themeId: string) => {
    try {
      // 리워드 광고 표시
      const watched = await showRewardedAd(false); // 개발 중이므로 테스트 광고 사용

      if (watched) {
        // 광고를 끝까지 시청한 경우 테마 잠금 해제
        setThemes((prevThemes) =>
          prevThemes.map((theme) =>
            theme.id === themeId ? { ...theme, isLocked: false } : theme
          )
        );

        alert('프리미엄 테마가 잠금 해제되었습니다!');
      } else {
        alert('광고를 끝까지 시청해야 테마를 사용할 수 있습니다.');
      }
    } catch (error) {
      console.error('광고 표시 실패:', error);
      alert('광고를 불러오는데 실패했습니다.');
    }
  };

  /**
   * 테마 선택
   */
  const handleSelectTheme = async (theme: Theme) => {
    // 잠긴 프리미엄 테마인 경우
    if (theme.isPremium && theme.isLocked) {
      const confirm = window.confirm(
        '광고를 시청하면 이 테마를 체험할 수 있습니다. 시청하시겠습니까?'
      );
      if (confirm) {
        await handleUnlockPremiumTheme(theme.id);
      }
      return;
    }

    // 테마 선택
    setSelectedTheme(theme.id);

    // 📝 TODO: 서버에 선택한 테마 저장
    // const userKey = localStorage.getItem('userKey');
    // await saveUserTheme(userKey, theme.id);

    // 홀로그램 페이지로 이동 (CustomEvent 사용)
    const event = new CustomEvent('theme-selected', {
      detail: {
        themeId: theme.id,
        themeName: theme.name,
      },
    });
    window.dispatchEvent(event);
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* 📝 TODO: TDS Typography로 교체 */}
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>
        테마 선택
      </h1>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
        마음에 드는 홀로그램 테마를 선택해보세요
      </p>

      {/* 테마 그리드 */}
      {/* 📝 TODO: TDS Grid로 교체 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '16px',
        }}
      >
        {themes.map((theme) => (
          <div
            key={theme.id}
            onClick={() => handleSelectTheme(theme)}
            style={{
              border: selectedTheme === theme.id ? '2px solid #3182F6' : '1px solid #e0e0e0',
              borderRadius: '12px',
              padding: '16px',
              backgroundColor: 'white',
              cursor: 'pointer',
              position: 'relative',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {/* 잠금 표시 */}
            {theme.isPremium && theme.isLocked && (
              <div
                style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  color: 'white',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '12px',
                }}
              >
                🔒
              </div>
            )}

            {/* 썸네일 (임시) */}
            <div
              style={{
                width: '100%',
                height: '120px',
                backgroundColor: '#e0e0e0',
                borderRadius: '8px',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
              }}
            >
              {theme.isPremium ? '✨' : '🌙'}
            </div>

            {/* 테마 정보 */}
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
              {theme.name}
            </h3>
            <p style={{ fontSize: '12px', color: '#666' }}>
              {theme.description}
            </p>

            {/* 프리미엄 배지 */}
            {theme.isPremium && (
              <div
                style={{
                  marginTop: '8px',
                  padding: '4px 8px',
                  backgroundColor: '#fff4e6',
                  color: '#ff9800',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}
              >
                PREMIUM
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 프리미엄 안내 */}
      <div
        style={{
          marginTop: '32px',
          padding: '16px',
          backgroundColor: '#e3f2fd',
          borderRadius: '8px',
        }}
      >
        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
          💡 프리미엄 테마 이용 방법
        </h4>
        <ul style={{ fontSize: '12px', color: '#666', paddingLeft: '20px' }}>
          <li>광고 시청: 1회 무료 체험</li>
          <li>구매: 영구적으로 모든 프리미엄 테마 이용</li>
        </ul>
      </div>
    </div>
  );
}

/**
 * 📝 TODO: TDS Card 컴포넌트 적용
 *
 * 사용 예시:
 *
 * import { Card, CardContent, Grid } from '@toss/tds-mobile';
 *
 * <Grid cols={2} gap={16}>
 *   {themes.map((theme) => (
 *     <Card key={theme.id} onClick={() => handleSelectTheme(theme)}>
 *       <CardContent>
 *         <img src={theme.thumbnailUrl} alt={theme.name} />
 *         <Typography variant="subtitle1">{theme.name}</Typography>
 *         <Typography variant="body2" color="gray600">
 *           {theme.description}
 *         </Typography>
 *       </CardContent>
 *     </Card>
 *   ))}
 * </Grid>
 */

/**
 * 📝 TODO: 서버 API 구현
 *
 * 필요한 엔드포인트:
 * - GET /api/themes?userKey={userKey} : 사용자별 추천 테마 조회
 * - GET /api/user-theme/{userKey} : 사용자가 선택한 테마 조회
 * - POST /api/user-theme : 사용자 테마 저장
 * - POST /api/unlock-theme : 프리미엄 테마 잠금 해제 (광고 시청 후)
 */
