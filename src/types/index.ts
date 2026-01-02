/**
 * 전역 타입 정의
 *
 * 프로젝트에서 공통으로 사용되는 타입들을 정의합니다.
 */

// 사용자 정보
export interface User {
  userKey: string;
  name?: string; // 암호화된 상태로 서버에서 전달됨
  email?: string; // 암호화된 상태로 서버에서 전달됨
}

// 테마 정보
export interface Theme {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
  isPremium: boolean;
  isLocked: boolean;
  category?: 'nature' | 'space' | 'abstract';
}

// 상품 정보
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  features?: string[];
}

// 구매 정보
export interface Purchase {
  productId: string;
  purchaseDate: string;
  orderId: string;
}

// 수면 기록
export interface SleepRecord {
  id: string;
  userKey: string;
  date: string;
  duration: number; // 분 단위
  quality: 'poor' | 'fair' | 'good' | 'excellent';
  themeId: string;
}

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

/**
 * 📝 TODO: 필요한 타입 추가
 *
 * 프로젝트 진행에 따라 추가 타입 정의:
 * - 광고 관련 타입
 * - 결제 관련 상세 타입
 * - ASMR 사운드 타입
 * - 수면 통계 타입
 */
