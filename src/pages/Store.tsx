/**
 * 결제/상점 페이지
 *
 * PRD 요구사항:
 * - 프리미엄 테마 리스트 및 TDS를 적용한 구매 버튼
 * - checkoutPayment 호출
 * - 상품: '평생 광고 제거', '고음질 ASMR 사운드팩'
 *
 * 📚 참고 문서:
 * - https://developers-apps-in-toss.toss.im/bedrock/reference/framework/토스페이/checkoutPayment.html
 * - https://tossmini-docs.toss.im/tds-mobile/
 */

import React, { useState } from 'react';
import { purchaseProduct, PRODUCTS, ProductType } from '../services/payment';

// 📝 TODO: TDS 컴포넌트 import
// import { Card, Button, Typography, Divider } from '@toss/tds-mobile';

export function StorePage() {
  const [purchasing, setPurchasing] = useState<ProductType | null>(null);

  /**
   * 상품 구매 처리
   */
  const handlePurchase = async (productId: ProductType) => {
    setPurchasing(productId);

    try {
      const success = await purchaseProduct(productId);

      if (success) {
        alert(`${PRODUCTS[productId].name} 구매가 완료되었습니다!`);

        // 📝 TODO: 구매 완료 후 처리
        // - 사용자 프로필에 구매 정보 저장
        // - 광고 제거 상품의 경우: 광고 표시 비활성화
        // - ASMR 팩의 경우: 사운드 파일 다운로드 또는 접근 권한 부여

        // 구매 정보를 localStorage에 저장 (임시)
        const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
        purchases.push({
          productId,
          purchaseDate: new Date().toISOString(),
        });
        localStorage.setItem('purchases', JSON.stringify(purchases));
      } else {
        alert('결제가 취소되었거나 실패했습니다.');
      }
    } catch (error) {
      console.error('결제 오류:', error);
      alert('결제 처리 중 오류가 발생했습니다.');
    } finally {
      setPurchasing(null);
    }
  };

  /**
   * 구매 여부 확인
   */
  const isPurchased = (productId: ProductType): boolean => {
    // 📝 TODO: 서버에서 실제 구매 정보 조회
    const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
    return purchases.some((p: any) => p.productId === productId);
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* 헤더 */}
      {/* 📝 TODO: TDS Typography로 교체 */}
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>
        상점
      </h1>
      <p style={{ fontSize: '14px', color: '#666', marginBottom: '32px' }}>
        프리미엄 기능으로 더 나은 수면 경험을 누려보세요
      </p>

      {/* 상품 목록 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {Object.values(PRODUCTS).map((product) => {
          const purchased = isPurchased(product.id);

          return (
            <div
              key={product.id}
              style={{
                backgroundColor: 'white',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid #e0e0e0',
              }}
            >
              {/* 상품 정보 */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
                      {product.name}
                      {purchased && (
                        <span style={{ marginLeft: '8px', fontSize: '14px', color: '#4caf50' }}>
                          ✓ 구매완료
                        </span>
                      )}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>
                      {product.description}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3182F6' }}>
                      {product.price.toLocaleString()}원
                    </div>
                  </div>
                </div>

                {/* 상품별 상세 설명 */}
                {product.id === 'ad-free' && (
                  <ul style={{ fontSize: '13px', color: '#666', paddingLeft: '20px', marginTop: '12px' }}>
                    <li>전면 광고 완전 제거</li>
                    <li>리워드 광고 없이 프리미엄 테마 이용</li>
                    <li>한 번 구매로 평생 사용</li>
                  </ul>
                )}

                {product.id === 'asmr-pack' && (
                  <ul style={{ fontSize: '13px', color: '#666', paddingLeft: '20px', marginTop: '12px' }}>
                    <li>고음질 빗소리, 파도 소리, 백색소음</li>
                    <li>전문 사운드 엔지니어 제작</li>
                    <li>20개 이상의 프리미엄 사운드</li>
                  </ul>
                )}
              </div>

              {/* 구매 버튼 */}
              {/* 📝 TODO: TDS Button으로 교체 */}
              {/*
              <Button
                variant="primary"
                size="large"
                onClick={() => handlePurchase(product.id)}
                disabled={purchasing === product.id || purchased}
                fullWidth
              >
                {purchased ? '구매완료' : purchasing === product.id ? '결제 진행 중...' : '구매하기'}
              </Button>
              */}
              <button
                onClick={() => handlePurchase(product.id)}
                disabled={purchasing === product.id || purchased}
                style={{
                  width: '100%',
                  padding: '14px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: 'white',
                  backgroundColor: purchased ? '#9e9e9e' : '#3182F6',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: purchased || purchasing === product.id ? 'not-allowed' : 'pointer',
                  opacity: purchased || purchasing === product.id ? 0.6 : 1,
                }}
              >
                {purchased ? '구매완료' : purchasing === product.id ? '결제 진행 중...' : '구매하기'}
              </button>
            </div>
          );
        })}
      </div>

      {/* 안내 사항 */}
      <div
        style={{
          marginTop: '32px',
          padding: '16px',
          backgroundColor: '#fff9e6',
          borderRadius: '8px',
        }}
      >
        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
          💳 결제 안내
        </h4>
        <ul style={{ fontSize: '12px', color: '#666', paddingLeft: '20px' }}>
          <li>토스페이를 통해 안전하게 결제됩니다</li>
          <li>구매한 상품은 즉시 적용됩니다</li>
          <li>환불 정책은 전자상거래법을 따릅니다</li>
        </ul>
      </div>

      {/* 복원 안내 */}
      <div
        style={{
          marginTop: '16px',
          padding: '16px',
          backgroundColor: '#e3f2fd',
          borderRadius: '8px',
        }}
      >
        <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>
          🔄 구매 내역 복원
        </h4>
        <p style={{ fontSize: '12px', color: '#666' }}>
          기기 변경이나 재설치 후에도 토스 로그인을 통해 구매 내역이 자동으로 복원됩니다.
        </p>
      </div>
    </div>
  );
}

/**
 * 📝 TODO: 서버 API 구현
 *
 * 필요한 엔드포인트:
 * - POST /make-payment : 결제 생성 및 payToken 발급
 *   - 요청: { productId, amount, orderName, userKey }
 *   - 응답: { payToken, orderId }
 *
 * - POST /execute-payment : 결제 승인 및 완료
 *   - 요청: { payToken, userKey }
 *   - 응답: { success, orderId, purchaseInfo }
 *
 * - GET /purchases/{userKey} : 사용자 구매 내역 조회
 *   - 응답: [ { productId, purchaseDate, orderId } ]
 */

/**
 * ⚠️ 정산 정보 등록 필수 (PRD 3-2번)
 *
 * 토스페이 결제를 사용하려면:
 * 1. 토스 콘솔(https://console.toss.im) 접속
 * 2. '정보' 탭에서 정산 정보 입력
 * 3. 사업자 등록증 업로드
 * 4. 통장 사본 업로드
 * 5. 검토 완료 대기 (영업일 기준 2~3일)
 *
 * 정산 정보가 승인되기 전에는 결제 기능을 사용할 수 없습니다.
 */
