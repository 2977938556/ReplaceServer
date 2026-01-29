/**
 * 应用入口文件
 */
const express = require('express');
const config = require('./config');
const connectDB = require('./config/database');
const { notFound, errorHandler } = require('./middleware/error');

// 初始化 Express 应用
const app = express();

// 连接数据库
connectDB();

// 中间件
app.use(express.json()); // JSON 解析
app.use(express.urlencoded({ extended: true })); // URL 编码

// 请求日志
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString()
  });
});

// API 路由
// (路由模块待开发)

// 404 处理
app.use(notFound);

// 错误处理
app.use(errorHandler);

// 启动服务器
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`
  🚀 Server is running on port ${PORT}
  📝 Environment: ${config.env}
  🔗 API: http://localhost:${PORT}${config.apiPrefix}
  `);
});

module.exports = app;
