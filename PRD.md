


### 1) 기술 스택 (Technical Stack)

* **Framework**: React + TypeScript (Vite)
* **Library**: Three.js (Hologram Rendering), `@apps-in-toss/web-framework`
참고해야 할 url https://lusion.co/about
* **UI Kit**: `@toss/tds-mobile` (TDS 1.0.0 이상 권장)
* **Config**: `granite.config.ts`를 통한 앱 이름 및 브랜드 색상(`#3182F6`) 설정

### 2) 핵심 기능 및 토스 서비스 연동

#### ① 토스 로그인 (Toss Login) 연동

* **목적**: 사용자별 수면 기록 저장 및 개인화된 테마 추천.
* **동의 항목**: 이름(`USER_NAME`), 이메일(`USER_EMAIL`) 등 필수 항목 선택.
* **구현**: `appLogin` SDK를 호출하여 인가 코드를 받고, 서버에서 AccessToken을 발급받아 사용자 식별값(`userKey`)을 관리합니다.
* **보안**: 수집된 개인정보는 제공된 AES-256-GCM 알고리즘과 복호화 키를 사용하여 서버측에서 안전하게 복호화합니다.

#### ② 인앱 광고 (In-App Ads 2.0) 활용

* **전면 광고**: 수면 분석 리포트 확인 전 노출.
* **리워드 광고**: 특정 프리미엄 홀로그램 테마(예: 은하수 테마)를 1회 무료 체험하기 위해 시청.
* **주의사항**: `loadAppsInTossAdMob`으로 광고를 미리 로드한 후, 로드가 완료된 시점에 `show`를 호출하여 사용자 경험을 해치지 않도록 설계합니다.

#### ③ 토스페이 (Toss Pay) 연동

* **유료 상품**: '평생 광고 제거' 또는 '고음질 ASMR 사운드팩' 판매.
* **결제 흐름**:
1. 서버에서 `make-payment` 호출 후 `payToken` 수신.
2. 클라이언트 SDK의 `checkoutPayment`로 결제창 노출.
3. 인증 성공 시 서버에서 `execute-payment`를 실행하여 결제 승인 완료.



### 3) 주요 화면 상세 (WebView & TDS 적용)

| 화면명 | 주요 기능 및 UI 요소 | 토스 연동 포인트 |
| --- | --- | --- |
| **랜딩/로그인** | 서비스 가치 설명 및 TDS 버튼을 활용한 로그인 유도 | `appLogin` 호출 |
| **테마 선택** | TDS Card와 Typography를 사용한 테마 리스트 제공 | `userKey` 기반 기존 테마 연동 |
| **홀로그램 상영** | Three.js 캔버스 전체 화면 렌더링, TDS Slider로 밝기 조절 | 리워드 광고로 잠금 해제 |
| **결제/상점** | 프리미엄 테마 리스트 및 TDS를 적용한 구매 버튼 | `checkoutPayment` 호출 |
| **수면 리포트** | 주간 수면 통계 시각화 및 공유하기 기능 | `interstitial` 광고 노출 |

---

## 3. 추가 작성 및 준비가 필요한 사항

1. **연결 끊기 콜백 서버 구축**: 사용자가 토스앱에서 서비스 연결을 해제할 경우(`UNLINK`), 서버에서 해당 유저의 세션을 정리하고 로그아웃 처리할 콜백 URL이 필요합니다.
2. **정산 정보 등록**: 인앱 광고 수익이나 토스페이 결제 대금을 정산받기 위해 토스 콘솔의 '정보' 탭에서 사업자 등록증 및 통장 사본을 미리 등록해야 합니다 (영업일 기준 2~3일 소요).
3. **환경 설정 파일 (`granite.config.ts`)**:
* `appName`은 콘솔에 등록한 이름과 일치시켜야 합니다.
* 실기기 테스트를 위해 `web.host`를 로컬 IP로 설정하고 Vite 실행 시 `--host` 옵션을 부여해야 합니다.


4. **약관 링크 준비**: 토스 로그인 연동 시 파트너사의 '서비스 이용약관' 및 '개인정보 처리방침' 웹페이지 주소가 반드시 필요합니다.
http://toss.im/docs/11027

---

--참고해야 할 홀로그램 코드--
//based on shader from coyote => https://www.shadertoy.com/view/ltfGzS

// matrix op
mat3 getRotYMat(float a){return mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a));}
//mat3 getRotZMat(float a){return mat3(cos(a),-sin(a),0.,sin(a),cos(a),0.,0.,0.,1.);}
void mainImage( out vec4 fragColor, in vec2 fragCoord )
{
    vec2 s = iResolution.xy;
    float t = iDate.w*.2, c,d,m;
    vec3 p=vec3((2.*fragCoord.xy-s)/s.x,1.),r=p-p,q=r;
    //p*=getRotZMat(-t);
    p*=getRotYMat(-t);
   	q.zx += 10.+vec2(sin(t),cos(t))*3.;
    for (float i=1.; i>0.; i-=.01) {
        c=d=0.,m=1.;
		for (int j = 0; j < 3 ; j++)
            r=max(r*=r*=r*=r=mod(q*m+1.,2.)-1.,r.yzx),
            d=max(d,( .29 -length(r)*.6)/m)*.8,
            m*=1.1;

        q+=p*d;
        
        c = i;
	    
        if(d<1e-5) break;
    }
    
    float k = dot(r,r+.15);
    fragColor.rgb = vec3(1.,k,k/c)-.8;
    
<iframe width="640" height="360" frameborder="0" src="https://www.shadertoy.com/embed/MtsGzB?gui=true&t=10&paused=true&muted=false" allowfullscreen></iframe>
