/**
 * 인앱 광고 2.0 서비스
 *
 * PRD 요구사항:
 * - 전면 광고: 수면 분석 리포트 확인 전 노출
 * - 리워드 광고: 프리미엄 홀로그램 테마 1회 무료 체험
 *
 * 📚 참고 문서: https://developers-apps-in-toss.toss.im/ads/intro.html
 */

// 📝 TODO: @apps-in-toss/web-framework에서 광고 함수 import
// import { loadAppsInTossAdMob, showAppsInTossAdMob } from '@apps-in-toss/web-framework';

/**
 * 📝 TODO: 앱인토스 콘솔에서 광고 그룹 생성 후 광고 그룹 ID 입력
 *
 * 광고 연동 절차:
 * 1. 약관 동의
 * 2. 정산 정보 입력 (영업일 기준 2~3일 소요)
 * 3. 광고 그룹 생성
 *
 * ⚠️ 중요: PRD 3-2번 참고
 * - 인앱 광고 수익 정산을 위해 사업자 등록증 및 통장 사본 등록 필요
 * - 토스 콘솔의 '정보' 탭에서 등록
 */
const AD_GROUP_IDS = {
  // 테스트용 광고 ID (개발 중 사용)
  INTERSTITIAL_TEST: 'ait-ad-test-interstitial-id', // 전면형 테스트 광고
  REWARDED_TEST: 'ait-ad-test-rewarded-id', // 보상형 테스트 광고

  // 📝 TODO: 실제 광고 그룹 ID로 교체
  INTERSTITIAL_PROD: 'your-interstitial-ad-id', // 전면형 광고 (수면 리포트 전)
  REWARDED_PROD: 'your-rewarded-ad-id', // 보상형 광고 (프리미엄 테마)
};

type AdType = 'interstitial' | 'rewarded';

/**
 * 광고 로드
 *
 * ⚠️ 중요: loadAppsInTossAdMob로 광고를 미리 로드한 후,
 * 로드가 완료된 시점에 show를 호출해야 사용자 경험을 해치지 않습니다.
 *
 * 사용법:
 * 1. 화면 진입 시점에 미리 loadAd() 호출
 * 2. 광고 표시가 필요한 시점에 showAd() 호출
 *
 * 💡 팁: 화면 전환 전에 미리 로드하면 대기 시간 최소화
 */
export async function loadAd(type: AdType, isProduction = false): Promise<void> {
  const adId = isProduction
    ? (type === 'interstitial' ? AD_GROUP_IDS.INTERSTITIAL_PROD : AD_GROUP_IDS.REWARDED_PROD)
    : (type === 'interstitial' ? AD_GROUP_IDS.INTERSTITIAL_TEST : AD_GROUP_IDS.REWARDED_TEST);

  try {
    // 📝 TODO: 실제 loadAppsInTossAdMob 함수로 교체
    // await loadAppsInTossAdMob({ adId, type });
    console.log(`광고 로드 시작: ${type}, ID: ${adId}`);
  } catch (error) {
    console.error('광고 로드 실패:', error);
    throw error;
  }
}

/**
 * 광고 표시
 *
 * ⚠️ 주의사항:
 * - loadAd()로 미리 로드된 광고만 표시 가능
 * - 로드되지 않은 광고를 show하면 오류 발생
 *
 * @returns 광고 시청 완료 여부 (리워드 광고의 경우 중요)
 */
export async function showAd(type: AdType): Promise<boolean> {
  try {
    // 📝 TODO: 실제 showAppsInTossAdMob 함수로 교체
    // const result = await showAppsInTossAdMob({ type });
    console.log(`광고 표시: ${type}`);

    // 리워드 광고의 경우 사용자가 끝까지 시청했는지 확인
    // return result.watched;
    return true;
  } catch (error) {
    console.error('광고 표시 실패:', error);
    return false;
  }
}

/**
 * 전면 광고 표시 (수면 리포트 확인 전)
 *
 * PRD 요구사항: 수면 분석 리포트 확인 전 노출
 */
export async function showInterstitialAd(isProduction = false): Promise<void> {
  await loadAd('interstitial', isProduction);
  await showAd('interstitial');
}

/**
 * 리워드 광고 표시 (프리미엄 테마 무료 체험)
 *
 * PRD 요구사항: 특정 프리미엄 홀로그램 테마(예: 은하수 테마)를
 * 1회 무료 체험하기 위해 시청
 *
 * @returns 광고를 끝까지 시청했는지 여부
 */
export async function showRewardedAd(isProduction = false): Promise<boolean> {
  await loadAd('rewarded', isProduction);
  const watched = await showAd('rewarded');

  if (watched) {
    console.log('리워드 광고 시청 완료 - 프리미엄 테마 잠금 해제');
  }

  return watched;
}

/**
 * ⚠️ 광고 정책 준수 (중요!)
 *
 * 앱인토스 인앱광고는 '구글 애드몹 광고 정책'을 따릅니다.
 * 반드시 아래 정책을 준수해야 합니다:
 *
 * 1. 광고 클릭 유도 금지
 * 2. 광고와 콘텐츠 명확히 구분
 * 3. 부적절한 콘텐츠 근처에 광고 배치 금지
 * 4. 사용자가 의도치 않게 광고 클릭하도록 유도 금지
 *
 * 📚 상세 정책: https://support.google.com/admob/answer/6128543
 */
