/// <reference types="vite/client" />

/**
 * Vite 환경 변수 타입 정의
 *
 * .env 파일에 정의된 환경 변수들의 타입을 여기에 추가하세요.
 */
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_ENV: string;
  // 📝 TODO: 필요한 환경 변수 추가
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
