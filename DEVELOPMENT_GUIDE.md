# 슬립 노드 - 토스 미니앱 개발 가이드

이 문서는 PRD.md를 기반으로 작성된 개발 가이드입니다.

## 📋 목차

1. [프로젝트 개요](#프로젝트-개요)
2. [개발 환경 설정](#개발-환경-설정)
3. [토스 미니앱 연동](#토스-미니앱-연동)
4. [주요 기능 구현](#주요-기능-구현)
5. [배포 전 체크리스트](#배포-전-체크리스트)

---

## 프로젝트 개요

**슬립 노드**는 Three.js 기반의 홀로그램과 함께 편안한 수면을 제공하는 토스 미니앱입니다.

### 기술 스택

- **Framework**: React + TypeScript (Vite)
- **Library**: Three.js (Hologram Rendering), `@apps-in-toss/web-framework`
- **UI Kit**: `@toss/tds-mobile` (TDS 1.0.0 이상)
- **Config**: `granite.config.ts`

### 핵심 기능

1. 토스 로그인 연동
2. 인앱 광고 2.0 (전면/리워드)
3. 토스페이 결제
4. Three.js 홀로그램 렌더링
5. 수면 분석 리포트

---

## 개발 환경 설정

### 1. 필수 패키지 설치

```bash
npm install
npm install three @types/three
npm install @toss/tds-mobile
```

### 2. granite.config.ts 설정

```typescript
export default defineConfig({
  // ⚠️ 앱인토스 콘솔의 앱 이름과 일치해야 함
  appName: '천현준-토스',

  brand: {
    displayName: '슬립 노드',
    primaryColor: '#3182F6', // 토스 브랜드 컬러
  },

  web: {
    // 실기기 테스트 시: PC IP 주소로 변경
    host: 'localhost',
    port: 5173,
    commands: {
      // 실기기 테스트 시: 'vite --host' 사용
      dev: 'vite',
      build: 'vite build',
    },
  },
});
```

### 3. 환경 변수 설정

`.env` 파일 생성:

```env
VITE_API_URL=https://your-server.com
VITE_ENV=development
```

---

## 토스 미니앱 연동

### 1. 토스 로그인 (appLogin)

**참고**: `src/services/auth.ts`

#### 인증 흐름

```
1. appLogin() 호출 → 인가 코드 받기 (10분 유효)
2. 서버에서 AccessToken 발급 (1시간 유효)
3. 사용자 정보 조회 (userKey, 암호화된 개인정보)
```

#### 개인정보 복호화 (서버 측)

- **암호화 방식**: AES-256-GCM
- **복호화 키**: 앱인토스 콘솔에서 Base64 형식으로 제공
- **IV**: 암호화된 데이터의 첫 12바이트
- **AAD**: 이메일로 제공

**샘플 코드**: [토스 개발자센터 로그인 가이드](https://developers-apps-in-toss.toss.im/login/develop.html)

#### 필수 서버 API

```
POST /api-partner/v1/apps-in-toss/user/oauth2/generate-token
POST /api-partner/v1/apps-in-toss/user/oauth2/login-me
```

### 2. 인앱 광고 2.0

**참고**: `src/services/ads.ts`

#### 광고 타입

1. **전면 광고** (Interstitial)
   - 사용 시점: 수면 분석 리포트 확인 전
   - 테스트 ID: `ait-ad-test-interstitial-id`

2. **리워드 광고** (Rewarded)
   - 사용 시점: 프리미엄 테마 무료 체험
   - 테스트 ID: `ait-ad-test-rewarded-id`

#### 사용법

```typescript
// 광고 미리 로드 (화면 전환 전)
await loadAppsInTossAdMob({ adId: 'your-ad-id', type: 'interstitial' });

// 광고 표시 (로드 완료 후)
const result = await showAppsInTossAdMob({ type: 'interstitial' });
```

#### 광고 연동 절차

1. 앱인토스 콘솔에서 약관 동의
2. 정산 정보 입력 (영업일 2~3일 소요)
3. 광고 그룹 생성 → 광고 그룹 ID 획득
4. 코드에 광고 그룹 ID 적용

#### ⚠️ 광고 정책 준수

구글 애드몹 광고 정책을 따라야 합니다:
- 광고 클릭 유도 금지
- 광고와 콘텐츠 명확히 구분
- 부적절한 콘텐츠 근처 광고 배치 금지

### 3. 토스페이 결제

**참고**: `src/services/payment.ts`

#### 결제 흐름

```
1. [서버] make-payment API 호출 → payToken 발급
2. [클라이언트] checkoutPayment로 결제창 노출 → 사용자 인증
3. [서버] execute-payment API 호출 → 결제 승인 완료
```

#### 필수 서버 API

```
POST /make-payment
  - 요청: { productId, amount, orderName, userKey }
  - 응답: { payToken }

POST /execute-payment
  - 요청: { payToken, userKey }
  - 응답: { success, orderId }
```

#### 판매 상품 (PRD 요구사항)

1. **평생 광고 제거**: 3,900원
2. **고음질 ASMR 사운드팩**: 2,900원

---

## 주요 기능 구현

### 1. Three.js 홀로그램

**참고**: `src/components/HologramRenderer.tsx`

#### Shader 코드 구현

PRD.md의 63~94번 줄에 있는 Shader 코드를 Three.js `ShaderMaterial`로 변환:

```typescript
const material = new THREE.ShaderMaterial({
  uniforms: {
    iTime: { value: 0 },
    iResolution: { value: new THREE.Vector2(width, height) },
    // PRD의 uniform 변수들 추가
  },
  vertexShader: `...`,
  fragmentShader: `
    // PRD의 mainImage 함수를 GLSL로 변환
    // getRotYMat 함수도 포함
  `,
});
```

#### 참고 사이트

- [Lusion 홀로그램 예제](https://lusion.co/about)
- [Shadertoy 예제](https://www.shadertoy.com/view/MtsGzB)

### 2. TDS 컴포넌트 사용

**공식 문서**: https://tossmini-docs.toss.im/tds-mobile/

#### 주요 컴포넌트

```typescript
import {
  Button,
  Typography,
  Card,
  Slider,
  Grid,
  Container
} from '@toss/tds-mobile';

// 버튼
<Button variant="primary" size="large">토스로 시작하기</Button>

// 타이포그래피
<Typography variant="title1">슬립 노드</Typography>

// 카드
<Card onClick={handleClick}>
  <CardContent>{children}</CardContent>
</Card>

// 슬라이더 (밝기 조절)
<Slider value={brightness} onChange={setBrightness} min={0} max={1} />
```

### 3. 화면 구성 (PRD 요구사항)

| 화면 | 파일 | 주요 기능 |
|------|------|----------|
| 랜딩/로그인 | `src/pages/Login.tsx` | 토스 로그인 (`appLogin`) |
| 테마 선택 | `src/pages/ThemeSelection.tsx` | TDS Card, 리워드 광고 |
| 홀로그램 상영 | `src/components/HologramRenderer.tsx` | Three.js, TDS Slider |
| 결제/상점 | `src/pages/Store.tsx` | 토스페이 (`checkoutPayment`) |
| 수면 리포트 | (미구현) | 전면 광고, 통계 시각화 |

---

## 배포 전 체크리스트

### ✅ 필수 준비사항

#### 1. 앱인토스 콘솔 설정

- [ ] 앱 이름이 `granite.config.ts`와 일치하는지 확인
- [ ] 서비스 이용약관 웹페이지 등록
- [ ] 개인정보 처리방침 웹페이지 등록
- [ ] 브랜드 색상 `#3182F6` 설정 확인

#### 2. 서버 구현

- [ ] 토스 로그인 API 엔드포인트
  - [ ] `/api-partner/v1/apps-in-toss/user/oauth2/generate-token`
  - [ ] `/api-partner/v1/apps-in-toss/user/oauth2/login-me`
- [ ] 개인정보 복호화 로직 (AES-256-GCM)
- [ ] UNLINK 콜백 서버 (연결 해제 처리)
- [ ] 토스페이 API
  - [ ] `/make-payment`
  - [ ] `/execute-payment`

#### 3. 정산 정보 등록

- [ ] 사업자 등록증 업로드 (토스 콘솔 '정보' 탭)
- [ ] 통장 사본 업로드
- [ ] 검토 완료 대기 (영업일 2~3일)

#### 4. 광고 설정

- [ ] 광고 약관 동의
- [ ] 광고 그룹 생성
- [ ] 광고 그룹 ID를 코드에 적용
- [ ] 테스트 광고 ID를 실제 ID로 교체

#### 5. 테스트

- [ ] 로컬 환경에서 기본 기능 테스트
- [ ] 실기기에서 테스트 (`--host` 옵션 사용)
  - [ ] 토스 로그인
  - [ ] 광고 표시
  - [ ] 결제 흐름
  - [ ] 홀로그램 렌더링

#### 6. 빌드 및 배포

```bash
# 빌드
npm run build

# dist 폴더 확인
ls -la dist
```

---

## 📚 참고 문서

### 공식 문서

- [앱인토스 개발자센터](https://developers-apps-in-toss.toss.im/)
- [TDS Mobile 문서](https://tossmini-docs.toss.im/tds-mobile/)
- [토스페이 연동 가이드](https://docs-pay.toss.im/)
- [Three.js 공식 문서](https://threejs.org/docs/)

### 중요 링크

- [토스 로그인 개발 가이드](https://developers-apps-in-toss.toss.im/login/develop.html)
- [인앱 광고 가이드](https://developers-apps-in-toss.toss.im/ads/intro.html)
- [토스페이 API 레퍼런스](https://developers-apps-in-toss.toss.im/bedrock/reference/framework/토스페이/TossPay.html)
- [약관 링크 준비 가이드](http://toss.im/docs/11027)

---

## ⚠️ 주의사항

1. **보안**
   - 개인정보 복호화는 반드시 서버에서 처리
   - AccessToken은 안전하게 저장 및 관리
   - 결제 생성/승인은 서버에서만 처리

2. **광고 정책**
   - 구글 애드몹 정책 준수
   - 사용자가 광고를 오인할 수 있는 UI 금지
   - 광고 클릭 유도 금지

3. **성능**
   - Three.js 리소스 정리 (메모리 누수 방지)
   - 광고는 미리 로드하여 사용자 경험 향상
   - 이미지 및 에셋 최적화

4. **호환성**
   - React Native SDK v1.0.3 이상
   - WebView SDK v1.0.3 이상
   - TDS 1.0.0 이상

---

## 🐛 문제 해결

### 로그인 실패

- `granite.config.ts`의 `appName`과 콘솔 설정 일치 확인
- 약관 링크가 제대로 등록되었는지 확인
- 서버 API 엔드포인트 URL 확인

### 광고가 표시되지 않음

- 광고 그룹 ID가 올바른지 확인
- `loadAppsInTossAdMob`를 먼저 호출했는지 확인
- 정산 정보가 승인되었는지 확인

### 결제 실패

- 정산 정보가 등록되고 승인되었는지 확인
- `payToken`이 올바르게 전달되는지 확인
- 서버 API가 정상 동작하는지 확인

---

**개발 중 궁금한 점이 있다면 각 파일의 주석을 참고하세요!**
