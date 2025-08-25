# 部署指南

## 开发环境部署

### 前置要求
- Node.js 16.0 或更高版本
- npm 8.0 或更高版本

### 快速开始

1. **克隆项目**
```bash
git clone <repository-url>
cd graphic2ui
```

2. **安装依赖**
```bash
# 安装根目录依赖（包含 concurrently）
npm install

# 安装所有子项目依赖
npm run install:all
```

3. **启动开发服务器**
```bash
# 同时启动前后端开发服务器
npm run dev

# 或者分别启动
npm run server:dev  # 后端服务器 (端口 4000)
npm run client:dev  # 前端服务器 (端口 5173)
```

4. **访问应用**
- 前端应用：http://localhost:5173
- 后端API：http://localhost:4000
- API健康检查：http://localhost:4000/api/health

## 生产环境部署

### 方式一：单服务器部署

1. **构建前端应用**
```bash
npm run build
```

2. **启动生产服务器**
```bash
npm run serve
```

服务器将在端口 4000 上运行，同时提供前端静态文件和后端API。

### 方式二：分离部署

#### 前端部署（推荐使用 Vercel、Netlify 等）

1. **构建前端**
```bash
cd client
npm run build
```

2. **部署 dist 目录**
- 将 `client/dist` 目录部署到静态文件托管服务
- 配置环境变量 `VITE_API_URL` 指向后端API地址

#### 后端部署（推荐使用 Railway、Heroku 等）

1. **设置环境变量**
```bash
NODE_ENV=production
PORT=4000
```

2. **启动服务器**
```bash
cd server
npm start
```

## Docker 部署

### 创建 Dockerfile

**根目录 Dockerfile：**
```dockerfile
# 多阶段构建
FROM node:18-alpine AS builder

# 设置工作目录
WORKDIR /app

# 复制 package.json 文件
COPY package*.json ./
COPY client/package*.json ./client/
COPY server/package*.json ./server/

# 安装依赖
RUN npm ci --only=production
RUN cd client && npm ci --only=production
RUN cd server && npm ci --only=production

# 复制源代码
COPY . .

# 构建前端
RUN cd client && npm run build

# 生产阶段
FROM node:18-alpine AS production

WORKDIR /app

# 复制服务器代码和构建后的前端
COPY --from=builder /app/server ./server
COPY --from=builder /app/client/dist ./client/dist

# 设置环境变量
ENV NODE_ENV=production
ENV PORT=4000

# 暴露端口
EXPOSE 4000

# 启动应用
CMD ["node", "server/index.js"]
```

**构建和运行：**
```bash
# 构建镜像
docker build -t graphic2ui .

# 运行容器
docker run -p 4000:4000 graphic2ui
```

### Docker Compose

**docker-compose.yml：**
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "4000:4000"
    environment:
      - NODE_ENV=production
      - PORT=4000
    restart: unless-stopped
    volumes:
      - ./server/docs:/app/server/docs:ro
```

**运行：**
```bash
docker-compose up -d
```

## 云平台部署

### Vercel 部署（推荐用于前端）

1. **配置 vercel.json**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "client/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "https://your-backend-url.com/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/client/dist/$1"
    }
  ]
}
```

2. **部署命令**
```bash
vercel --prod
```

### Railway 部署（推荐用于后端）

1. **创建 railway.json**
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "cd server && npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

2. **环境变量设置**
- `NODE_ENV=production`
- `PORT=4000`

### Heroku 部署

1. **创建 Procfile**
```
web: cd server && npm start
```

2. **设置构建脚本**
在根目录 package.json 中添加：
```json
{
  "scripts": {
    "heroku-postbuild": "cd client && npm install && npm run build"
  }
}
```

## 环境变量配置

### 前端环境变量（client/.env）
```bash
# API 基础URL
VITE_API_URL=http://localhost:4000

# 生产环境
VITE_API_URL=https://your-api-domain.com
```

### 后端环境变量（server/.env）
```bash
# 服务器端口
PORT=4000

# 环境模式
NODE_ENV=production

# CORS 配置（可选）
CORS_ORIGIN=https://your-frontend-domain.com
```

## 性能优化

### 前端优化
1. **代码分割**：已配置 React Router 懒加载
2. **资源压缩**：Vite 自动处理
3. **缓存策略**：配置适当的 HTTP 缓存头

### 后端优化
1. **静态文件缓存**
```javascript
app.use(express.static(clientDistPath, {
  maxAge: '1y',
  etag: false
}))
```

2. **Gzip 压缩**
```javascript
import compression from 'compression'
app.use(compression())
```

3. **请求限制**
```javascript
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

app.use('/api/', limiter)
```

## 监控和日志

### 健康检查
应用提供健康检查端点：
```
GET /api/health
```

返回：
```json
{
  "status": "ok",
  "timestamp": "2023-12-07T10:30:00.000Z"
}
```

### 日志配置
建议使用 Winston 或类似的日志库：
```javascript
import winston from 'winston'

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})
```

## 故障排除

### 常见问题

1. **端口冲突**
   - 检查端口 4000 和 5173 是否被占用
   - 修改 package.json 中的端口配置

2. **API 连接失败**
   - 检查后端服务器是否正常运行
   - 验证 CORS 配置
   - 检查防火墙设置

3. **文档加载失败**
   - 确认 `server/docs` 目录存在
   - 检查文件权限
   - 验证 Markdown 文件格式

4. **构建失败**
   - 清理 node_modules：`npm run clean`
   - 重新安装依赖：`npm run install:all`
   - 检查 Node.js 版本兼容性

### 调试模式
启用详细日志：
```bash
DEBUG=* npm run dev
```

## 安全考虑

1. **HTTPS 配置**：生产环境必须使用 HTTPS
2. **环境变量**：敏感信息不要提交到版本控制
3. **CORS 配置**：限制允许的域名
4. **输入验证**：验证所有用户输入
5. **依赖更新**：定期更新依赖包

## 备份和恢复

### 文档备份
```bash
# 备份文档目录
tar -czf docs-backup-$(date +%Y%m%d).tar.gz server/docs/

# 恢复文档
tar -xzf docs-backup-20231207.tar.gz
```

### 数据库备份（如果使用）
根据使用的数据库类型配置相应的备份策略。

---

如有部署问题，请查看项目 Issues 或联系维护团队。
