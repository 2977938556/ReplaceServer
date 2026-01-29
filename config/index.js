/**
 * 配置文件加载
 */
require('dotenv').config();

module.exports = {
  // 服务配置
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
  
  // API 前缀
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  
  // MongoDB 配置
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/replace'
  },
  
  // JWT 配置
  jwt: {
    secret: process.env.JWT_SECRET || 'default_secret_key',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },
  
  // 七牛云配置
  qiniu: {
    accessKey: process.env.QINIU_ACCESS_KEY,
    secretKey: process.env.QINIU_SECRET_KEY,
    bucket: process.env.QINIU_BUCKET,
    zone: process.env.QINIU_ZONE || 'zone0',
    cdnUrl: process.env.QINIU_CDN_URL || ''
  }
};
