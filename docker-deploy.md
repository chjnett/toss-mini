# Docker 배포 가이드

토스 미니앱을 Docker로 배포하는 방법을 설명합니다.

## 📋 목차

1. [로컬 개발 환경](#로컬-개발-환경)
2. [프로덕션 빌드](#프로덕션-빌드)
3. [Docker Compose 사용](#docker-compose-사용)
4. [클라우드 배포](#클라우드-배포)

---

## 🔧 로컬 개발 환경

### 방법 1: Docker 없이 개발

```bash
npm install --legacy-peer-deps
npm run dev
```

### 방법 2: Docker로 개발

```bash
# 개발 환경 실행 (Hot Reload)
docker-compose --profile dev up

# 백그라운드 실행
docker-compose --profile dev up -d

# 중지
docker-compose --profile dev down
```

**접속**: http://localhost:5173

---

## 🚀 프로덕션 빌드

### 1. 환경 변수 설정

`.env.production` 파일 수정:

```env
VITE_API_URL=https://your-api-server.com
VITE_ENV=production
```

### 2. Docker 이미지 빌드

```bash
# 방법 1: Docker 직접 빌드
docker build -t sleep-node-miniapp:latest \
  --build-arg VITE_API_URL=https://your-api-server.com \
  .

# 방법 2: Docker Compose 사용
docker-compose --profile prod build
```

### 3. 컨테이너 실행

```bash
# 방법 1: Docker 직접 실행
docker run -d \
  -p 8080:80 \
  --name sleep-node-app \
  sleep-node-miniapp:latest

# 방법 2: Docker Compose 사용
docker-compose --profile prod up -d
```

**접속**: http://localhost:8080

### 4. 확인

```bash
# 로그 확인
docker logs -f sleep-node-app

# 컨테이너 상태 확인
docker ps

# 헬스체크
curl http://localhost:8080/health
```

---

## 🐳 Docker Compose 사용

### 전체 스택 실행 (프론트엔드 + 백엔드 + DB)

1. **환경 변수 설정**

`.env` 파일 생성:

```env
# 프론트엔드
VITE_API_URL=http://localhost:3000

# 백엔드 (예시)
NODE_ENV=production
DATABASE_URL=postgresql://postgres:password@postgres:5432/sleepnode

# 데이터베이스
DB_USER=postgres
DB_PASSWORD=your-secure-password
```

2. **docker-compose.yml 수정**

백엔드/DB 서비스 주석 해제 및 설정

3. **실행**

```bash
# 전체 스택 실행
docker-compose --profile prod up -d

# 특정 서비스만 실행
docker-compose --profile prod up -d prod

# 전체 중지
docker-compose --profile prod down

# 볼륨까지 삭제
docker-compose --profile prod down -v
```

---

## ☁️ 클라우드 배포

### AWS ECS (Elastic Container Service)

```bash
# 1. ECR에 이미지 푸시
aws ecr get-login-password --region ap-northeast-2 | \
  docker login --username AWS --password-stdin <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com

docker tag sleep-node-miniapp:latest \
  <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com/sleep-node-miniapp:latest

docker push <account-id>.dkr.ecr.ap-northeast-2.amazonaws.com/sleep-node-miniapp:latest

# 2. ECS 태스크 정의 생성
# (AWS Console 또는 CLI 사용)

# 3. ECS 서비스 생성 및 배포
aws ecs update-service \
  --cluster your-cluster \
  --service sleep-node-service \
  --force-new-deployment
```

### Google Cloud Run

```bash
# 1. Cloud Build로 이미지 빌드
gcloud builds submit --tag gcr.io/PROJECT-ID/sleep-node-miniapp

# 2. Cloud Run에 배포
gcloud run deploy sleep-node-miniapp \
  --image gcr.io/PROJECT-ID/sleep-node-miniapp \
  --platform managed \
  --region asia-northeast3 \
  --allow-unauthenticated \
  --set-env-vars VITE_API_URL=https://your-api-server.com
```

### Vercel / Netlify (권장)

정적 사이트이므로 Vercel이나 Netlify가 더 적합할 수 있습니다:

```bash
# Vercel
vercel --prod

# Netlify
netlify deploy --prod
```

---

## 🔒 보안 고려사항

### 1. 환경 변수 관리

```bash
# Docker Secrets 사용 (Docker Swarm)
docker secret create api_url api_url.txt
docker service create \
  --secret api_url \
  sleep-node-miniapp

# Kubernetes Secrets 사용
kubectl create secret generic miniapp-secrets \
  --from-literal=api-url=https://api.example.com
```

### 2. HTTPS 설정

Nginx에 SSL 인증서 추가:

```nginx
server {
    listen 443 ssl http2;
    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    # ... 나머지 설정
}
```

### 3. 보안 헤더

`nginx.conf`에 이미 포함되어 있습니다:
- X-Frame-Options
- X-Content-Type-Options
- X-XSS-Protection

---

## 📊 모니터링

### 로그 확인

```bash
# 실시간 로그
docker-compose --profile prod logs -f

# 특정 서비스 로그
docker-compose --profile prod logs -f prod

# 최근 100줄
docker logs --tail 100 sleep-node-prod
```

### 리소스 사용량

```bash
# 컨테이너 리소스 사용량
docker stats

# 디스크 사용량
docker system df
```

---

## 🛠️ 문제 해결

### 컨테이너가 시작되지 않음

```bash
# 로그 확인
docker logs sleep-node-prod

# 컨테이너 내부 접속
docker exec -it sleep-node-prod sh
```

### 빌드 캐시 문제

```bash
# 캐시 없이 다시 빌드
docker-compose --profile prod build --no-cache

# 모든 캐시 삭제
docker system prune -a
```

### 포트 충돌

```bash
# 포트 변경
docker run -p 9090:80 sleep-node-miniapp

# 또는 docker-compose.yml에서 포트 수정
ports:
  - "9090:80"
```

---

## 🎯 배포 체크리스트

### 배포 전

- [ ] `.env.production`에 실제 API URL 설정
- [ ] 환경 변수에 민감한 정보 없는지 확인
- [ ] `granite.config.ts`의 앱 이름 확인
- [ ] 프로덕션 빌드 테스트
- [ ] 모든 기능 동작 확인

### 배포 후

- [ ] 헬스체크 엔드포인트 확인
- [ ] HTTPS 적용 확인
- [ ] 로그 모니터링 설정
- [ ] 백업 전략 수립
- [ ] CI/CD 파이프라인 구축

---

## 📚 참고 자료

- [Docker 공식 문서](https://docs.docker.com/)
- [Nginx 공식 문서](https://nginx.org/en/docs/)
- [Docker Compose 문서](https://docs.docker.com/compose/)
- [Multi-stage Builds](https://docs.docker.com/build/building/multi-stage/)

---

**문의사항이나 문제가 있으면 DEVELOPMENT_GUIDE.md를 참고하세요!**
