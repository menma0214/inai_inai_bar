#./Dockerfile
FROM node:20-alpine

WORKDIR /app
EXPOSE 5173

# Viteをコンテナ外(ホスト)から触れるように --host 0.0.0.0
CMD [ "npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]