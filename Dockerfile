# 1단계: React 앱 빌드
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# 2단계: Nginx로 정적 파일 서빙
FROM nginx:alpine
# 빌드된 정적 파일들을 Nginx 기본 웹 디렉토리로 복사
COPY --from=build /app/build /usr/share/nginx/html
# 가상 호스트(vhost) 설정을 적용
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]