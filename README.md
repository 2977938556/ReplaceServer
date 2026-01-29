# Replace Server

这是一个基于 Node.js 的后端服务项目，提供 RESTful API 接口。

## 技术栈

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **File Storage**: 七牛云
- **Authentication**: JWT

## 项目结构

```
ReplaceServaer/
├── app.js                 # 应用入口
├── config/                # 配置文件
│   ├── index.js          # 主配置文件
│   ├── database.js       # 数据库配置
│   └── qiniu.js          # 七牛云配置
├── controllers/          # 控制器层
├── models/               # 数据模型
├── routes/               # 路由定义
├── middleware/           # 中间件
├── utils/                # 工具函数
├── package.json
└── .env
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 文件并重命名为 `.env`，然后填写相关配置。

### 3. 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

## API 文档

### 基础路径
- 开发环境: `http://localhost:3000/api/v1`
- 所有接口均以 `/api/v1` 为前缀

## License

MIT
