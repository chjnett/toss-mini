import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  // 📝 TODO: 환경 변수 설정
  // .env 파일에서 VITE_ 접두사가 붙은 변수들을 사용할 수 있습니다

  server: {
    port: 5173,
    // 실기기 테스트를 위해서는 아래 옵션을 활성화하고
    // granite.config.ts의 host를 PC IP 주소로 변경하세요
    // host: true,
  },

  build: {
    // 빌드 결과물은 dist 폴더에 생성됩니다
    outDir: 'dist',

    // Three.js와 같은 큰 라이브러리 사용 시 청크 크기 경고 제한 상향
    chunkSizeWarningLimit: 1000,
  },

  // 📝 TODO: Three.js 최적화 설정
  // Three.js는 큰 라이브러리이므로 필요한 부분만 import하세요
  // import * as THREE from 'three' 대신
  // import { Scene, PerspectiveCamera, WebGLRenderer } from 'three'
});
