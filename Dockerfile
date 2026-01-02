# ==========================================
# Multi-stage Dockerfile for Toss Mini-App
# ==========================================
# Stage 1: Build 단계
# Stage 2: Production 단계 (Nginx)
# ==========================================

# ==========================================
# Stage 1: Build
# ==========================================
FROM node:20-alpine AS builder

# 작업 디렉토리 설정
WORKDIR /app

# 패키지 파일 복사 및 의존성 설치
# (package.json만 먼저 복사하여 Docker 캐시 활용)
COPY package*.json ./

# 의존성 설치
RUN npm ci --legacy-peer-deps

# 소스 코드 복사
COPY . .

# 빌드 인자로 환경 변수 전달
ARG VITE_API_URL
ARG VITE_ENV=production

# 환경 변수 설정
ENV VITE_API_URL=${VITE_API_URL}
ENV VITE_ENV=${VITE_ENV}

# 프로덕션 빌드
RUN npm run build

# 빌드 결과 확인
RUN ls -la /app/dist

# ==========================================
# Stage 2: Production (Nginx)
# ==========================================
FROM nginx:alpine AS production

# Nginx 설정 파일 복사
COPY nginx.conf /etc/nginx/nginx.conf

# 빌드된 정적 파일 복사
COPY --from=builder /app/dist /usr/share/nginx/html

# 헬스체크 (선택사항)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1

# 포트 노출
EXPOSE 80

# Nginx 실행
CMD ["nginx", "-g", "daemon off;"]

# ==========================================
# 사용법:
# ==========================================
# 빌드:
#   docker build -t sleep-node-miniapp \
#     --build-arg VITE_API_URL=https://api.example.com \
#     .
#
# 실행:
#   docker run -p 8080:80 sleep-node-miniapp
#
# 접속:
#   http://localhost:8080
# ==========================================
