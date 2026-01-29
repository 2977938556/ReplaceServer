/**
 * 错误处理中间件
 */
const { serverError, error } = require('../utils/response');

// 404 处理
const notFound = (req, res, next) => {
  res.status(404).json({
    code: 404,
    success: false,
    message: '请求的资源不存在'
  });
};

// 全局错误处理
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  
  // 开发环境显示详细错误
  const message = process.env.NODE_ENV === 'development' 
    ? err.message 
    : '服务器内部错误';
  
  serverError(res, message, 500);
};

module.exports = {
  notFound,
  errorHandler
};
