# 슬립 노드 (Sleep Node)

> 홀로그램과 함께하는 편안한 수면의 세계

토스 미니앱으로 제공되는 수면 도우미 애플리케이션입니다.

## 🌙 주요 기능

- **홀로그램 렌더링**: Three.js 기반의 몰입감 있는 시각 효과
- **개인화된 테마**: 사용자별 맞춤 홀로그램 테마 추천
- **수면 분석**: 주간 수면 통계 시각화
- **프리미엄 콘텐츠**: 광고 제거 및 고음질 ASMR 사운드팩

## 🚀 빠른 시작

### 1. 패키지 설치

```bash
npm install
```

### 2. 추가 패키지 설치

```bash
# TDS 디자인 시스템
npm install @toss/tds-mobile

# Three.js (이미 package.json에 포함됨)
npm install three @types/three
```

### 3. 개발 서버 실행

```bash
# 로컬 개발
npm run dev

# 실기기 테스트 (네트워크 접근 허용)
npm run dev:host
```

### 4. 빌드

```bash
npm run build
```

## 📖 개발 가이드

**⚠️ 개발 시작 전 필독**: [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)

개발 가이드에는 다음 내용이 포함되어 있습니다:
- 프로젝트 구조 설명
- 토스 미니앱 연동 방법
- 로그인/광고/결제 구현 가이드
- Three.js 홀로그램 구현 힌트
- TDS 컴포넌트 사용법
- 배포 전 체크리스트

## 📁 프로젝트 구조

```
토스_미니앱/
├── granite.config.ts          # 토스 미니앱 설정 (⚠️ 중요!)
├── vite.config.ts             # Vite 빌드 설정
├── tsconfig.json              # TypeScript 설정
├── package.json               # 의존성 및 스크립트
├── index.html                 # HTML 진입점
├── PRD.md                     # 제품 요구사항 문서
├── DEVELOPMENT_GUIDE.md       # 개발 가이드 (필독!)
└── src/
    ├── main.tsx               # React 진입점
    ├── App.tsx                # 메인 App 컴포넌트
    ├── index.css              # 전역 스타일
    ├── components/
    │   └── HologramRenderer.tsx   # Three.js 홀로그램 렌더러
    ├── pages/
    │   ├── Login.tsx              # 랜딩/로그인 페이지
    │   ├── ThemeSelection.tsx     # 테마 선택 페이지
    │   └── Store.tsx              # 결제/상점 페이지
    ├── services/
    │   ├── auth.ts                # 토스 로그인 서비스
    │   ├── ads.ts                 # 인앱 광고 서비스
    │   └── payment.ts             # 토스페이 결제 서비스
    ├── types/                     # TypeScript 타입 정의
    └── utils/                     # 유틸리티 함수
```

## 🔧 기술 스택

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **3D Rendering**: Three.js
- **UI Library**: Toss Design System (TDS) Mobile
- **Mini-App SDK**: @apps-in-toss/web-framework

## 📝 개발 전 준비사항

### ✅ 앱인토스 콘솔 설정

1. [앱인토스 콘솔](https://console.toss.im)에서 앱 등록
2. `granite.config.ts`의 `appName`을 콘솔의 앱 이름과 일치시키기
3. 서비스 이용약관 및 개인정보 처리방침 등록
4. 광고 사용 시: 정산 정보 등록 (영업일 2~3일 소요)

### ✅ 서버 구현 필요

- 토스 로그인 API 엔드포인트
- 개인정보 복호화 로직 (AES-256-GCM)
- UNLINK 콜백 처리
- 토스페이 결제 API

자세한 내용은 [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)를 참고하세요.

## 🧪 테스트

### 로컬 테스트

```bash
npm run dev
```

브라우저에서 http://localhost:5173 접속

### 실기기 테스트

1. `granite.config.ts`의 `host`를 PC IP 주소로 변경
   ```typescript
   web: {
     host: '192.168.0.10', // PC의 IP 주소
   }
   ```

2. 개발 서버를 host 모드로 실행
   ```bash
   npm run dev:host
   ```

3. 토스 앱에서 미니앱 테스트

## 📚 참고 문서

- [앱인토스 개발자센터](https://developers-apps-in-toss.toss.im/)
- [TDS Mobile 문서](https://tossmini-docs.toss.im/tds-mobile/)
- [토스페이 연동 가이드](https://docs-pay.toss.im/)
- [Three.js 공식 문서](https://threejs.org/docs/)

## ⚠️ 주요 주의사항

1. **보안**
   - 개인정보 복호화는 반드시 서버에서만 처리
   - AccessToken은 안전하게 관리
   - 결제 생성/승인은 서버에서만 수행

2. **광고 정책**
   - 구글 애드몹 정책 준수 필수
   - 광고 클릭 유도 금지
   - 사용자 오인 방지

3. **성능**
   - Three.js 리소스 정리 (메모리 누수 방지)
   - 광고 미리 로드
   - 이미지 최적화

## 🐛 문제 해결

일반적인 문제와 해결 방법은 [DEVELOPMENT_GUIDE.md의 문제 해결 섹션](./DEVELOPMENT_GUIDE.md#-문제-해결)을 참고하세요.

## 📄 라이선스

이 프로젝트는 개인 프로젝트입니다.

---

**개발 시작 전 [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)를 꼭 읽어주세요!**
