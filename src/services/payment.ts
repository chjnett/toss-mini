/**
 * 토스페이 결제 서비스
 *
 * PRD 요구사항:
 * - '평생 광고 제거' 또는 '고음질 ASMR 사운드팩' 판매
 *
 * 결제 흐름:
 * 1. 서버에서 make-payment 호출 → payToken 수신
 * 2. 클라이언트에서 checkoutPayment로 결제창 노출
 * 3. 인증 성공 시 서버에서 execute-payment 실행 → 결제 승인 완료
 *
 * 📚 참고 문서:
 * - https://developers-apps-in-toss.toss.im/bedrock/reference/framework/토스페이/TossPay.html
 * - https://docs-pay.toss.im/
 */

// 📝 TODO: @apps-in-toss/web-framework에서 토스페이 함수 import
// import { TossPay } from '@apps-in-toss/web-framework';

/**
 * 📝 TODO: 서버 API 엔드포인트 설정
 * 토스페이 서버 API:
 * - POST /make-payment : 결제 생성 및 payToken 발급
 * - POST /execute-payment : 결제 승인 및 완료
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://your-server.com';

/**
 * 상품 타입
 */
export type ProductType = 'ad-free' | 'asmr-pack';

interface Product {
  id: ProductType;
  name: string;
  price: number;
  description: string;
}

/**
 * 판매 상품 목록 (PRD 요구사항)
 */
export const PRODUCTS: Record<ProductType, Product> = {
  'ad-free': {
    id: 'ad-free',
    name: '평생 광고 제거',
    price: 3900, // 원 단위
    description: '모든 광고를 영구적으로 제거합니다',
  },
  'asmr-pack': {
    id: 'asmr-pack',
    name: '고음질 ASMR 사운드팩',
    price: 2900, // 원 단위
    description: '프리미엄 ASMR 사운드를 즐겨보세요',
  },
};

interface PaymentRequest {
  productId: ProductType;
  amount: number;
  orderName: string;
}

interface PaymentResponse {
  payToken: string;
  // 기타 결제 정보
}

/**
 * 1단계: 서버에서 결제 생성 및 payToken 발급
 *
 * ⚠️ 중요: 결제 생성은 반드시 서버에서 처리해야 합니다.
 * 클라이언트에서 직접 호출하면 보안 문제 발생!
 *
 * 📝 TODO: 서버 API 구현 필요
 */
async function createPayment(request: PaymentRequest): Promise<PaymentResponse> {
  const response = await fetch(`${API_BASE_URL}/make-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // 📝 TODO: 인증 헤더 추가 (예: Authorization)
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error('결제 생성 실패');
  }

  return response.json();
}

/**
 * 2단계: 클라이언트에서 토스페이 결제창 노출
 *
 * ⚠️ 중요:
 * - checkoutPayment는 결제창을 띄우고 사용자 인증만 수행
 * - 실제 결제 처리는 인증 성공 후 서버에서 별도로 진행
 *
 * 지원 환경:
 * - React Native SDK v1.0.3 이상
 * - WebView SDK v1.0.3 이상
 *
 * @param payToken 서버에서 발급받은 결제 토큰
 * @returns 인증 성공 여부
 */
async function openPaymentWindow(payToken: string): Promise<boolean> {
  try {
    // 📝 TODO: 실제 checkoutPayment 함수로 교체
    // const result = await TossPay.checkoutPayment({ payToken });
    // return result.success;

    console.log('결제창 열기:', payToken);
    return true; // 임시 반환값
  } catch (error) {
    console.error('결제창 열기 실패:', error);
    return false;
  }
}

/**
 * 3단계: 서버에서 결제 승인 완료
 *
 * ⚠️ 중요: 결제 승인은 반드시 서버에서 처리해야 합니다.
 *
 * 📝 TODO: 서버 API 구현 필요
 */
async function executePayment(payToken: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/execute-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // 📝 TODO: 인증 헤더 추가
    },
    body: JSON.stringify({ payToken }),
  });

  if (!response.ok) {
    throw new Error('결제 승인 실패');
  }
}

/**
 * 전체 결제 프로세스 실행
 *
 * @param productId 구매할 상품 ID
 * @returns 결제 성공 여부
 */
export async function purchaseProduct(productId: ProductType): Promise<boolean> {
  try {
    const product = PRODUCTS[productId];

    // 1단계: 서버에서 결제 생성
    console.log('1단계: 결제 생성 중...');
    const { payToken } = await createPayment({
      productId,
      amount: product.price,
      orderName: product.name,
    });

    // 2단계: 클라이언트에서 결제창 노출 및 사용자 인증
    console.log('2단계: 결제창 열기...');
    const authenticated = await openPaymentWindow(payToken);

    if (!authenticated) {
      console.log('결제 인증 실패 또는 사용자 취소');
      return false;
    }

    // 3단계: 서버에서 결제 승인
    console.log('3단계: 결제 승인 중...');
    await executePayment(payToken);

    console.log('결제 완료:', product.name);
    return true;
  } catch (error) {
    console.error('결제 프로세스 오류:', error);
    return false;
  }
}

/**
 * 📝 TODO: 정산 정보 등록 (PRD 3-2번 항목)
 *
 * 토스페이 결제 대금을 정산받기 위해:
 * 1. 토스 콘솔의 '정보' 탭 접속
 * 2. 사업자 등록증 업로드
 * 3. 통장 사본 업로드
 * 4. 검토 대기 (영업일 기준 2~3일 소요)
 *
 * ⚠️ 주의: 정산 정보가 등록되지 않으면 결제 기능 사용 불가
 */
